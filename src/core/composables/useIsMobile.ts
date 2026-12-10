import { onBeforeUnmount, onMounted, ref } from 'vue'

const MOBILE_QUERY = '(max-width: 768px)'
const FORCE_DESKTOP_KEY = 'forceDesktop'

// Shared across components: the "Version bureau" link flips it for the whole app
const forceDesktop = ref(sessionStorage.getItem(FORCE_DESKTOP_KEY) === 'true')

export function useIsMobile() {
  const media = window.matchMedia(MOBILE_QUERY)
  const isMobile = ref(media.matches)
  const onChange = (event: MediaQueryListEvent) => {
    isMobile.value = event.matches
  }

  onMounted(() => media.addEventListener('change', onChange))
  onBeforeUnmount(() => media.removeEventListener('change', onChange))

  const useDesktopVersion = () => {
    forceDesktop.value = true
    sessionStorage.setItem(FORCE_DESKTOP_KEY, 'true')
  }

  return { isMobile, forceDesktop, useDesktopVersion }
}
