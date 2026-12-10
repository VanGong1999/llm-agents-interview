import { execFileSync } from 'node:child_process';

const commitLimit = 4;

function git(...args) {
  try {
    return execFileSync('git', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], timeout: 3000 }).trim();
  } catch {
    return '';
  }
}

export function repositoryActivity() {
  const remote = git('config', '--get', 'remote.origin.url');
  const validSlug = /^[\w.-]+\/[\w.-]+$/;
  const remoteSlug = remote.match(/^(?:git@github\.com:|ssh:\/\/git@github\.com\/|https:\/\/github\.com\/)([\w.-]+\/[\w.-]+?)\/?$/i)?.[1].replace(/\.git$/, '');
  const candidate = process.env.GITHUB_REPOSITORY || remoteSlug || '';
  const slug = validSlug.test(candidate) ? candidate : '';
  const defaultRef = git('symbolic-ref', '--quiet', '--short', 'refs/remotes/origin/HEAD');
  const upstreamRef = defaultRef || git('rev-parse', '--abbrev-ref', '--symbolic-full-name', '@{upstream}');
  const branch = (process.env.GITHUB_REF_TYPE === 'branch' && process.env.GITHUB_REF_NAME) ||
    upstreamRef.match(/^origin\/(.+)$/)?.[1] || '';
  const repositoryUrl = slug ? `https://github.com/${slug}` : '';
  const api = slug ? new URL(`https://api.github.com/repos/${slug}/commits`) : null;
  if (api) {
    api.searchParams.set('per_page', String(commitLimit));
    if (branch) api.searchParams.set('sha', branch);
  }

  const commits = git('log', `-${commitLimit}`, '--format=%H%x00%cI%x00%s').split('\n').flatMap(row => {
    const [sha, date, subject] = row.split('\0');
    if (!/^[0-9a-f]{40}$/i.test(sha) || !date) return [];
    return [{ sha, date, subject: subject || sha.slice(0, 7) }];
  });

  return {
    branch,
    repositoryUrl,
    commitsUrl: repositoryUrl && branch ? `${repositoryUrl}/commits/${encodeURIComponent(branch)}` : repositoryUrl,
    endpoint: api?.href || '',
    commits
  };
}
