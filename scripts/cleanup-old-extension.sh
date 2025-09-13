#!/usr/bin/env bash
# POSIX / bash cleanup script to remove deprecated flat extension files and legacy manifest
# Run from project root: chmod +x scripts/cleanup-old-extension.sh && ./scripts/cleanup-old-extension.sh

set -euo pipefail

files=(
    "src/background.ts"
    "src/content.ts"
    "src/popup.app.vue"
    "src/popup.main.ts"
    "src/options.app.vue"
    "src/options.main.ts"
    "src/sidebar.app.vue"
    "src/sidebar.main.ts"
    "public/manifest.legacy.json"
    "manifest.json"
)

echo "Removing files:"
for f in "${files[@]}"; do
    if [ -e "$f" ]; then
        echo "  rm -f $f"
        rm -f "$f"
    else
        echo "  not found: $f"
    fi
done

echo "Done. You may want to commit the deletions:"
echo "  git add -A && git commit -m 'Remove deprecated flat extension files'"
