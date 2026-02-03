<script setup lang="ts">
import { NAlert, NButton, NIcon } from 'naive-ui';
import PlusIcon from '../Icons/PlusIcon.vue';
</script>

<template>
    <div class="py-4">
        <div class="container">
            <div class="flex items-center justify-between gap-4 mb-8">
                <h1 class="text-4xl font-bold">Учетные записи</h1>
                <NButton type="primary" icon-placement="left">
                    <template #icon>
                        <NIcon>
                            <PlusIcon />
                        </NIcon>
                    </template>
                    <span>Добавить запись</span>
                </NButton>
            </div>
            <NAlert type="info">
                <span class="font-medium"
                    >Для указания нескольких меток для одной пары логин/пароль
                    используйте разделитель ;</span
                >
            </NAlert>
        </div>
    </div>
</template>
