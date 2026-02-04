<script setup lang="ts">
import { NAlert, NButton, NH1, NIcon } from 'naive-ui';
import PlusIcon from '@/components/Icons/PlusIcon.vue';
import { useAccountsStore } from '@/store/accounts';

const store = useAccountsStore();
const { addAccount } = store;
</script>

<template>
    <div class="py-4">
        <div class="container">
            <div class="flex items-center justify-between gap-4 mb-4">
                <NH1 class="text-4xl font-bold">Учетные записи</NH1>
                <NButton
                    type="primary"
                    icon-placement="left"
                    @click="
                        () => {
                            addAccount();
                        }
                    "
                >
                    <template #icon>
                        <NIcon :component="PlusIcon" />
                    </template>
                    <span>Добавить запись</span>
                </NButton>
            </div>
            <NAlert type="info">
                <span class="font-medium">
                    Чтобы указать несколько меток для одной записи, используйте
                    разделитель ;
                </span>
            </NAlert>
        </div>
    </div>
</template>
