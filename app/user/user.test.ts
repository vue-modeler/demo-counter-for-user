import { describe, it, expect, vi, beforeEach } from 'vitest'
import { User } from './user'

function createMockApi() {
  return {
    login: vi.fn((name: string) => Promise.resolve(`jwt-for-${name}`)),
    logout: vi.fn(() => Promise.resolve()),
  }
}

describe('User', () => {
  let api: ReturnType<typeof createMockApi>

  beforeEach(() => {
    api = createMockApi()
  })

  describe('initial state', () => {
    it('should be guest by default', () => {
      const user = User.model(api)

      expect(user.isGuest).toBe(true)
      expect(user.name).toBe('')
    })
  })

  describe('login', () => {
    it('should set name and become non-guest', async () => {
      const user = User.model(api)

      await user.login.exec('Alice')

      expect(user.isGuest).toBe(false)
      expect(user.name).toBe('Alice')
      expect(api.login).toHaveBeenCalledWith('Alice')
    })

    it('should keep guest state when api fails', async () => {
      api.login = vi.fn(() => Promise.reject(new Error('auth failed')))

      const user = User.model(api)
      await user.login.exec('Alice')

      expect(user.isGuest).toBe(true)
      expect(user.name).toBe('')
    })
  })

  describe('logout', () => {
    it('should clear name and become guest', async () => {
      const user = User.model(api)
      await user.login.exec('Alice')
      expect(user.isGuest).toBe(false)

      await user.logout.exec()

      expect(user.isGuest).toBe(true)
      expect(user.name).toBe('')
      expect(api.logout).toHaveBeenCalledOnce()
    })

    it('should keep logged-in state when api fails', async () => {
      api.logout = vi.fn(() => Promise.reject(new Error('logout failed')))

      const user = User.model(api)
      await user.login.exec('Alice')

      await user.logout.exec()

      expect(user.isGuest).toBe(false)
      expect(user.name).toBe('Alice')
    })
  })

  describe('login after logout', () => {
    it('should allow re-login with different name', async () => {
      const user = User.model(api)

      await user.login.exec('Alice')
      expect(user.name).toBe('Alice')

      await user.logout.exec()
      expect(user.isGuest).toBe(true)

      await user.login.exec('Bob')
      expect(user.name).toBe('Bob')
      expect(user.isGuest).toBe(false)
    })
  })
})
