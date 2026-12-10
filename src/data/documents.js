import {readFileSync,readdirSync,statSync} from 'node:fs';
import {join,relative,basename,extname} from 'node:path';
const docsRoot=join(process.cwd(),'docs');
const sources={
  'cs329a-self-improving-agents':'01-course-packs/CS329A自我改进智能体',
  'hardcore-agentic-engineering':'01-course-packs/硬核智能体工程',
  'huggingface-post-training-agents':'01-course-packs/huggingface后训练agent',
  'vizuara-harness-workshop':'01-course-packs/Vizuara-harness',
  'agent-memory-video-notes':'02-themes/03-memory/videos',
  'hermes-agentic-rl-notes':'02-themes/15-training-and-adaptation/agentic-rl',
  'little-book-agent-engineering':'01-course-packs/智能体工程小书',
  'meituan-agent-evals':'02-themes/10-evals-and-quality/meituan-agent-evals',
  'stanford-agent-engineering':'01-course-packs/斯坦福Agent工程课',
  'stanford-ai-coding':'01-course-packs/斯坦福AI编程课',
  'harvard-agent-systems':'01-course-packs/哈佛Agent系统课',
  'agent-product-essays':'02-themes/16-applications/agent-product-essays',
  'cmu-ai-agents':'01-course-packs/卡内基梅隆AI-Agents课程',
  'tang-jie-zhipu-lecture':'01-course-packs/唐杰智谱高级机器学习',
  'yao-shunyu-talks':'01-course-packs/姚顺雨公开讲话',
  'always-on-agents':'02-themes/09-runtime-and-harness/2026-11-13-构建始终在线的Agent',
  'agent-ambition-bottleneck':'02-themes/17-ux-and-product/2026-12-02-雄心是Agent的瓶颈',
  'browser-automation-landscape':'02-themes/02-tools-and-skills/2026-12-03-主流AI浏览器自动化方案',
  'james-zhu-building-benchmarks':'02-themes/10-evals-and-quality/2026-11-24-造Benchmark冷水生存指南与P-vs-NP',
  'engineering-slice-daily':'03-daily'
};
function walk(dir){return readdirSync(dir,{withFileTypes:true}).flatMap(entry=>{const full=join(dir,entry.name);return entry.isDirectory()?walk(full):extname(entry.name).toLowerCase()==='.md'?[full]:[]})}
function titleOf(raw,file){return raw.match(/^#\s+(.+)$/m)?.[1]?.trim()||basename(file,'.md')}
function slugFor(index){return `doc-${String(index+1).padStart(3,'0')}`}
export const documents=Object.entries(sources).flatMap(([collection,dirName])=>walk(join(docsRoot,dirName)).sort().map((file,index)=>{const raw=readFileSync(file,'utf8');return {id:slugFor(index),collection,title:titleOf(raw,file),fileName:basename(file),relativePath:relative(docsRoot,file),raw,bytes:statSync(file).size}}));
export const documentsByCollection=Object.fromEntries(Object.keys(sources).map(collection=>[collection,documents.filter(doc=>doc.collection===collection)]));
