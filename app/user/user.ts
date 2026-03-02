import { ProtoModel, action } from '@vue-modeler/model'

interface ApiService {
  login: (name: string) => Promise<string>
  logout: () => Promise<void>
}

export class User extends ProtoModel {
  protected _jwt = ''
  protected _name= ''

  constructor(
    private apiService: ApiService,
  ) {
    super()
  }

  get name(): string {
    return this._name
  }

  get isGuest(): boolean {
    return !this._jwt
  }

  @action async login(name: string): Promise<void> {
    this._jwt = await this.apiService.login(name)
    this._name = name
  }

  @action async logout(): Promise<void> {
    await this.apiService.logout()
    this._jwt = ''
    this._name = ''
  }
}