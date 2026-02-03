<script setup lang="ts">
import { AccountType } from '@/models';
import { NSelect } from 'naive-ui';

interface TypeSelectProps {
    activeType: AccountType;
}

const { activeType } = defineProps<TypeSelectProps>();

const accountTypeOptions = Object.keys(AccountType).map((key) => ({
    label: key,
    value: AccountType[key as keyof typeof AccountType],
}));
</script>

<template>
    <div class="min-w-20">
        <NSelect
            size="small"
            :default-value="activeType"
            :options="accountTypeOptions"
        />
    </div>
</template>
