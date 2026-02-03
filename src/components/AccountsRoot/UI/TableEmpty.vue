<script setup lang="ts">
import { NIcon } from 'naive-ui';
import InbloxEmptyIcon from '@/components/Icons/InbloxEmptyIcon.vue';
</script>

<template>
    <div class="p-5 text-center opacity-40 select-none">
        <NIcon size="48" :component="InbloxEmptyIcon" />
        <p class="max-w-2xs">
            Нажмите кнопку выше, <br />
            чтобы добавить новую запись!
        </p>
    </div>
</template>
