<script setup lang="ts">
// Simulate a large mounted screen (~4MB per instance on V8 heap)
const payload = new Array(500_000).fill(1.23)

defineExpose({ payload })
</script>

<template>
  <div>
    <ChildItem v-for="i in 20" :key="i" :label="`item-${i}`" />
  </div>
</template>
