export type AuthSubjectType = 'user' | 'admin'

export interface AccessTokenPayload {
  sub: string
  type: AuthSubjectType
  username?: string
  roles?: string[]
  permissions?: string[]
}
