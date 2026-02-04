<script setup lang="ts">
import { AccountType, type Account } from '@/models/accounts';
import { NSelect } from 'naive-ui';
import { useAccountsStore } from '@/store/accounts';

interface TypeSelectProps {
    accountData: Account;
}

const { accountData } = defineProps<TypeSelectProps>();

const accountTypeOptions = [
    {
        label: 'LDAP',
        value: AccountType.LDAP,
    },
    {
        label: 'Локальная',
        value: AccountType.LOCAL,
    },
];

const store = useAccountsStore();
const { updateAccount } = store;

const selectUpdateHandler = (value: AccountType) => {
    updateAccount(accountData.id, {
        ...accountData,
        type: value,
        password: value === AccountType.LOCAL ? '' : null,
    });
};
</script>

<template>
    <div class="min-w-20">
        <NSelect
            size="small"
            :default-value="accountData.type"
            :options="accountTypeOptions"
            @update-value="selectUpdateHandler"
        />
    </div>
</template>
