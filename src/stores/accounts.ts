import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { Account, LabelItem, AccountType } from '../types/account'

export const useAccountsStore = defineStore('accounts', () => {
  const accounts = ref<Account[]>([])

  function generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substring(2)
  }

  function parseLabels(labelsInput: string): LabelItem[] {
    if (!labelsInput.trim()) {
      return []
    }
    return labelsInput
      .split(';')
      .map(label => label.trim())
      .filter(label => label.length > 0)
      .map(text => ({ text }))
  }

  function addAccount(): string {
    const id = generateId()
    accounts.value.push({
      id,
      labels: [],
      type: 'local',
      login: '',
      password: null
    })
    return id
  }

  function updateAccount(
    id: string,
    data: {
      labelsInput?: string
      type?: AccountType
      login?: string
      password?: string | null
    }
  ): void {
    const account = accounts.value.find(acc => acc.id === id)
    if (!account) return

    if (data.labelsInput !== undefined) {
      account.labels = parseLabels(data.labelsInput)
    }
    if (data.type !== undefined) {
      account.type = data.type
      if (data.type === 'ldap') {
        account.password = null
      }
    }
    if (data.login !== undefined) {
      account.login = data.login
    }
    if (data.password !== undefined && account.type === 'local') {
      account.password = data.password
    }
  }

  function deleteAccount(id: string): void {
    const index = accounts.value.findIndex(acc => acc.id === id)
    if (index !== -1) {
      accounts.value.splice(index, 1)
    }
  }

  function getAccountById(id: string): Account | undefined {
    return accounts.value.find(acc => acc.id === id)
  }

  function labelsToString(labels: LabelItem[]): string {
    return labels.map(l => l.text).join('; ')
  }

  return {
    accounts,
    addAccount,
    updateAccount,
    deleteAccount,
    getAccountById,
    labelsToString
  }
}, {
  persist: true
})
