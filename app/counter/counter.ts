import { ProtoModel, action } from '@vue-modeler/model'
import type { ShallowReactive } from 'vue'

interface ApiService {
  init: () => Promise<number>
  inc: (currentCount: number) => Promise<number>
  dec: (currentCount: number) => Promise<number>
}

interface User {
  isGuest: boolean
}

export class Counter extends ProtoModel {
  protected _count = 0

  constructor(
    private apiService: ApiService,
    private user: ShallowReactive<User>
  ) {
    super()

    this.watch(
      () => this.user.isGuest, 
      (isGuest: boolean) => {
        // user logged out 
        if (isGuest) {
          this.reset()

          return 
        }

        // user logged in 
        this.init() // it is equal this.action(this.init).exec()
      },
      { immediate: true }
    )
  }

  get count(): number {
    return this._count
  }

  @action async init(): Promise<void> {
    if (this.user.isGuest) {
      return
    }

    this._count = await this.apiService.init()
  }

  @action async increment(): Promise<void> {
    this._count = await this.apiService.inc(this._count)
  }

  @action async decrement(): Promise<void> {
    this._count = await this.apiService.dec(this._count)
  }

  @action async reset(): Promise<void> {
    this._count = 0
  }
}