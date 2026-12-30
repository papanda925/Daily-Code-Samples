#!/usr/bin/env bash
# 新しい練習用ディレクトリでのみ操作。実リポジトリには触れません。
work=$(mktemp -d)
cd "$work" || exit 1
git init -q -b main
git -c user.name=Demo -c user.email=demo@example.invalid commit --allow-empty -qm A
git -c user.name=Demo -c user.email=demo@example.invalid commit --allow-empty -qm B
git branch topic
git -c user.name=Demo -c user.email=demo@example.invalid commit --allow-empty -qm C
git switch -q topic
git -c user.name=Demo -c user.email=demo@example.invalid commit --allow-empty -qm D
git log --graph --oneline --decorate --all
base=$(git merge-base main topic)
git show -s --format=%s "$base"

git merge-base --is-ancestor main topic
printf '終了コード: %s\n' "$?"
git merge-base --all main topic

git switch -q main
git switch -qc topic-next
git -c user.name=Demo -c user.email=demo@example.invalid commit --allow-empty -qm E
base=$(git merge-base main topic-next)
git show -s --format=%s "$base"
git merge-base --is-ancestor main topic-next
printf '終了コード: %s\n' "$?"

git rev-parse --verify main
git log --graph --oneline --decorate --all
git merge-base --all main topic
