<script setup lang="ts">
defineProps<{ texto: string, passos: string[] }>()
</script>

<template>
  <div class="flex flex-col items-center gap-5">
    <p class="mx-auto max-w-md text-center text-sm text-muted">{{ texto }}</p>
    <ol class="flex w-full max-w-md flex-col divide-y divide-default rounded-lg border border-default bg-elevated/40 text-left">
      <li v-for="(p, i) in passos" :key="p" class="flex items-start gap-3 px-4 py-3">
        <span class="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold tabular-nums text-primary">{{ i + 1 }}</span>
        <span class="text-pretty pt-0.5 text-sm text-default">{{ p }}</span>
      </li>
    </ol>
  </div>
</template>
