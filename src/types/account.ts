export interface LabelItem {
  text: string
}

export type AccountType = 'local' | 'ldap'

export interface Account {
  id: string
  labels: LabelItem[]
  type: AccountType
  login: string
  password: string | null
}

export interface AccountFormData {
  id: string
  labelsInput: string
  type: AccountType
  login: string
  password: string
  isValid: boolean
  errors: {
    login: boolean
    password: boolean
  }
}
