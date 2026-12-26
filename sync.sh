#!/bin/bash
set -euo pipefail

if [[ $# -ne 1 || ! ${1:-} =~ ^[0-9]+$ ]]; then
  echo "用法：bash sync.sh <GitHub Actions 執行 ID>" >&2
  exit 1
fi

repo=keicha2025/keicha2025.github.io
run_id=$1
run_sha=$(gh api "repos/$repo/actions/runs/$run_id" --jq '
  select(.path == ".github/workflows/deploy.yml" and .head_branch == "main") | .head_sha
')
main_sha=$(gh api "repos/$repo/git/ref/heads/main" --jq '.object.sha')
if [[ -z "$run_sha" || "$run_sha" != "$main_sha" ]]; then
  echo "請使用目前 origin/main 提交的正式部署執行 ID。" >&2
  exit 1
fi

snapshot=$(mktemp -d)
trap 'rm -rf -- "$snapshot"' EXIT
gh run download "$run_id" --repo "$repo" --name jekyll-build --dir "$snapshot/_site"
test -f "$snapshot/_site/index.html"
for config in firebase.json .firebaserc; do
  gh api "repos/$repo/contents/$config?ref=$run_sha" --header 'Accept: application/vnd.github.raw+json' > "$snapshot/$config"
done

cd "$snapshot"
firebase deploy --project keicha-membership-system --only hosting:production \
  --message "KEICHA $run_sha (GitHub Actions $run_id)" --non-interactive
