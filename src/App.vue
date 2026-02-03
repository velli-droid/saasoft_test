<script setup lang="ts">
import { NConfigProvider } from 'naive-ui';
import { AccountsRoot, PageHeader } from './components';
</script>

<template>
    <NConfigProvider>
        <div class="flex flex-col min-h-screen">
            <PageHeader />
            <AccountsRoot class="grow" />
        </div>
    </NConfigProvider>
</template>
