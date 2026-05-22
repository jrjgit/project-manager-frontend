<template>
  <div class="dashboard-page">
    <section class="hero-card">
      <div>
        <div class="hero-eyebrow">产量看板</div>
        <h2 class="hero-title">项目整体产量与交付进度</h2>
        <p class="hero-subtitle">查看整体项目产量、完成进度与交付状态，辅助项目管理决策。</p>
      </div>
      <div class="hero-meta">
        <div class="meta-pill">
          <span class="meta-value">{{ statCards[0].value }}</span>
          <span class="meta-label">累计接收</span>
        </div>
        <div class="meta-pill">
          <span class="meta-value">{{ statCards[2].value }}</span>
          <span class="meta-label">已完成</span>
        </div>
      </div>
    </section>

    <section class="filter-section page-section">
      <div class="filter-bar">
        <n-select v-model:value="filters.year" :options="yearOptions" style="width: 120px" />
        <n-select v-model:value="filters.system" :options="systemOptions" style="width: 140px" />
        <n-select v-model:value="filters.project_type" :options="projectTypeOptions" style="width: 140px" />
      </div>
    </section>

    <section class="stat-section">
      <div class="action-grid">
        <div v-for="item in statCards" :key="item.label" class="stat-card">
          <div class="stat-value">{{ item.value }}</div>
          <div class="stat-label">{{ item.label }}</div>
        </div>
      </div>
    </section>

    <section class="chart-section">
      <div class="chart-grid">
        <div class="page-section chart-card">
          <div class="section-header compact-header">
            <div>
              <div class="section-kicker">趋势</div>
              <h3>月度接收产量值</h3>
            </div>
          </div>
          <div ref="receiveChartRef" class="chart-container"></div>
        </div>
        <div class="page-section chart-card">
          <div class="section-header compact-header">
            <div>
              <div class="section-kicker">趋势</div>
              <h3>月度完成产值量</h3>
            </div>
          </div>
          <div ref="completeChartRef" class="chart-container"></div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, reactive, watch } from 'vue'
import * as echarts from 'echarts'
import { NSelect } from 'naive-ui'
import { getYieldDashboard } from '@/api/dashboard'

const filters = reactive({
  year: 2026,
  system: '',
  project_type: '',
})

const yearOptions = [
  { label: '2026年', value: 2026 },
  { label: '2025年', value: 2025 },
]

const systemOptions = [
  { label: '全部系统', value: '' },
  { label: '核心系统', value: 'core' },
]

const projectTypeOptions = [
  { label: '全部类型', value: '' },
  { label: '运维需求', value: 'ops' },
  { label: '游标项目', value: 'proj' },
]

const statCards = ref([
  { value: '100/$70000', label: '累计接收' },
  { value: '1/$700', label: '未开始' },
  { value: '50/$35000', label: '已完成' },
  { value: '10/$7000', label: '开发中' },
  { value: '10/$7000', label: '测试中' },
])

const receiveChartRef = ref<HTMLDivElement>()
const completeChartRef = ref<HTMLDivElement>()
let receiveChart: echarts.ECharts | null = null
let completeChart: echarts.ECharts | null = null

const initCharts = () => {
  const commonOption = {
    backgroundColor: 'transparent',
    tooltip: { trigger: 'axis' },
    grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
    xAxis: {
      type: 'category' as const,
      data: ['1月', '2月', '3月', '4月', '5月', '6月'],
      axisLine: { lineStyle: { color: '#cbd5e1' } },
      axisLabel: { color: '#64748b' },
    },
    yAxis: {
      type: 'value' as const,
      axisLine: { lineStyle: { color: '#cbd5e1' } },
      axisLabel: { color: '#64748b' },
      splitLine: { lineStyle: { color: '#e2e8f0' } },
    },
  }

  if (receiveChartRef.value) {
    receiveChart = echarts.init(receiveChartRef.value)
    receiveChart.setOption({
      ...commonOption,
      series: [{
        data: [12, 20, 15, 8, 22, 18],
        type: 'bar',
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: '#6366f1' },
            { offset: 1, color: '#8b5cf6' },
          ]),
          borderRadius: [6, 6, 0, 0],
        },
      }],
    })
  }
  if (completeChartRef.value) {
    completeChart = echarts.init(completeChartRef.value)
    completeChart.setOption({
      ...commonOption,
      series: [{
        data: [10, 18, 14, 7, 20, 16],
        type: 'bar',
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: '#10b981' },
            { offset: 1, color: '#34d399' },
          ]),
          borderRadius: [6, 6, 0, 0],
        },
      }],
    })
  }
}

