import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { Requirement } from '@/types'
import { getRequirementList, getRequirementDetail } from '@/api/requirement'

export const useRequirementStore = defineStore('requirement', () => {
  const list = ref<Requirement[]>([])
  const current = ref<Requirement | null>(null)
  const loading = ref(false)

  const fetchList = async (params?: { status?: number; project?: string; person?: string; keyword?: string }) => {
    loading.value = true
    try {
      const res = await getRequirementList(params)
      list.value = res.data.data || []
    } finally {
      loading.value = false
    }
  }

  const fetchDetail = async (id: string) => {
    loading.value = true
    try {
      const res = await getRequirementDetail(id)
      current.value = res.data.data
    } finally {
      loading.value = false
    }
  }

  return { list, current, loading, fetchList, fetchDetail }
})
