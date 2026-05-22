<template>
  <div class="list-page">
    <div class="page-section">
      <div class="filter-bar">
        <n-input v-model:value="filters.requirement_id" placeholder="关联需求ID" style="width: 200px" clearable />
        <n-input v-model:value="filters.task_id" placeholder="关联任务ID" style="width: 200px" clearable />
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
          新建 Bug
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

    <n-modal v-model:show="dialogVisible" title="Bug" preset="card" style="width: 560px">
      <n-form :model="form" label-placement="left" label-width="100px">
        <n-form-item label="关联需求"><n-input v-model:value="form.requirement_id" placeholder="关联需求ID" /></n-form-item>
        <n-form-item label="关联任务"><n-input v-model:value="form.task_id" placeholder="关联任务ID" /></n-form-item>
        <n-form-item label="Bug标题"><n-input v-model:value="form.title" placeholder="Bug标题" /></n-form-item>
        <n-form-item label="描述"><n-input v-model:value="form.description" type="textarea" :rows="3" /></n-form-item>
        <n-form-item label="预期结果"><n-input v-model:value="form.expected_res" type="textarea" :rows="2" /></n-form-item>
        <n-form-item label="测试负责人"><n-input v-model:value="form.owner" placeholder="测试负责人" /></n-form-item>
        <n-form-item label="关联开发"><n-input v-model:value="form.developer" placeholder="关联开发人员" /></n-form-item>
      </n-form>
      <template #footer>
        <n-space justify="end">
          <n-button @click="dialogVisible = false">取消</n-button>
          <n-button type="primary" @click="handleSubmit">确定</n-button>
        </n-space>
      </template>
    </n-modal>

    <n-modal v-model:show="transferVisible" title="转移Bug" preset="card" style="width: 400px">
      <n-form label-placement="left" label-width="100px">
        <n-form-item label="新测试负责人"><n-input v-model:value="transferOwner" placeholder="请输入新测试负责人" /></n-form-item>
        <n-form-item label="新关联开发"><n-input v-model:value="transferDeveloper" placeholder="请输入新关联开发人员" /></n-form-item>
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
import { getBugList, createBug, updateBug, deleteBug, transferBug } from '@/api/bug'
import StatusTag from '@/components/StatusTag.vue'
import type { BugItem } from '@/types'

const list = ref<BugItem[]>([])
const loading = ref(false)
const dialogVisible = ref(false)
const transferVisible = ref(false)
const isEdit = ref(false)
const editId = ref('')
const transferId = ref('')
const transferOwner = ref('')
const transferDeveloper = ref('')

const filters = reactive({ requirement_id: '', task_id: '', status: undefined as number | undefined })
const form = reactive({ requirement_id: '', task_id: '', title: '', description: '', expected_res: '', owner: '', developer: '' })

const statusOptions = [
  { label: '未修复', value: 0 },
  { label: '已修复', value: 1 },
  { label: '非Bug', value: 2 },
  { label: '已关闭', value: 3 },
]

const columns = [
  { title: 'Bug ID', key: 'bug_id', width: 160, ellipsis: { tooltip: true } },
  { title: 'Bug标题', key: 'title', minWidth: 160, ellipsis: { tooltip: true } },
  { title: '关联需求', key: 'requirement_id', width: 160, ellipsis: { tooltip: true } },
  { title: '关联任务', key: 'task_id', width: 160, ellipsis: { tooltip: true } },
  {
    title: '状态',
    key: 'status',
    width: 120,
    render(row: BugItem) {
      return h(StatusTag, { type: 'bug', status: row.status })
    },
  },
  { title: '测试负责人', key: 'owner', width: 120 },
  { title: '关联开发', key: 'developer', width: 120 },
  {
    title: '操作',
    key: 'actions',
    width: 240,
    fixed: 'right' as const,
    render(row: BugItem) {
      return h(NSpace, { size: 'small' }, {
        default: () => [
          h(NButton, { size: 'small', type: 'info', ghost: true, round: true, onClick: () => handleEdit(row) }, { default: () => '编辑' }),
          h(NButton, { size: 'small', type: 'warning', ghost: true, round: true, onClick: () => handleTransfer(row) }, { default: () => '转移' }),
          h(NButton, { size: 'small', type: 'error', ghost: true, round: true, onClick: () => handleDelete(row) }, { default: () => '关闭' }),
        ],
      })
    },
  },
]

const handleSearch = async () => {
  loading.value = true
  try {
    const res = await getBugList({ requirement_id: filters.requirement_id || undefined, task_id: filters.task_id || undefined, status: filters.status })
    list.value = res.data.data || []
  } finally { loading.value = false }
}

const handleCreate = () => { isEdit.value = false; editId.value = ''; resetForm(); dialogVisible.value = true }
const handleEdit = (row: BugItem) => {
  isEdit.value = true; editId.value = row.bug_id; form.requirement_id = row.requirement_id; form.task_id = row.task_id || ''
  form.title = row.title; form.description = row.description || ''; form.expected_res = row.expected_res || ''
  form.owner = row.owner || ''; form.developer = row.developer || ''
  dialogVisible.value = true
}
const resetForm = () => { form.requirement_id = ''; form.task_id = ''; form.title = ''; form.description = ''; form.expected_res = ''; form.owner = ''; form.developer = '' }

const handleSubmit = async () => {
  try { if (isEdit.value) { await updateBug(editId.value, { ...form }); (window as any).$message?.success('更新成功') } else { await createBug({ ...form }); (window as any).$message?.success('创建成功') } dialogVisible.value = false; handleSearch() } catch (e) {}
}

const handleTransfer = (row: BugItem) => { transferId.value = row.bug_id; transferOwner.value = ''; transferDeveloper.value = ''; transferVisible.value = true }
const handleTransferSubmit = async () => {
  try { await transferBug(transferId.value, transferOwner.value || undefined, transferDeveloper.value || undefined); (window as any).$message?.success('转移成功'); transferVisible.value = false; handleSearch() } catch (e) {}
}

const handleDelete = async (row: BugItem) => {
  try {
    await (window as any).$dialog?.warning({
      title: '确认关闭',
      content: '确认关闭该Bug？',
      positiveText: '确定',
      negativeText: '取消',
      onPositiveClick: async () => {
        await deleteBug(row.bug_id); (window as any).$message?.success('关闭成功'); handleSearch()
      },
    })
  } catch (e) {}
}

onMounted(handleSearch)
</script>
