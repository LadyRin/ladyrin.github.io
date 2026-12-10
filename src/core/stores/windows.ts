import { WindowState, type App, type Window } from '@/types'
import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { FSNode } from '@/core/filesystem'

let lastId = 0
export const useWindowStore = defineStore('windows', () => {
  const windows = ref<Window[]>([])

  // Pages (Firefox) open large and centered so recruiters can read them comfortably
  function defaultSize(app: App) {
    if (app.name === 'Firefox') {
      return {
        width: Math.min(1100, window.innerWidth * 0.9),
        height: Math.min(800, window.innerHeight * 0.85)
      }
    }
    return {
      width: Math.min(960, window.innerWidth * 0.95),
      height: Math.min(640, window.innerHeight * 0.9)
    }
  }

  function launchApp(app: App, node?: FSNode) {
    const id = lastId++
    const { width, height } = defaultSize(app)
    const { x, y } =
      app.name === 'Firefox' ? calculateCenteredPosition(width, height) : calculateNextPosition()
    const newWindow: Window = {
      id,
      app,
      title: app.name,
      x,
      y,
      zIndex: 0,
      width,
      height,
      state: WindowState.NORMAL,
      args: node
    }
    windows.value.push(newWindow)
    placeOnTop(newWindow)
  }

  function launchAppAt(app: App, x: number, y: number) {
    const id = lastId++
    const { width, height } = defaultSize(app)
    const newWindow: Window = {
      id,
      app,
      title: app.name,
      x,
      y,
      zIndex: 0,
      width,
      height,
      state: WindowState.NORMAL,
      args: null
    }
    windows.value.push(newWindow)
    placeOnTop(newWindow)
  }

  function calculateNextPosition() {
    const length = windows.value.length
    const x = 100 + length * 20
    const y = 100 + length * 20
    return { x, y }
  }

  function calculateCenteredPosition(width: number, height: number) {
    // Small cascade so several pages opened in a row don't stack exactly
    const offset = (windows.value.length % 5) * 20
    const x = Math.max(0, (window.innerWidth - width) / 2 + offset)
    const y = Math.max(0, (window.innerHeight - 70 - height) / 2 + offset)
    return { x, y }
  }

  function placeOnTop(window: Window) {
    const maxZIndex = Math.max(...windows.value.map((w) => w.zIndex))
    window.zIndex = maxZIndex + 1
  }

  function killApp(window: Window) {
    const index = windows.value.indexOf(window)
    windows.value.splice(index, 1)
  }

  function killWithId(id: number) {
    const window = windows.value.find((w) => w.id === id)
    if (window) {
      killApp(window)
    }
  }

  function maximize(window: Window) {
    if (window.state === WindowState.MAXIMIZED) {
      window.state = WindowState.NORMAL
    } else {
      window.state = WindowState.MAXIMIZED
    }
  }

  function minimize(window: Window) {
    if (window.state === WindowState.MINIMIZED) {
      window.state = WindowState.NORMAL
    } else {
      window.state = WindowState.MINIMIZED
    }
  }

  return {
    windows,
    launchApp,
    launchAppAt,
    defaultSize,
    killApp,
    killWithId,
    placeOnTop,
    maximize,
    minimize
  }
})
