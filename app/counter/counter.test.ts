import { describe, it, expect, vi, beforeEach } from 'vitest'
import { shallowReactive, nextTick } from 'vue'
import { Counter } from './counter'

function createMockApi(initValue = 42) {
  return {
    init: vi.fn(() => Promise.resolve(initValue)),
    inc: vi.fn((current: number) => Promise.resolve(current + 1)),
    dec: vi.fn((current: number) => Promise.resolve(current - 1)),
  }
}

function createMockUser(isGuest = true) {
  return shallowReactive({ isGuest })
}

describe('Counter', () => {
  let api: ReturnType<typeof createMockApi>
  let user: ReturnType<typeof createMockUser>

  beforeEach(() => {
    api = createMockApi()
    user = createMockUser(true)
  })

  describe('initial state', () => {
    it('should have count 0 when user is guest', () => {
      const counter = Counter.model(api, user)

      expect(counter.count).toBe(0)
      expect(api.init).not.toHaveBeenCalled()
    })

    it('should auto-init when user is logged in', async () => {
      user.isGuest = false
      const counter = Counter.model(api, user)
      await nextTick()

      await counter.init.promise
      expect(counter.count).toBe(42)
      expect(api.init).toHaveBeenCalledOnce()
    })
  })

  describe('watcher reacts to user login/logout', () => {
    it('should call init when user logs in', async () => {
      const counter = Counter.model(api, user)
      expect(counter.count).toBe(0)

      user.isGuest = false
      await nextTick()

      await counter.init.promise
      expect(api.init).toHaveBeenCalledOnce()
      expect(counter.count).toBe(42)
    })

    it('should reset count when user logs out', async () => {
      user.isGuest = false
      const counter = Counter.model(api, user)
      await nextTick()
      await counter.init.promise
      expect(counter.count).toBe(42)

      user.isGuest = true
      await nextTick()

      expect(counter.count).toBe(0)
    })
  })

  describe('increment', () => {
    it('should increment count via api', async () => {
      const counter = Counter.model(api, user)

      user.isGuest = false
      await nextTick()
      await counter.init.promise

      await counter.increment.exec()
      expect(api.inc).toHaveBeenCalledWith(42)
      expect(counter.count).toBe(43)
    })
  })

  describe('decrement', () => {
    it('should decrement count via api', async () => {
      const counter = Counter.model(api, user)

      user.isGuest = false
      await nextTick()
      await counter.init.promise

      await counter.decrement.exec()
      expect(api.dec).toHaveBeenCalledWith(42)
      expect(counter.count).toBe(41)
    })
  })

  describe('reset', () => {
    it('should set count to 0', async () => {
      const counter = Counter.model(api, user)

      user.isGuest = false
      await nextTick()
      await counter.init.promise
      expect(counter.count).toBe(42)

      await counter.reset.exec()
      expect(counter.count).toBe(0)
    })
  })

  describe('error handling', () => {
    it('should not change count when increment fails', async () => {
      api.inc = vi.fn(() => Promise.reject(new Error('network error')))

      const counter = Counter.model(api, user)
      user.isGuest = false
      await nextTick()
      await counter.init.promise

      await counter.increment.exec()

      expect(counter.count).toBe(42)
    })

    it('should not change count when init fails', async () => {
      api.init = vi.fn(() => Promise.reject(new Error('init failed')))

      const counter = Counter.model(api, user)
      user.isGuest = false
      await nextTick()
      await counter.init.promise

      expect(counter.count).toBe(0)
    })
  })

  describe('sequential operations', () => {
    it('should increment multiple times correctly', async () => {
      const counter = Counter.model(api, user)
      user.isGuest = false
      await nextTick()
      await counter.init.promise

      await counter.increment.exec()
      await counter.increment.exec()
      await counter.increment.exec()

      expect(counter.count).toBe(45)
      expect(api.inc).toHaveBeenCalledTimes(3)
    })

    it('should handle mixed increment and decrement', async () => {
      const counter = Counter.model(api, user)
      user.isGuest = false
      await nextTick()
      await counter.init.promise

      await counter.increment.exec()
      await counter.decrement.exec()

      expect(counter.count).toBe(42)
    })
  })
})
