'use strict';

const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { execFile } = require('node:child_process');
const { buildBlock } = require('./dsh-mcp');

function probeRegistration(patchFile, home) {
  const node = process.env.SMOKE_DSH_NODE;
  const entry = process.env.SMOKE_DSH_ENTRY;
  if (Boolean(node) !== Boolean(entry)) {
    return Promise.resolve({ ok: false, error: 'SMOKE_DSH_NODE and SMOKE_DSH_ENTRY must be set together' });
  }
  const args = ['--profile', 'headless', '--patch', patchFile, '--dump-config'];
  return new Promise((resolve) => {
    execFile(node || 'dsh', entry ? [entry, ...args] : args, {
      // CI uses the JS entry directly; this avoids npm's Windows .cmd shim.
      shell: !entry && process.platform === 'win32',
      windowsHide: true,
      timeout: 60000,
      maxBuffer: 4 * 1024 * 1024,
      env: { ...process.env, DSH_HOME: home }
    }, (error, stdout, stderr) => {
      const found = stdout.includes('mcp-ai-script-studio');
      const ok = !error && found;
      // Never print stdout or raw stderr: the command dumps its configuration.
      const reason = !error ? 'registration entry missing from config dump'
        : error.killed ? 'probe timed out'
        : error.code === 'ENOENT' || /not recognized|command not found/i.test(stderr) ? 'DSH executable not found'
        : error.code === 'ERR_CHILD_PROCESS_STDIO_MAXBUFFER' ? 'probe output exceeded buffer'
        : 'DSH config dump failed';
      resolve({ ok, code: error ? error.code : 0, found, error: ok ? null : reason });
    });
  });
}

async function preflight() {
  // Spaces exercise argv handling on Windows before launching Electron.
  const home = fs.mkdtempSync(path.join(os.tmpdir(), 'jianxing dsh preflight-'));
  try {
    const patchFile = path.join(home, 'probe.patch.yml');
    fs.writeFileSync(patchFile, buildBlock({
      serverFile: path.join(home, 'mcp-server.js'),
      configFile: path.join(home, 'mcp-bridge.json')
    }), 'utf8');
    const result = await probeRegistration(patchFile, home);
    console.log('DSH_PREFLIGHT ' + JSON.stringify(result));
    if (!result.ok) process.exitCode = 1;
  } finally {
    fs.rmSync(home, { recursive: true, force: true });
  }
}

if (require.main === module) {
  preflight().catch((error) => {
    console.error('DSH_PREFLIGHT could not run: ' + (error.code || error.name));
    process.exitCode = 1;
  });
}

module.exports = { probeRegistration };
