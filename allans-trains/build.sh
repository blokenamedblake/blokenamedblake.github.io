#!/bin/sh
# Builds game.js from src/. Needs Node.js 20+. Run "npm install" once first.
set -e
cd "$(dirname "$0")"
node build.mjs
ls -la game.js
