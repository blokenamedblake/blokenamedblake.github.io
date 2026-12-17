#!/bin/sh
# Builds game.js from src/. Needs Node.js 20+. Run "npm install" once first.
set -e
cd "$(dirname "$0")"
npx esbuild src/main.js --bundle --minify --format=iife --target=safari15 --outfile=game.js --log-level=warning
ls -la game.js
