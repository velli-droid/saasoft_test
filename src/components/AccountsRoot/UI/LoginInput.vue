<script setup lang="ts">
import { NInput } from 'naive-ui';

interface LoginInputProps {
    login: string;
}

const { login } = defineProps<LoginInputProps>();
</script>

<template>
    <NInput
        class="w-full"
        type="text"
        size="small"
        placeholder="Введите логин"
        :maxlength="100"
        :default-value="login"
    />
</template>
