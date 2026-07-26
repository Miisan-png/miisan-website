#!/usr/bin/env python3
import json
import os

ART_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'art')
EXTS = ('.png', '.jpg', '.jpeg', '.gif', '.webp')

files = sorted(
    f for f in os.listdir(ART_DIR)
    if f.lower().endswith(EXTS) and not f.startswith('.')
)

manifest_path = os.path.join(ART_DIR, 'manifest.json')
with open(manifest_path, 'w') as f:
    json.dump(files, f, indent=4)
    f.write('\n')

print(f"Wrote {len(files)} entries to {manifest_path}")
