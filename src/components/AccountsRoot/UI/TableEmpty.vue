<script setup lang="ts">
import { NIcon, NP } from 'naive-ui';
import InbloxEmptyIcon from '@/components/Icons/InbloxEmptyIcon.vue';
</script>

<template>
    <div class="p-5 text-center opacity-40 select-none">
        <NIcon size="40" :component="InbloxEmptyIcon" />
        <NP class="max-w-2xs">
            Нажмите кнопку выше, <br />
            чтобы добавить новую запись!
        </NP>
    </div>
</template>
