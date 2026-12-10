<script setup lang="ts">
import { useWindowStore } from '@/core/stores/windows'
import Window from '@/components/apps/WindowComponent.vue'
import { onMounted } from 'vue'
import { useAppStore } from '@/core/stores/apps'
import { useSettingsStore } from '@/core/stores/settings'

const store = useWindowStore()
const apps = useAppStore()
const settings = useSettingsStore()

onMounted(() => {
  if (settings.dontShowWelcomeAtStartup) return
  const welcomeApp = apps.get('Welcome')
  const viewportWidth = window.innerWidth
  const viewportHeight = window.innerHeight
  if (!welcomeApp) return
  const { width: windowWidth, height: windowHeight } = store.defaultSize(welcomeApp)

  const x = (viewportWidth - windowWidth) / 2
  const y = (viewportHeight - windowHeight) / 2
  store.launchAppAt(welcomeApp, x, y)
})
</script>

<template>
  <div class="window-manager">
    <Window
      v-for="(window, index) in store.windows"
      :key="window.id"
      v-model="store.windows[index]" />
  </div>
</template>

<style scoped lang="scss">
div {
  background-color: darkslateblue;
  height: auto;
}
</style>
@/core/stores/windows
