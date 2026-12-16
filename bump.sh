#!/bin/sh
# usage: bump.sh NEWVERSION  (run in repo root)
set -e; N=$1; O=$(python3 -c "import json;print(json.load(open('version.json'))['v'])")
sed -i "s/?v=$O/?v=$N/g; s/var V=\"$O\"/var V=\"$N\"/" index.html; echo "{\"v\":\"$N\"}" > version.json
