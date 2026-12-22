#!/usr/bin/env bash
# Builds www/css/tailwind.css from www/index.html so the app needs no internet for its styles.
# Run it again whenever you change the classes in www/index.html. The APK workflow does this automatically.
set -e
mkdir -p www/css
npx --yes tailwindcss@3.4.17 -c tailwind.config.js -i tailwind-input.css -o www/css/tailwind.css --minify
ls -la www/css/tailwind.css
