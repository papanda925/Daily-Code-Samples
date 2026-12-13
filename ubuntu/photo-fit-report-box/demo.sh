photo_fit_demo() {
  local work source out geometry src name
  geometry='800x600>'
  work=$(mktemp -d "${TMPDIR:-/tmp}/photo-fit.XXXXXXXX") || return 1
  source="$work/source"
  out="$work/report"
  mkdir -- "$source" "$out" || return 1

  printf '\n[1/3] Make three synthetic PNG files\n'
  magick -size 1600x900 xc:'#e8f1fa' -fill '#22517c' \
    -draw 'circle 450,450 700,450' "$source/wide.png" || return 1
  magick -size 900x1600 xc:'#fae9da' -fill '#a34525' \
    -draw 'circle 450,450 700,450' "$source/tall.png" || return 1
  magick -size 320x240 xc:'#e7f2e6' -fill '#247042' \
    -draw 'circle 160,120 230,120' "$source/small.png" || return 1

  sha256sum -- "$source/"*.png > "$work/before.sha256" || return 1
  printf '\n[2/3] Fit each PNG within %s\n' "$geometry"
  for src in "$source/"*.png; do
    name=${src##*/}
    magick "$src" -resize "$geometry" "$out/$name" || return 1
  done

  printf '\n[3/3] Compare pixel sizes and verify source files\n'
  for src in "$source/"*.png; do
    name=${src##*/}
    printf '%s: ' "$name"
    magick identify -ping -format '%wx%h -> ' "$src" || return 1
    magick identify -ping -format '%wx%h\n' "$out/$name" || return 1
  done
  sha256sum -c --status -- "$work/before.sha256" || return 1
  printf '3 source files unchanged.\nOutput: %s\n' "$out"
}
photo_fit_demo
