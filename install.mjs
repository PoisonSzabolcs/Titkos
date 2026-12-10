import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const isWin = process.platform === 'win32';
const npmCmd = isWin ? 'npm.cmd' : 'npm';

function runNpmInstall(label, targetDir) {
  return new Promise((resolve, reject) => {
    if (!fs.existsSync(targetDir)) {
      reject(new Error(`A mappa nem található: ${targetDir}`));
      return;
    }

    const hasLockFile = fs.existsSync(path.join(targetDir, 'package-lock.json'));
    const args = hasLockFile ? ['ci'] : ['install'];

    console.log(`\n=== [${label}] függőségek telepítése (${npmCmd} ${args.join(' ')}) ===`);

    const child = spawn(npmCmd, args, {
      cwd: targetDir,
      stdio: 'inherit',
      shell: isWin,
    });

    child.on('error', (err) => reject(err));
    child.on('exit', (code) => {
      if (code === 0) {
        console.log(`[${label}] telepítés sikeresen befejeződött.`);
        resolve();
      } else {
        reject(new Error(`[${label}] telepítés hibával leállt (kód: ${code ?? 1}).`));
      }
    });
  });
}

async function main() {
  try {
    await runNpmInstall('BackEnd', path.join(__dirname, 'BackEnd'));
    await runNpmInstall('FrontEnd', path.join(__dirname, 'FrontEnd'));
    console.log('\nMinden függőség telepítve a BackEnd és FrontEnd mappákba!');
  } catch (err) {
    console.error('\nHiba történt:', err.message);
    process.exit(1);
  }
}

main();