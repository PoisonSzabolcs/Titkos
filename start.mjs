import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const isWin = process.platform === 'win32';
const npmCmd = isWin ? 'npm.cmd' : 'npm';
const url = 'http://localhost:5173';

function runProcess(name, cwd, args) {
  const child = spawn(npmCmd, args, {
    cwd,
    stdio: 'inherit',
    shell: isWin,
  });

  child.on('exit', (code) => {
    console.log(`[${name}] leallt (kod: ${code ?? 0})`);
  });

  return child;
}

function openBrowser(targetUrl) {
  if (process.platform === 'win32') {
    spawn('cmd', ['/c', 'start', '', targetUrl], { stdio: 'ignore', detached: true }).unref();
  } else if (process.platform === 'darwin') {
    spawn('open', [targetUrl], { stdio: 'ignore', detached: true }).unref();
  } else {
    spawn('xdg-open', [targetUrl], { stdio: 'ignore', detached: true }).unref();
  }
}

const backend = runProcess('BackEnd', path.join(__dirname, 'BackEnd'), ['run', 'dev']);
const frontend = runProcess('FrontEnd', path.join(__dirname, 'FrontEnd'), ['run', 'dev']);

setTimeout(() => {
  openBrowser(url);
}, 3500);

function shutdown() {
  backend.kill('SIGINT');
  frontend.kill('SIGINT');
  process.exit(0);
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);