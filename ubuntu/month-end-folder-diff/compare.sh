#!/usr/bin/env bash
# Run from the sample folder. All comparisons are read-only.
compare() {
  local code
  if LC_ALL=C diff -qr --no-dereference -- "$1" "$2"; then
    code=0
  else
    code=$?
  fi
  printf 'exit=%s\n' "$code"
}
compare fixtures/previous fixtures/copy
compare fixtures/previous fixtures/current
compare fixtures/previous fixtures/missing
