<template>
  <div class="list-page">
    <div class="page-section">
      <div class="filter-bar">
        <n-input v-model:value="filters.keyword" placeholder="需求编号/标题" style="width: 200px" clearable />
        <n-select v-model:value="filters.status" :options="statusOptions" placeholder="需求状态" style="width: 140px" clearable />
        <n-input v-model:value="filters.project" placeholder="所属项目" style="width: 160px" clearable />
        <n-button type="primary" @click="handleSearch">
          <template #icon>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:14px;height:14px"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          </template>
          查询
        </n-button>
        <n-button type="success" @click="handleCreate">
          <template #icon>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:14px;height:14px"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          </template>
          新建需求
        </n-button>
      </div>

      <n-data-table
        :columns="columns"
        :data="requirementStore.list"
        :loading="requirementStore.loading"
        :pagination="{ pageSize: 10 }"
        :bordered="false"
        :single-line="false"
        striped
      />
    </div>

    <n-modal v-model:show="dialogVisible" :title="isEdit ? '编辑需求' : '新建需求'" preset="card" style="width: 640px">
      <n-form :model="form" label-placement="left" label-width="100px">
        <n-form-item label="需求编号"><n-input v-model:value="form.number" placeholder="请输入需求编号" /></n-form-item>
        <n-form-item label="需求标题"><n-input v-model:value="form.title" placeholder="请输入需求标题" /></n-form-item>
        <n-form-item label="需求描述"><n-input v-model:value="form.description" type="textarea" :rows="3" placeholder="请输入需求描述" /></n-form-item>
        <n-form-item label="优先级">
          <n-select v-model:value="form.priority" :options="priorityOptions" placeholder="请选择优先级" />
        </n-form-item>
        <n-form-item label="所属项目"><n-input v-model:value="form.project" placeholder="请输入所属项目" /></n-form-item>
        <n-form-item label="发布迭代"><n-input v-model:value="form.iteration" placeholder="请输入发布迭代" /></n-form-item>
      </n-form>
      <template #footer>
        <n-space justify="end">
          <n-button @click="dialogVisible = false">取消</n-button>
          <n-button type="primary" @click="handleSubmit">确定</n-button>
        </n-space>
      </template>
    </n-modal>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref, onMounted, h } from 'vue'
import { useRouter } from 'vue-router'
import { NInput, NSelect, NButton, NDataTable, NModal, NForm, NFormItem, NSpace, NTag } from 'naive-ui'
import { useRequirementStore } from '@/stores/requirement'
import { createRequirement, updateRequirement } from '@/api/requirement'
import StatusTag from '@/components/StatusTag.vue'
import type { Requirement } from '@/types'

const router = useRouter()
const requirementStore = useRequirementStore()
const dialogVisible = ref(false)
const isEdit = ref(false)
const editId = ref('')

const filters = reactive({
  keyword: '',
  status: undefined as number | undefined,
  project: '',
})

const statusOptions = [
  { label: '待领取', value: 0 },
  { label: '设计中', value: 1 },
  { label: '开发中', value: 2 },
  { label: '测试中', value: 3 },
  { label: '已上线', value: 4 },
]

const priorityOptions = [
  { label: '高', value: 1 },
  { label: '中', value: 2 },
  { label: '低', value: 3 },
]

const form = reactive({
  number: '',
  title: '',
  description: '',
  priority: 2,
  project: '',
  iteration: '',
})

const columns = [
  { title: '需求编号', key: 'number', width: 140 },
  { title: '需求标题', key: 'title', minWidth: 180, ellipsis: { tooltip: true } },
  { title: '业务负责人', key: 'person', width: 120 },
  {
    title: '需求状态',
    key: 'status',
    width: 120,
    render(row: Requirement) {
      return h(StatusTag, { type: 'requirement', status: row.status })
    },
  },
  {
    title: '优先级',
    key: 'priority',
    width: 100,
    render(row: Requirement) {
      const type = row.priority === 1 ? 'error' : row.priority === 2 ? 'warning' : 'default'
      const label = row.priority === 1 ? '高' : row.priority === 2 ? '中' : '低'
      return h(NTag, { type, size: 'small', round: true }, { default: () => label })
    },
  },
  { title: '所属项目', key: 'project', width: 140, ellipsis: { tooltip: true } },
  { title: '发布迭代', key: 'iteration', width: 140 },
  {
    title: '操作',
    key: 'actions',
    width: 220,
    fixed: 'right' as const,
    render(row: Requirement) {
      return h(NSpace, { size: 'small' }, {
        default: () => [
          h(NButton, { size: 'small', type: 'primary', ghost: true, round: true, onClick: () => handleView(row) }, { default: () => '查看' }),
          h(NButton, { size: 'small', type: 'info', ghost: true, round: true, onClick: () => handleEdit(row) }, { default: () => '编辑' }),
          h(NButton, { size: 'small', type: 'error', ghost: true, round: true, onClick: () => handleDelete(row) }, { default: () => '废弃' }),
        ],
      })
    },
  },
]

const handleSearch = () => {
  requirementStore.fetchList({
    status: filters.status,
    project: filters.project || undefined,
    keyword: filters.keyword || undefined,
  })
}

const handleCreate = () => {
  isEdit.value = false
  editId.value = ''
  form.number = ''
  form.title = ''
  form.description = ''
  form.priority = 2
  form.project = ''
  form.iteration = ''
  dialogVisible.value = true
}

const handleEdit = (row: Requirement) => {
  isEdit.value = true
  editId.value = row.requirement_id
  form.number = row.number
  form.title = row.title
  form.description = row.description || ''
  form.priority = row.priority || 2
  form.project = row.project || ''
  form.iteration = row.iteration || ''
  dialogVisible.value = true
}

const handleSubmit = async () => {
  try {
    if (isEdit.value) {
      await updateRequirement(editId.value, { ...form })
      ;(window as any).$message?.success('更新成功')
    } else {
      await createRequirement({ ...form })
      ;(window as any).$message?.success('创建成功')
    }
    dialogVisible.value = false
    handleSearch()
  } catch (e) {
    // handled by interceptor
  }
}

const handleView = (row: Requirement) => {
  router.push(`/requirements/${row.requirement_id}`)
}

const handleDelete = async (row: Requirement) => {
  try {
    await (window as any).$dialog?.warning({
      title: '确认废弃',
      content: '确认废弃该需求？',
      positiveText: '确定',
      negativeText: '取消',
      onPositiveClick: async () => {
        await updateRequirement(row.requirement_id, { status: 5 })
        ;(window as any).$message?.success('废弃成功')
        handleSearch()
      },
    })
  } catch (e) {
    // ignore
  }
}

onMounted(() => {
  handleSearch()
})
</script>
