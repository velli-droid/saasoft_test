<script setup lang="ts">
import { NInput } from 'naive-ui';

interface PasswordInputProps {
    password: string | null;
}

const { password } = defineProps<PasswordInputProps>();
</script>

<template>
    <NInput
        class="w-full"
        type="password"
        size="small"
        show-password-on="mousedown"
        placeholder="Введите пароль"
        :maxlength="100"
        :default-value="password"
    />
</template>
