import { readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { mergeGrokbotBatches } from '../src/lib/grokbot.mjs';

const archiveFile = new URL('../src/data/grokbot.json', import.meta.url);
const [input, ...extra] = process.argv.slice(2);

try {
  if (extra.length) throw new Error('用法：npm run import:grokbot -- [batch.json 或 -]');
  const archive = JSON.parse(readFileSync(archiveFile, 'utf8'));
  const batch = JSON.parse(readFileSync(!input || input === '-' ? 0 : input, 'utf8'));
  const merged = mergeGrokbotBatches([...archive, batch]);

  if (JSON.stringify(archive) === JSON.stringify(merged)) {
    console.log('没有新链接');
  } else {
    const temporary = new URL(`${archiveFile.href}.${process.pid}.tmp`);
    try {
      writeFileSync(temporary, JSON.stringify(merged, null, 2) + '\n', { flag: 'wx' });
      renameSync(temporary, archiveFile);
    } finally {
      rmSync(temporary, { force: true });
    }
    console.log(`grokbot 存档已更新，共 ${merged.length} 个收录日期`);
  }
} catch (error) {
  console.error(`grokbot 导入失败：${error.message}`);
  process.exitCode = 1;
}
