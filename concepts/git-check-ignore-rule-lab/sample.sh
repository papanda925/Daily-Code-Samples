#!/usr/bin/env bash
# 新しい練習用ディレクトリでのみ操作。実リポジトリには触れません。
work=$(mktemp -d)
cd "$work" || exit 1
git init -q
mkdir logs
printf 'sample\n' > logs/app.log
printf '*.log\n' > .gitignore
git check-ignore -v -- logs/app.log

git add -f -- logs/app.log
git check-ignore -v -- logs/app.log
printf '終了コード: %s\n' "$?"
git check-ignore -v --no-index -- logs/app.log
printf '終了コード: %s\n' "$?"

printf '*.log\n!important.log\n' > .gitignore
printf 'example\n' > logs/important.log
git check-ignore -v -- logs/important.log
git status --short --untracked-files=all

printf 'logs/\n!logs/important.log\n' > .gitignore
git check-ignore -v -- logs/important.log
