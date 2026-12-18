#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
cc -std=c11 -Wall -Wextra -Werror curriculum/byte.c -o "$tmp/byte"
"$tmp/byte" > "$tmp/results"
python3 - "$tmp/results" <<'PY'
import json,sys,pathlib
rows=json.load(open(sys.argv[1]))
assert rows==[[n,(n+1)%256,(n+1)//256] for n in range(256)]
pathlib.Path('dist/byte-data.js').write_text('export default '+json.dumps(rows)+'\n')
PY
python3 curriculum/build.py
python3 curriculum/register.py
python3 tests/curriculum_test.py
for file in dist/*.js tests/*.mjs gateway.mjs; do node --check "$file"; done
for suite in validate education zero studio basics terminal reader journey; do node "tests/$suite.mjs"; done
node tests/depth.mjs
node curriculum/depth.mjs
node tests/scene-start.mjs
