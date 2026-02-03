<script setup lang="ts">
import { NDataTable } from 'naive-ui';
import useAccountsTable from './hooks/useAccountsTable';
import AccountsTableEmpty from './UI/TableEmpty.vue';
const { columns, data } = useAccountsTable();
</script>

<template>
    <div class="container">
        <NDataTable size="small" :data="data" :columns="columns">
            <template #empty>
                <AccountsTableEmpty />
            </template>
        </NDataTable>
    </div>
</template>
