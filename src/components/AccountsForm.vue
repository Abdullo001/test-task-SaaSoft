<script setup lang="ts">
import { Plus } from '@element-plus/icons-vue'
import { useAccountsStore } from '../stores/accounts'
import AccountRow from './AccountRow.vue'

const store = useAccountsStore()

function handleAddAccount() {
  store.addAccount()
}

function handleDeleteAccount(id: string) {
  store.deleteAccount(id)
}
</script>

<template>
  <div class="accounts-form">
    <div class="header">
      <h2 class="title">Учетные записи</h2>
      <el-button
        :icon="Plus"
        circle
        @click="handleAddAccount"
      />
    </div>

    <el-alert
      type="info"
      :closable="false"
      show-icon
      class="hint"
    >
      <template #title>
        Для указания нескольких меток для одной пары логин/пароль используйте разделитель ;
      </template>
    </el-alert>

    <div class="accounts-list" v-if="store.accounts.length > 0">
      <div class="list-header">
        <div class="header-cell header-labels">Метки</div>
        <div class="header-cell header-type">Тип записи</div>
        <div class="header-cell header-login">Логин</div>
        <div class="header-cell header-password">Пароль</div>
        <div class="header-cell header-actions"></div>
      </div>

      <AccountRow
        v-for="account in store.accounts"
        :key="account.id"
        :account-id="account.id"
        @delete="handleDeleteAccount"
      />
    </div>

    <div v-else class="empty-state">
      <p>Нет учетных записей. Нажмите "+" чтобы добавить.</p>
    </div>
  </div>
</template>

<style scoped>
.accounts-form {
  max-width: 900px;
  margin: 0 auto;
  padding: 24px;
}

.header {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 20px;
}

.title {
  margin: 0;
  font-size: 20px;
  font-weight: 500;
}

.hint {
  margin-bottom: 24px;
}

.accounts-list {
  border: 1px solid var(--el-border-color-light);
  border-radius: 8px;
  padding: 16px;
}

.list-header {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 8px 0 16px;
  border-bottom: 1px solid var(--el-border-color-lighter);
  margin-bottom: 8px;
}

.header-cell {
  font-size: 14px;
  color: var(--el-text-color-secondary);
  flex-shrink: 0;
}

.header-labels {
  width: 200px;
}

.header-type {
  width: 140px;
}

.header-login {
  width: 180px;
}

.header-password {
  width: 180px;
}

.header-actions {
  width: 40px;
}

.empty-state {
  text-align: center;
  padding: 40px;
  color: var(--el-text-color-secondary);
}
</style>
