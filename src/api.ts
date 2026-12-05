const config = {
  baseUrl: process.env.SIMARK_LOCAL_SERVER_URL,
  // password: process.env.SIMARK_LOCAL_PASSWORD
}

if (config.baseUrl === undefined) throw Error('miss env config SIMARK_LOCAL_SERVER_URL')

function getAuthHeaders() {
  return {
    // Authorization: `Basic ${config.password}`
  }
}

export function buildUrl(path: string, qs: Record<string, any> = {}): string {
  const url = new URL(path, config.baseUrl)
  for (const [k, v] of Object.entries(qs)) {
    if (v !== undefined && v !== null) url.searchParams.set(k, String(v))
  }
  return url.toString()
}

export async function fetchJSON<T = any>(path: string, qs: Record<string, any> = {}): Promise<T> {
  try {
    const url = buildUrl(path, qs)
    const resp = await fetch(url, { headers: getAuthHeaders() })
    if (!resp.ok) {
      return {ok: false, msg: `Fetch error [${resp.status}] ${resp.statusText}`} as T
    }
    return (await resp.json()) as T
  } catch(e: any) {
      return {ok:false, msg:`Simark API unreachable: ${e?.cause?.code ?? e?.message ?? e}`} as T
  }
}
