<template>
  <div class="list-page">
    <div class="page-section">
      <div class="filter-bar">
        <n-input v-model:value="filters.requirement_id" placeholder="关联需求ID" style="width: 200px" clearable />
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
          新建功能点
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

    <n-modal v-model:show="dialogVisible" title="功能点" preset="card" style="width: 560px">
      <n-form :model="form" label-placement="left" label-width="100px">
        <n-form-item label="关联需求"><n-input v-model:value="form.requirement_id" placeholder="关联需求ID" /></n-form-item>
        <n-form-item label="终端"><n-input v-model:value="form.terminal" placeholder="如：后台、IOS、安卓" /></n-form-item>
        <n-form-item label="描述"><n-input v-model:value="form.description" type="textarea" :rows="3" /></n-form-item>
        <n-form-item label="负责人"><n-input v-model:value="form.owner" placeholder="负责人" /></n-form-item>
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
import { NInput, NSelect, NButton, NDataTable, NModal, NForm, NFormItem, NSpace } from 'naive-ui'
import { getFeatureList, createFeature, updateFeature, deleteFeature, lockFeature } from '@/api/feature'
import StatusTag from '@/components/StatusTag.vue'
import type { TaskPool } from '@/types'

const list = ref<TaskPool[]>([])
const loading = ref(false)
const dialogVisible = ref(false)
const isEdit = ref(false)
const editId = ref('')

const filters = reactive({ requirement_id: '', status: undefined as number | undefined })
const form = reactive({ requirement_id: '', terminal: '', description: '', owner: '' })

const statusOptions = [
  { label: '规划中', value: 1 },
  { label: '已锁定', value: 2 },
  { label: '开发中', value: 3 },
  { label: '开发完毕', value: 4 },
]

const columns = [
  { title: '功能点ID', key: 'task_id', width: 160, ellipsis: { tooltip: true } },
  { title: '关联需求', key: 'requirement_id', width: 160, ellipsis: { tooltip: true } },
  { title: '终端', key: 'terminal', width: 120 },
  { title: '描述', key: 'description', minWidth: 180, ellipsis: { tooltip: true } },
  {
    title: '状态',
    key: 'status',
    width: 120,
    render(row: TaskPool) {
      return h(StatusTag, { type: 'feature', status: row.status })
    },
  },
  { title: '负责人', key: 'owner', width: 120 },
  {
    title: '操作',
    key: 'actions',
    width: 220,
    fixed: 'right' as const,
    render(row: TaskPool) {
      const buttons: any[] = []
      if (row.status === 1) {
        buttons.push(h(NButton, { size: 'small', type: 'primary', ghost: true, round: true, onClick: () => handleLock(row) }, { default: () => '锁定' }))
      }
      buttons.push(
        h(NButton, { size: 'small', type: 'info', ghost: true, round: true, onClick: () => handleEdit(row) }, { default: () => '编辑' }),
        h(NButton, { size: 'small', type: 'error', ghost: true, round: true, onClick: () => handleDelete(row) }, { default: () => '废弃' }),
      )
      return h(NSpace, { size: 'small' }, { default: () => buttons })
    },
  },
]

const handleSearch = async () => {
  loading.value = true
  try {
    const res = await getFeatureList({ requirement_id: filters.requirement_id || undefined, status: filters.status })
    list.value = res.data.data || []
  } finally { loading.value = false }
}

const handleCreate = () => {
  isEdit.value = false; editId.value = ''
  form.requirement_id = ''; form.terminal = ''; form.description = ''; form.owner = ''
  dialogVisible.value = true
}

const handleEdit = (row: TaskPool) => {
  isEdit.value = true; editId.value = row.task_id
  form.requirement_id = row.requirement_id; form.terminal = row.terminal || ''; form.description = row.description || ''; form.owner = row.owner || ''
  dialogVisible.value = true
}

const handleSubmit = async () => {
  try {
    if (isEdit.value) { await updateFeature(editId.value, { ...form }); (window as any).$message?.success('更新成功') }
    else { await createFeature({ ...form }); (window as any).$message?.success('创建成功') }
    dialogVisible.value = false; handleSearch()
  } catch (e) {}
}

const handleLock = async (row: TaskPool) => {
  try { await lockFeature(row.task_id); (window as any).$message?.success('锁定成功'); handleSearch() } catch (e) {}
}

const handleDelete = async (row: TaskPool) => {
  try {
    await (window as any).$dialog?.warning({
      title: '确认废弃',
      content: '确认废弃该功能点？',
      positiveText: '确定',
      negativeText: '取消',
      onPositiveClick: async () => {
        await deleteFeature(row.task_id); (window as any).$message?.success('废弃成功'); handleSearch()
      },
    })
  } catch (e) {}
}

onMounted(handleSearch)
</script>
