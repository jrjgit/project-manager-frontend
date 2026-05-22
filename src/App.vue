<template>
  <n-config-provider :theme-overrides="themeOverrides">
    <n-message-provider>
      <n-dialog-provider>
        <router-view />
      </n-dialog-provider>
    </n-message-provider>
  </n-config-provider>
</template>

<script setup lang="ts">
import { NConfigProvider, NMessageProvider, NDialogProvider } from 'naive-ui'

const themeOverrides = {
  common: {
    primaryColor: '#6366f1',
    primaryColorHover: '#7c7ff5',
    primaryColorPressed: '#4f46e5',
    primaryColorSuppl: '#6366f1',
    successColor: '#10b981',
    successColorHover: '#34d399',
    successColorPressed: '#059669',
    successColorSuppl: '#10b981',
    warningColor: '#f59e0b',
    warningColorHover: '#fbbf24',
    warningColorPressed: '#d97706',
    warningColorSuppl: '#f59e0b',
    errorColor: '#f43f5e',
    errorColorHover: '#fb7185',
    errorColorPressed: '#e11d48',
    errorColorSuppl: '#f43f5e',
    infoColor: '#6366f1',
    infoColorHover: '#7c7ff5',
    infoColorPressed: '#4f46e5',
    infoColorSuppl: '#6366f1',
    borderRadius: '10px',
    borderRadiusSmall: '8px',
  },
  Button: {
    borderRadiusMedium: '10px',
    borderRadiusSmall: '8px',
  },
  Card: {
    borderRadius: '20px',
  },
  Modal: {
    borderRadius: '20px',
  },
}
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, 'PingFang SC', 'Microsoft YaHei', sans-serif;
  background-color: #f1f5f9;
  color: #0f172a;
}
</style>
