<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { Delete, View, Hide } from '@element-plus/icons-vue'
import { useAccountsStore } from '../stores/accounts'
import type { AccountType } from '../types/account'

const props = defineProps<{
  accountId: string
}>()

const emit = defineEmits<{
  delete: [id: string]
}>()

const store = useAccountsStore()

const labelsInput = ref('')
const type = ref<AccountType>('local')
const login = ref('')
const password = ref('')
const showPassword = ref(false)

const errors = ref({
  login: false,
  password: false
})

const touched = ref({
  login: false,
  password: false
})

const isLdap = computed(() => type.value === 'ldap')

const typeOptions = [
  { value: 'local', label: 'Локальная' },
  { value: 'ldap', label: 'LDAP' }
]

onMounted(() => {
  const account = store.getAccountById(props.accountId)
  if (account) {
    labelsInput.value = store.labelsToString(account.labels)
    type.value = account.type
    login.value = account.login
    password.value = account.password || ''

    // Mark as touched if already has values (existing account)
    if (account.login) {
      touched.value.login = true
    }
    if (account.password) {
      touched.value.password = true
    }
  }
})

function validateAndSave() {
  // Only show error if field was touched
  const loginInvalid = !login.value.trim()
  const passwordInvalid = !isLdap.value && !password.value.trim()

  errors.value.login = touched.value.login && loginInvalid
  errors.value.password = touched.value.password && passwordInvalid

  const isValid = !loginInvalid && !passwordInvalid

  if (isValid) {
    store.updateAccount(props.accountId, {
      labelsInput: labelsInput.value,
      type: type.value,
      login: login.value,
      password: isLdap.value ? null : password.value
    })
  }
}

function handleLabelsBlur() {
  store.updateAccount(props.accountId, {
    labelsInput: labelsInput.value
  })
}

function handleTypeChange(newType: AccountType) {
  type.value = newType
  if (newType === 'ldap') {
    password.value = ''
    errors.value.password = false
  }
  validateAndSave()
}

function handleLoginBlur() {
  touched.value.login = true
  validateAndSave()
}

function handlePasswordBlur() {
  touched.value.password = true
  validateAndSave()
}

function handleDelete() {
  emit('delete', props.accountId)
}

function togglePasswordVisibility() {
  showPassword.value = !showPassword.value
}
</script>

<template>
  <div class="account-row">
    <div class="field field-labels">
      <el-input
        v-model="labelsInput"
        placeholder="Значение"
        maxlength="50"
        @blur="handleLabelsBlur"
      />
    </div>

    <div class="field field-type">
      <el-select
        :model-value="type"
        @change="handleTypeChange"
      >
        <el-option
          v-for="option in typeOptions"
          :key="option.value"
          :label="option.label"
          :value="option.value"
        />
      </el-select>
    </div>

    <div class="field field-login">
      <el-input
        v-model="login"
        placeholder="Значение"
        maxlength="100"
        :class="{ 'is-error': errors.login }"
        @blur="handleLoginBlur"
      />
    </div>

    <div class="field field-password" v-if="!isLdap">
      <el-input
        v-model="password"
        :type="showPassword ? 'text' : 'password'"
        placeholder="Значение"
        maxlength="100"
        :class="{ 'is-error': errors.password }"
        @blur="handlePasswordBlur"
      >
        <template #suffix>
          <el-icon
            class="password-toggle"
            @click="togglePasswordVisibility"
          >
            <View v-if="showPassword" />
            <Hide v-else />
          </el-icon>
        </template>
      </el-input>
    </div>

    <div class="field field-actions">
      <el-button
        type="danger"
        :icon="Delete"
        circle
        plain
        @click="handleDelete"
      />
    </div>
  </div>
</template>

<style scoped>
.account-row {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 8px 0;
}

.field {
  flex-shrink: 0;
}

.field-labels {
  width: 200px;
}

.field-type {
  width: 140px;
}

.field-login {
  min-width: 180px;
  flex-grow: 2;
}

.field-password {
  width: 180px;
}

.field-actions {
  width: 40px;
  display: flex;
  justify-content: center;
}

.password-toggle {
  cursor: pointer;
  color: var(--el-text-color-placeholder);
}

.password-toggle:hover {
  color: var(--el-text-color-regular);
}

:deep(.is-error .el-input__wrapper) {
  box-shadow: 0 0 0 1px var(--el-color-danger) inset;
}
</style>
