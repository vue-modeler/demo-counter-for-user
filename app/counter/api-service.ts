const timeout = 2000

function mockFetch(mockValue: number): Promise<number> {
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

export const apiService = {
  init: async (): Promise<number> => mockFetch(Math.floor(Math.random() * 1000)).catch((err) => {
    throw new Error('init failed', { cause: err })
  }),
  inc: async (currentCount: number): Promise<number> => mockFetch(++currentCount).catch((err) => {
    throw new Error('increment failed', { cause: err })
  }),
  dec: async (currentCount: number): Promise<number> => mockFetch(--currentCount).catch((err) => {
    throw new Error('decrement failed', { cause: err })
  }),
}
