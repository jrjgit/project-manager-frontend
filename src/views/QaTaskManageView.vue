<template>
  <div class="list-page">
    <div class="page-section">
      <div class="filter-bar">
        <n-input v-model:value="filters.requirement_id" placeholder="关联需求ID" style="width: 200px" clearable />
        <n-input v-model:value="filters.point_id" placeholder="关联功能点ID" style="width: 200px" clearable />
        <n-select v-model:value="filters.status" :options="statusOptions" placeholder="状态" style="width: 140px" clearable />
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
          新建测试任务
        </n-button>
      </div>

      <n-data-table
        :columns="columns"
        :data="list"
        :loading="loading"
        :pagination="{ pageSize: 10 }"
        :bordered="false"
        :single-line="false"
        striped
      />
    </div>

    <n-modal v-model:show="dialogVisible" title="测试任务" preset="card" style="width: 560px">
      <n-form :model="form" label-placement="left" label-width="100px">
        <n-form-item label="关联需求"><n-input v-model:value="form.requirement_id" placeholder="关联需求ID" /></n-form-item>
        <n-form-item label="关联功能点"><n-input v-model:value="form.point_id" placeholder="关联功能点ID" /></n-form-item>
        <n-form-item label="任务标题"><n-input v-model:value="form.title" placeholder="任务标题" /></n-form-item>
        <n-form-item label="描述"><n-input v-model:value="form.description" type="textarea" :rows="3" /></n-form-item>
        <n-form-item label="负责人"><n-input v-model:value="form.owner" placeholder="负责人" /></n-form-item>
        <n-form-item label="关联开发"><n-input v-model:value="form.developer" placeholder="关联开发人员" /></n-form-item>
      </n-form>
      <template #footer>
        <n-space justify="end">
          <n-button @click="dialogVisible = false">取消</n-button>
          <n-button type="primary" @click="handleSubmit">确定</n-button>
        </n-space>
      </template>
    </n-modal>

    <n-modal v-model:show="transferVisible" title="转移任务" preset="card" style="width: 400px">
      <n-form label-placement="left" label-width="100px">
        <n-form-item label="新负责人"><n-input v-model:value="transferOwner" placeholder="请输入新负责人" /></n-form-item>
      </n-form>
      <template #footer>
        <n-space justify="end">
          <n-button @click="transferVisible = false">取消</n-button>
          <n-button type="primary" @click="handleTransferSubmit">确定</n-button>
        </n-space>
      </template>
    </n-modal>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref, onMounted, h } from 'vue'
import { NInput, NSelect, NButton, NDataTable, NModal, NForm, NFormItem, NSpace } from 'naive-ui'
import { getQaTaskList, createQaTask, updateQaTask, deleteQaTask, transferQaTask } from '@/api/qaTask'
import StatusTag from '@/components/StatusTag.vue'
import type { QaTask } from '@/types'

const list = ref<QaTask[]>([])
const loading = ref(false)
const dialogVisible = ref(false)
const transferVisible = ref(false)
const isEdit = ref(false)
const editId = ref('')
const transferId = ref('')
const transferOwner = ref('')

const filters = reactive({ requirement_id: '', point_id: '', status: undefined as number | undefined })
const form = reactive({ requirement_id: '', point_id: '', title: '', description: '', owner: '', developer: '' })

const statusOptions = [
  { label: '待开始', value: 1 },
  { label: '进行中', value: 2 },
  { label: '已完成', value: 3 },
  { label: '已废弃', value: 4 },
]

const columns = [
  { title: '任务ID', key: 'task_id', width: 160, ellipsis: { tooltip: true } },
  { title: '任务标题', key: 'title', minWidth: 160, ellipsis: { tooltip: true } },
  { title: '关联需求', key: 'requirement_id', width: 160, ellipsis: { tooltip: true } },
  { title: '关联功能点', key: 'point_id', width: 160, ellipsis: { tooltip: true } },
  {
    title: '状态',
    key: 'status',
    width: 120,
    render(row: QaTask) {
      return h(StatusTag, { type: 'qaTask', status: row.status })
    },
  },
  { title: '负责人', key: 'owner', width: 120 },
  { title: '关联开发', key: 'developer', width: 120 },
  {
    title: '操作',
    key: 'actions',
    width: 240,
    fixed: 'right' as const,
    render(row: QaTask) {
      return h(NSpace, { size: 'small' }, {
        default: () => [
          h(NButton, { size: 'small', type: 'info', ghost: true, round: true, onClick: () => handleEdit(row) }, { default: () => '编辑' }),
          h(NButton, { size: 'small', type: 'warning', ghost: true, round: true, onClick: () => handleTransfer(row) }, { default: () => '转移' }),
          h(NButton, { size: 'small', type: 'error', ghost: true, round: true, onClick: () => handleDelete(row) }, { default: () => '废弃' }),
        ],
      })
    },
  },
]

const handleSearch = async () => {
  loading.value = true
  try {
    const res = await getQaTaskList({ requirement_id: filters.requirement_id || undefined, point_id: filters.point_id || undefined, status: filters.status })
    list.value = res.data.data || []
  } finally { loading.value = false }
}

const handleCreate = () => { isEdit.value = false; editId.value = ''; resetForm(); dialogVisible.value = true }
const handleEdit = (row: QaTask) => {
  isEdit.value = true; editId.value = row.task_id; form.requirement_id = row.requirement_id; form.point_id = row.point_id || ''
  form.title = row.title; form.description = row.description || ''; form.owner = row.owner || ''; form.developer = row.developer || ''
  dialogVisible.value = true
}
const resetForm = () => { form.requirement_id = ''; form.point_id = ''; form.title = ''; form.description = ''; form.owner = ''; form.developer = '' }

const handleSubmit = async () => {
  try { if (isEdit.value) { await updateQaTask(editId.value, { ...form }); (window as any).$message?.success('更新成功') } else { await createQaTask({ ...form }); (window as any).$message?.success('创建成功') } dialogVisible.value = false; handleSearch() } catch (e) {}
}

const handleTransfer = (row: QaTask) => { transferId.value = row.task_id; transferOwner.value = ''; transferVisible.value = true }
const handleTransferSubmit = async () => {
  try { await transferQaTask(transferId.value, transferOwner.value); (window as any).$message?.success('转移成功'); transferVisible.value = false; handleSearch() } catch (e) {}
}

const handleDelete = async (row: QaTask) => {
  try {
    await (window as any).$dialog?.warning({
      title: '确认废弃',
      content: '确认废弃该任务？',
      positiveText: '确定',
      negativeText: '取消',
      onPositiveClick: async () => {
        await deleteQaTask(row.task_id); (window as any).$message?.success('废弃成功'); handleSearch()
      },
    })
  } catch (e) {}
}

onMounted(handleSearch)
</script>
