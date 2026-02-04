<script setup lang="ts">
import { NInput } from 'naive-ui';
import { computed, ref } from 'vue';
import type { Account } from '@/models/accounts';
import { useAccountsStore } from '@/store/accounts';

interface LoginInputProps {
    accountData: Account;
}

const { accountData } = defineProps<LoginInputProps>();

const store = useAccountsStore();
const { updateAccount } = store;

const inputValue = ref<string>(accountData.login);
const errorString = computed(() => {
    return accountData.errors?.login ?? '';
});

const inputBlurHandler = () => {
    updateAccount(accountData.id, {
        ...accountData,
        login: inputValue.value,
    });
};
</script>

<template>
    <div class="flex flex-col">
        <NInput
            v-model:value="inputValue"
            class="w-full"
            type="text"
            size="small"
            placeholder="Введите логин"
            :maxlength="100"
            :status="errorString ? 'error' : undefined"
            @blur="inputBlurHandler"
        />
    </div>
</template>
