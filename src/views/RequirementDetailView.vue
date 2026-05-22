<template>
  <div class="detail-page">
    <div class="detail-header">
      <n-button text @click="router.back()">
        <template #icon>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:16px;height:16px"><path d="M19 12H5"/><polyline points="12 19 5 12 12 5"/></svg>
        </template>
        返回
      </n-button>
    </div>

    <div v-if="requirementStore.current" class="detail-grid">
      <div class="page-section">
        <n-descriptions title="基本信息" :columns="3" bordered>
          <n-descriptions-item label="需求编号">{{ requirementStore.current.number }}</n-descriptions-item>
          <n-descriptions-item label="业务负责人">{{ requirementStore.current.person || '-' }}</n-descriptions-item>
          <n-descriptions-item label="需求状态">
            <StatusTag type="requirement" :status="requirementStore.current.status" />
          </n-descriptions-item>
          <n-descriptions-item label="优先级">
            <n-tag :type="requirementStore.current.priority === 1 ? 'error' : requirementStore.current.priority === 2 ? 'warning' : 'default'" size="small" round>
              {{ requirementStore.current.priority === 1 ? '高' : requirementStore.current.priority === 2 ? '中' : '低' }}
            </n-tag>
          </n-descriptions-item>
          <n-descriptions-item label="发布迭代">{{ requirementStore.current.iteration || '-' }}</n-descriptions-item>
          <n-descriptions-item label="所属项目">{{ requirementStore.current.project || '-' }}</n-descriptions-item>
        </n-descriptions>
        <n-divider />
        <n-descriptions title="需求描述" :columns="1">
          <n-descriptions-item>{{ requirementStore.current.description || '无' }}</n-descriptions-item>
        </n-descriptions>
        <n-descriptions title="需求方案" :columns="1">
          <n-descriptions-item>{{ requirementStore.current.scheme || '无' }}</n-descriptions-item>
        </n-descriptions>
      </div>

      <div class="page-section">
        <div class="section-header">
          <div>
            <div class="section-kicker">进度</div>
            <h3>开发进度</h3>
          </div>
        </div>
        <div class="progress-grid">
          <div v-for="item in devProgress" :key="item.label" class="progress-card">
            <div class="progress-value">{{ item.value }}%</div>
            <div class="progress-label">{{ item.label }}</div>
            <div v-if="item.delay" class="progress-delay">已延期: {{ item.delay }}天</div>
          </div>
        </div>
      </div>

      <div class="page-section">
        <div class="section-header">
          <div>
            <div class="section-kicker">质量</div>
            <h3>综合测试进度</h3>
          </div>
        </div>
        <div class="bug-stat-row">
          <div v-for="item in bugStats" :key="item.label" class="bug-stat-item">
            <div class="bug-stat-value">{{ item.value }}</div>
            <div class="bug-stat-label">{{ item.label }}</div>
          </div>
        </div>
      </div>

      <div class="action-bar">
        <n-button type="primary">
          <template #icon>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:16px;height:16px"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>
          </template>
          纳入发布清单
        </n-button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { NButton, NDescriptions, NDescriptionsItem, NTag, NDivider } from 'naive-ui'
import { useRequirementStore } from '@/stores/requirement'
import StatusTag from '@/components/StatusTag.vue'

const route = useRoute()
const router = useRouter()
const requirementStore = useRequirementStore()

const devProgress = [
  { label: '后台', value: 90, delay: 3 },
  { label: 'IOS', value: 90 },
  { label: '安卓', value: 90 },
  { label: '鸿蒙', value: 90, delay: 3 },
  { label: '小程序', value: 90 },
  { label: 'H5', value: 90 },
]

const bugStats = [
  { value: 50, label: '累计BUG数量' },
  { value: 20, label: '已关闭BUG数量' },
  { value: 20, label: '修复中BUG数量' },
  { value: 20, label: '待复测BUG数量' },
  { value: 20, label: '测试中BUG数量' },
]

onMounted(() => {
  const id = route.params.id as string
  if (id) {
    requirementStore.fetchDetail(id)
  }
})
</script>

<style scoped>
.detail-page {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.detail-header {
  display: flex;
  align-items: center;
  gap: 16px;
}

.detail-grid {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.progress-grid {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 16px;
}

.progress-card {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 14px;
  padding: 20px;
  text-align: center;
}

.progress-value {
  font-size: 28px;
  font-weight: 700;
  color: #0f172a;
  margin-bottom: 8px;
}

.progress-label {
  font-size: 14px;
  color: #64748b;
}

.progress-delay {
  font-size: 12px;
  color: #f43f5e;
  margin-top: 4px;
}

.bug-stat-row {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 16px;
}

.bug-stat-item {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 14px;
  padding: 20px;
  text-align: center;
}

.bug-stat-value {
  font-size: 24px;
  font-weight: 700;
  color: #0f172a;
  margin-bottom: 8px;
}

.bug-stat-label {
  font-size: 13px;
  color: #64748b;
}

.action-bar {
  display: flex;
  justify-content: flex-start;
}

@media (max-width: 900px) {
  .progress-grid { grid-template-columns: repeat(3, 1fr); }
  .bug-stat-row { grid-template-columns: repeat(2, 1fr); }
}
</style>
