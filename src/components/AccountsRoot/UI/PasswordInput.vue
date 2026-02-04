<script setup lang="ts">
import { NInput } from 'naive-ui';
import { computed, ref } from 'vue';
import type { Account } from '@/models/accounts';
import { useAccountsStore } from '@/store/accounts';

interface PasswordInputProps {
    accountData: Account;
}

const { accountData } = defineProps<PasswordInputProps>();

const store = useAccountsStore();
const { updateAccount } = store;

const inputValue = ref<string>(accountData.password ?? '');

const errorString = computed(() => {
    return accountData.errors?.password ?? '';
});

const inputBlurHandler = () => {
    updateAccount(accountData.id, {
        ...accountData,
        password: inputValue.value,
    });
};
</script>

<template>
    <NInput
        v-model:value="inputValue"
        class="w-full"
        type="password"
        size="small"
        show-password-on="mousedown"
        placeholder="Введите пароль"
        :maxlength="100"
        :status="errorString ? 'error' : undefined"
        @blur="inputBlurHandler"
    />
</template>
