<template>
  <div class="dashboard-page">
    <section class="filter-section page-section page-section-compact">
      <div class="filter-bar">
        <n-select v-model:value="filters.year" :options="yearOptions" style="width: 120px" />
        <n-select v-model:value="filters.month" :options="monthOptions" style="width: 120px" />
      </div>
    </section>

    <section class="chart-section">
      <div class="page-section chart-card">
        <div class="section-header compact-header">
          <div>
            <div class="section-kicker">进度</div>
            <h3>进行中任务</h3>
          </div>
        </div>
        <div ref="inProgressChartRef" class="chart-container"></div>
      </div>

      <div class="page-section chart-card">
        <div class="section-header compact-header">
          <div>
            <div class="section-kicker">风险</div>
            <h3>已延期任务</h3>
          </div>
        </div>
        <div ref="delayedChartRef" class="chart-container"></div>
      </div>

      <div class="page-section chart-card">
        <div class="section-header compact-header">
          <div>
            <div class="section-kicker">产出</div>
            <h3>绩效产能</h3>
          </div>
        </div>
        <div ref="performanceChartRef" class="chart-container"></div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, reactive } from 'vue'
import * as echarts from 'echarts'
import { NSelect } from 'naive-ui'
import { getEmployeeDashboard } from '@/api/dashboard'

const filters = reactive({ year: 2026, month: 0 })

const yearOptions = [
  { label: '2026年', value: 2026 },
  { label: '2025年', value: 2025 },
]

const monthOptions = [
  { label: '全部', value: 0 },
  ...Array.from({ length: 12 }, (_, i) => ({ label: `${i + 1}月`, value: i + 1 })),
]

const inProgressChartRef = ref<HTMLDivElement>()
const delayedChartRef = ref<HTMLDivElement>()
const performanceChartRef = ref<HTMLDivElement>()

let inProgressChart: echarts.ECharts | null = null
let delayedChart: echarts.ECharts | null = null
let performanceChart: echarts.ECharts | null = null

const buildOption = (data: { name: string; score: number }[], colorStart: string, colorEnd: string) => ({
  backgroundColor: 'transparent',
  tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
  grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
  xAxis: {
    type: 'category' as const,
    data: data.map(d => d.name),
    axisLine: { lineStyle: { color: '#cbd5e1' } },
    axisLabel: { color: '#64748b' },
  },
  yAxis: {
    type: 'value' as const,
    axisLine: { lineStyle: { color: '#cbd5e1' } },
    axisLabel: { color: '#64748b' },
    splitLine: { lineStyle: { color: '#e2e8f0' } },
  },
  series: [{
    data: data.map(d => d.score),
    type: 'bar',
    itemStyle: {
      color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
        { offset: 0, color: colorStart },
        { offset: 1, color: colorEnd },
      ]),
      borderRadius: [6, 6, 0, 0],
    },
    label: { show: true, position: 'top', color: '#64748b' },
  }],
})

const initCharts = () => {
  const inProgressData = [{ name: '张三', score: 9.5 }, { name: '李四', score: 11.5 }, { name: '王五', score: 8.0 }, { name: '赵六', score: 16.4 }]
  const delayedData = [{ name: '张三', score: 2.0 }, { name: '李四', score: 0 }, { name: '王五', score: 1.5 }, { name: '赵六', score: 0 }]
  const performanceData = [{ name: '张三', score: 15.0 }, { name: '李四', score: 20.0 }, { name: '王五', score: 18.0 }, { name: '赵六', score: 22.0 }]

  if (inProgressChartRef.value) {
    inProgressChart = echarts.init(inProgressChartRef.value)
    inProgressChart.setOption(buildOption(inProgressData, '#6366f1', '#8b5cf6'))
  }
  if (delayedChartRef.value) {
    delayedChart = echarts.init(delayedChartRef.value)
    delayedChart.setOption(buildOption(delayedData, '#f43f5e', '#fb7185'))
  }
  if (performanceChartRef.value) {
    performanceChart = echarts.init(performanceChartRef.value)
    performanceChart.setOption(buildOption(performanceData, '#10b981', '#34d399'))
  }
}

const loadData = async () => {
  try {
    const res = await getEmployeeDashboard({ year: filters.year, month: filters.month || undefined })
    const data = res.data.data
    if (data) {
      inProgressChart?.setOption(buildOption(data.in_progress, '#6366f1', '#8b5cf6'))
      delayedChart?.setOption(buildOption(data.delayed, '#f43f5e', '#fb7185'))
      performanceChart?.setOption(buildOption(data.performance, '#10b981', '#34d399'))
    }
  } catch (e) {}
}

onMounted(() => { initCharts(); loadData() })
window.addEventListener('resize', () => { inProgressChart?.resize(); delayedChart?.resize(); performanceChart?.resize() })
</script>

<style scoped>
.dashboard-page {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.chart-section {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.chart-card {
  min-height: 400px;
}

.chart-container {
  width: 100%;
  height: 320px;
}

.section-header.compact-header {
  margin-bottom: 14px;
}
</style>
