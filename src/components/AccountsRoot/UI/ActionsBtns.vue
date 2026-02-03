<script setup lang="ts">
import TrashIcon from '@/components/Icons/TrashIcon.vue';
import { NButton, NIcon } from 'naive-ui';

interface ActionsBtnsProps {
    rowId: number;
}

const { rowId } = defineProps<ActionsBtnsProps>();

const deleteButtonClickHandler = () => {
    console.log('ROW ID!!!', rowId);
};
</script>

<template>
    <div class="flex justify-end gap-2">
        <NButton quaternary type="error" @click="deleteButtonClickHandler">
            <template #icon>
                <NIcon :component="TrashIcon" />
            </template>
        </NButton>
    </div>
</template>
