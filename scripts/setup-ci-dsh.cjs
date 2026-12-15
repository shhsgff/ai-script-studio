'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const root = path.join(process.env.RUNNER_TEMP, 'jianxing-dsh');
const pkgDir = path.join(root, 'node_modules', '@deepseek-ai', 'dsh');
const pkg = require(path.join(pkgDir, 'package.json'));
const entry = path.resolve(pkgDir, pkg.bin.dsh);
const env = { ...process.env, SMOKE_DSH_NODE: process.execPath, SMOKE_DSH_ENTRY: entry };
console.log(`DSH ${pkg.version}; Node ${process.version}`);
const result = spawnSync(process.execPath, ['electron/dsh-smoke-probe.js'], { env, stdio: 'inherit' });
if (result.status !== 0) process.exit(result.status || 1);
fs.appendFileSync(process.env.GITHUB_ENV, `SMOKE_DSH_NODE=${process.execPath}\nSMOKE_DSH_ENTRY=${entry}\n`);
