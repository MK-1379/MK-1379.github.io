import { onMounted, ref } from 'vue'

const CACHE_KEY = 'repo-pushed-at'

function repoPath(url: string) {
  return new URL(url).pathname.replace(/^\/|\/$/g, '')
}

function readCache(): Record<string, string> {
  try {
    return JSON.parse(sessionStorage.getItem(CACHE_KEY) ?? '{}')
  } catch {
    return {}
  }
}

function saveToCache(repo: string, pushedAt: string) {
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify({ ...readCache(), [repo]: pushedAt }))
  } catch {}
}

async function fetchPushedAt(repo: string): Promise<string | null> {
  const cached = readCache()[repo]
  if (cached) return cached
  try {
    const response = await fetch(`https://api.github.com/repos/${repo}`, {
      headers: { Accept: 'application/vnd.github+json' },
    })
    if (!response.ok) return null
    const data: { pushed_at?: string } = await response.json()
    if (!data.pushed_at) return null
    saveToCache(repo, data.pushed_at)
    return data.pushed_at
  } catch {
    return null
  }
}

function afterLoadWhenIdle(task: () => void) {
  function schedule() {
    if ('requestIdleCallback' in window) window.requestIdleCallback(task, { timeout: 3000 })
    else setTimeout(task, 1000)
  }
  if (document.readyState === 'complete') schedule()
  else window.addEventListener('load', schedule, { once: true })
}

export function useProjectStatus(repo: string) {
  const pushedAt = ref<Date | null>(null)

  async function check() {
    const pushed = await fetchPushedAt(repoPath(repo))
    pushedAt.value = pushed ? new Date(pushed) : null
  }

  onMounted(() => afterLoadWhenIdle(check))

  return { pushedAt }
}
