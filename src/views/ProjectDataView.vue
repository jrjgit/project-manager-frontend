<template>
  <div class="list-page">
    <div class="page-section">
      <n-descriptions title="基础字典配置" :columns="2" bordered>
        <n-descriptions-item label="项目名称">项目管理系统</n-descriptions-item>
        <n-descriptions-item label="项目版本">v1.0.0</n-descriptions-item>
        <n-descriptions-item label="需求状态">待领取 / 设计中 / 开发中 / 测试中 / 已上线 / 废弃</n-descriptions-item>
        <n-descriptions-item label="功能点状态">规划中 / 已锁定 / 开发中 / 开发完毕</n-descriptions-item>
        <n-descriptions-item label="任务状态">待开始 / 进行中 / 已完成 / 已废弃</n-descriptions-item>
        <n-descriptions-item label="Bug状态">未修复 / 已修复 / 非Bug / 已关闭</n-descriptions-item>
      </n-descriptions>
    </div>
  </div>
</template>

<script setup lang="ts">
import { NDescriptions, NDescriptionsItem } from 'naive-ui'
</script>