const loadData = async () => {
  try {
    const res = await getYieldDashboard(filters)
    const data = res.data.data
    if (data) {
      statCards.value = [
        { value: `${data.total_received}/$${data.total_amount}`, label: '累计接收' },
        { value: `${data.not_started}/$${data.not_started * 700}`, label: '未开始' },
        { value: `${data.completed}/$${data.completed * 700}`, label: '已完成' },
        { value: `${data.in_development}/$${data.in_development * 700}`, label: '开发中' },
        { value: `${data.in_testing}/$${data.in_testing * 700}`, label: '测试中' },
      ]
      if (data.monthly_received) {
        receiveChart?.setOption({
          xAxis: { data: data.monthly_received.map((m: any) => m.month) },
          series: [{ data: data.monthly_received.map((m: any) => m.count) }],
        })
      }
      if (data.monthly_completed) {
        completeChart?.setOption({
          xAxis: { data: data.monthly_completed.map((m: any) => m.month) },
          series: [{ data: data.monthly_completed.map((m: any) => m.count) }],
        })
      }
    }
  } catch (e) {
    // ignore
  }
}

onMounted(() => {
  initCharts()
  loadData()
})

watch(filters, () => {
  loadData()
})

window.addEventListener('resize', () => {
  receiveChart?.resize()
  completeChart?.resize()
})
</script>

<style scoped>
.dashboard-page {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.hero-card {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 20px;
  padding: 28px 30px;
  border-radius: 24px;
  background: linear-gradient(135deg, #0f172a 0%, #1e293b 55%, #312e81 100%);
  color: white;
  box-shadow: 0 18px 48px rgba(15, 23, 42, 0.18);
}

.hero-eyebrow {
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.72);
  margin-bottom: 12px;
}

.hero-title {
  margin: 0;
  font-size: 28px;
  font-weight: 700;
  line-height: 1.25;
}

.hero-subtitle {
  margin: 12px 0 0;
  max-width: 760px;
  font-size: 14px;
  line-height: 1.7;
  color: rgba(255, 255, 255, 0.82);
}

.hero-meta {
  display: flex;
  gap: 12px;
}

.meta-pill {
  min-width: 92px;
  padding: 14px 16px;
  border-radius: 18px;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.12);
  backdrop-filter: blur(6px);
}

.meta-value {
  display: block;
  font-size: 24px;
  font-weight: 700;
}

.meta-label {
  display: block;
  margin-top: 4px;
  font-size: 12px;
  color: rgba(255, 255, 255, 0.74);
}

.action-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 16px;
}

.stat-card {
  padding: 20px;
  border-radius: 20px;
  border: 1px solid #e2e8f0;
  background: white;
  text-align: center;
  transition: transform 0.18s ease, box-shadow 0.18s ease;
}

.stat-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 16px 36px rgba(15, 23, 42, 0.08);
}

.stat-value {
  font-size: 28px;
  font-weight: 700;
  color: #0f172a;
  margin-bottom: 8px;
}

.stat-label {
  font-size: 14px;
  color: #64748b;
}

.chart-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.chart-card {
  min-height: 420px;
}

.chart-container {
  width: 100%;
  height: 320px;
}

.section-header.compact-header {
  margin-bottom: 14px;
}

@media (max-width: 1200px) {
  .action-grid,
  .chart-grid {
    grid-template-columns: 1fr;
  }
  .hero-card {
    flex-direction: column;
  }
}
</style>
