// DONE REVIEWING: GITHUB COMMIT 🎉
const localStorageKey = "TOKEN"

const client = function client(url: string, options?: RequestInit) {
  let token: string | null = null
  if (typeof window !== "undefined") {
    token = localStorage.getItem(localStorageKey)

    const headers: HeadersInit = {"content-type": "application/json"}
    if (token) headers.Authorization = `Bearer ${token}`

    const config: RequestInit = {
      method: options?.method || "GET",
      headers: {...headers, ...options?.headers}
    }

    if (options?.body) config.body = options?.body
    // const isProd = process.env.NODE_ENV === 'production';
    // const baseUrl = isProd ? `https://jinntest.jinnedu.com/server/api${url}` : `https://jinntest.jinnedu.com/server/api${url}`
    const baseUrl = `${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/server/api${url}` || ""
    return fetch(!/^(https?:)?\/\//.test(url) ? baseUrl : url, config).then(async (response) => {
      if (response.status === 401 || response.status === 405) {
        localStorage.removeItem("TOKEN")
        localStorage.removeItem("user")
        window.location.assign(window.location.origin)
      }

      if (response.ok) return await response.json()
      const message = await response.text()
      return Promise.reject(new Error(message))
    })
  }
}

export default client
