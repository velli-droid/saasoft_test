<script setup lang="ts">
import TrashIcon from '@/components/Icons/TrashIcon.vue';
import { NButton, NIcon } from 'naive-ui';
import { useAccountsStore } from '../../../store/accounts';

interface ActionsBtnsProps {
    rowId: string;
}

const { rowId } = defineProps<ActionsBtnsProps>();

const store = useAccountsStore();
const { deleteAccount } = store;
</script>

<template>
    <div class="flex justify-end gap-2">
        <NButton
            quaternary
            size="small"
            type="error"
            @click="
                () => {
                    deleteAccount(rowId);
                }
            "
        >
            <template #icon>
                <NIcon :component="TrashIcon" />
            </template>
        </NButton>
    </div>
</template>
