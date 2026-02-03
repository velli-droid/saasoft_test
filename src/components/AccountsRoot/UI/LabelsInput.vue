<script setup lang="ts">
import { NInput } from 'naive-ui';

interface LabelsInputProps {
    labels: string;
}

const { labels } = defineProps<LabelsInputProps>();
</script>

<template>
    <NInput
        class="w-full"
        type="text"
        size="small"
        placeholder="Добавьте метки"
        :default-value="labels"
    />
</template>
