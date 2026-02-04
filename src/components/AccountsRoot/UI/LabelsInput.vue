<script setup lang="ts">
import { computed } from 'vue';
import { NInput } from 'naive-ui';
import type { Account } from '@/models/accounts';
import { useAccountsStore } from '@/store/accounts';
import parseLabels from '@/utils/parseLabels';
import { ref } from 'vue';

interface LabelsInputProps {
    accountData: Account;
}

const { accountData } = defineProps<LabelsInputProps>();

const store = useAccountsStore();
const { updateAccount } = store;

const labelsString = computed(() => {
    return accountData.labels.map((i) => i.text).join(';');
});
const inputValue = ref<string>(labelsString.value);

const inputBlurHandler = () => {
    updateAccount(accountData.id, {
        ...accountData,
        labels: parseLabels(inputValue.value),
    });
};
</script>

<template>
    <NInput
        v-model:value="inputValue"
        type="text"
        size="small"
        placeholder="Добавьте метки"
        :maxlength="50"
        @blur="inputBlurHandler"
    />
</template>
