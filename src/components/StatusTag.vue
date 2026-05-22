<template>
  <n-tag :type="tagType" size="small" round>
    {{ label }}
  </n-tag>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { NTag } from 'naive-ui'

interface Props {
  type: 'requirement' | 'feature' | 'devTask' | 'qaTask' | 'bug'
  status: number
}

const props = defineProps<Props>()

const statusMap: Record<string, Record<number, { label: string; tone: 'default' | 'primary' | 'success' | 'warning' | 'error' }>> = {
  requirement: {
    0: { label: '待领取', tone: 'warning' },
    1: { label: '设计中', tone: 'primary' },
    2: { label: '开发中', tone: 'primary' },
    3: { label: '测试中', tone: 'warning' },
    4: { label: '已上线', tone: 'success' },
    5: { label: '废弃', tone: 'error' },
  },
  feature: {
    1: { label: '规划中', tone: 'warning' },
    2: { label: '已锁定', tone: 'primary' },
    3: { label: '开发中', tone: 'primary' },
    4: { label: '开发完毕', tone: 'success' },
  },
  devTask: {
    1: { label: '待开始', tone: 'warning' },
    2: { label: '进行中', tone: 'primary' },
    3: { label: '已完成', tone: 'success' },
    4: { label: '已废弃', tone: 'error' },
  },
  qaTask: {
    1: { label: '待开始', tone: 'warning' },
    2: { label: '进行中', tone: 'primary' },
    3: { label: '已完成', tone: 'success' },
    4: { label: '已废弃', tone: 'error' },
  },
  bug: {
    0: { label: '未修复', tone: 'error' },
    1: { label: '已修复', tone: 'success' },
    2: { label: '非Bug', tone: 'warning' },
    3: { label: '已关闭', tone: 'primary' },
  },
}

const meta = computed(() => statusMap[props.type]?.[props.status])
const label = computed(() => meta.value?.label || '未知')
const tagType = computed(() => meta.value?.tone || 'default')
</script>
