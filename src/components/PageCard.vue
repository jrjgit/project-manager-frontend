<template>
  <div class="page-card" :class="customClass">
    <slot />
  </div>
</template>

<script setup lang="ts">
interface Props {
  customClass?: string
}
defineProps<Props>()
</script>

<style scoped>
.page-card {
  background: #ffffff;
  border-radius: 20px;
  border: 1px solid #e2e8f0;
  padding: 20px;
  transition: all 0.3s ease;
}
</style>
