const timeout = 2000

function mockFetch<T>(mockValue: T): Promise<T> {
  return new Promise((resolve, reject) => {
    if (Math.random() < 0.1) {
      reject(new Error('random error'))

      return
    }

    setTimeout(
      () => resolve(mockValue),
      timeout,
    )
  })
}

function mockJwt(name: string): string {
  const payload = btoa(JSON.stringify({ name, iat: Date.now() }))
  return `eyJ.mock.${payload}`
}

export const apiService = {
  login: async (name: string): Promise<string> =>
    mockFetch(mockJwt(name)).catch((err) => {
      throw new Error('login failed', { cause: err })
    }),
  logout: async (): Promise<void> =>
    mockFetch(undefined).catch((err) => {
      throw new Error('logout failed', { cause: err })
    }),
}
