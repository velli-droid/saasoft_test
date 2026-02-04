<script setup lang="ts">
import { onMounted } from 'vue';
import { NDataTable } from 'naive-ui';
import useAccountsTable from './hooks/useAccountsTable';
import AccountsTableEmpty from './UI/TableEmpty.vue';

const { columns, accounts, savedAccounts } = useAccountsTable();

onMounted(() => {
    accounts.value = [...savedAccounts.value];
});
</script>

<template>
    <div class="container">
        <NDataTable
            size="small"
            :data="accounts"
            :columns="columns"
            :row-key="(data) => data.id"
        >
            <template #empty>
                <AccountsTableEmpty />
            </template>
        </NDataTable>
    </div>
</template>
