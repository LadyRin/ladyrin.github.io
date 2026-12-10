<script setup lang="ts">
import { useSettingsStore } from '@/core/stores/settings'
import { useWindowStore } from '@/core/stores/windows'
import { useAppStore } from '@/core/stores/apps'
import { FSExplorer } from '@/core/filesystem'

defineProps({
  mobile: Boolean
})

const settings = useSettingsStore()
const changeLocale = () => {
  const newLocale = settings.locale === 'fr' ? 'en' : 'fr'
  settings.locale = newLocale
}

const windows = useWindowStore()
const apps = useAppStore()
const fs = new FSExplorer()

const openPage = (path: string) => {
  const file = fs.getFile(path)
  const firefox = apps.get('Firefox')
  if (file && firefox) windows.launchApp(firefox, file)
}
</script>
<template>
  <div class="welcome-app" :class="{ mobile }">
    <h1>{{ $t('welcome.title') }}</h1>
    <p class="tagline">{{ $t('welcome.tagline') }}</p>
    <div class="actions">
      <a class="action" href="content/CV.pdf" download="CV_Alexandre_LETELLIER.pdf">
        <span class="material-symbols-outlined">download</span>
        {{ $t('welcome.downloadCv') }}
      </a>
      <template v-if="!mobile">
        <button class="action" @click="openPage('/home/shark/Documents/Projects.html')">
          <span class="material-symbols-outlined">folder_open</span>
          {{ $t('welcome.seeProjects') }}
        </button>
        <button class="action" @click="openPage('/home/shark/Documents/Contact.html')">
          <span class="material-symbols-outlined">mail</span>
          {{ $t('welcome.contactMe') }}
        </button>
      </template>
    </div>
    <p>
      {{ $t('welcome.paragraph1') }}
    </p>
    <p>
      {{ $t('welcome.paragraph2') }}
    </p>
    <template v-if="mobile">
      <p>
        {{ $t('welcome.mobile1') }}
      </p>
      <p>
        {{ $t('welcome.mobile2') }}
      </p>
    </template>
    <template v-else>
      <p>{{ $t('welcome.happyBrowsing') }}</p>
      <div class="dont-show-again">
        <input type="checkbox" id="dont-show-again" v-model="settings.dontShowWelcomeAtStartup" />
        <label for="dont-show-again"
          ><p>
            {{ $t('welcome.dontShowAgain') }}
          </p></label
        >
      </div>
    </template>
    <div class="lang-select" @click="changeLocale">
      <span class="flag" :class="{ selected: settings.locale === 'fr' }">🇫🇷</span>
      <span>/</span>
      <span class="flag" :class="{ selected: settings.locale === 'en' }">🇬🇧</span>
    </div>
  </div>
</template>

<style scoped lang="scss">
.lang-select {
  position: absolute;
  top: 10px;
  right: 10px;
  display: flex;
  gap: 10px;
  cursor: pointer;
  user-select: none;

  font-size: 24px;

  .flag {
    filter: grayscale(1);
    transition: 0.2s;

    &.selected {
      filter: grayscale(0);
      transform: scale(1.2);
    }
  }
}

.welcome-app {
  position: relative;
  background: linear-gradient(60deg, rgba(249, 201, 98, 0.8), rgba(243, 75, 243, 0.8));
  height: 100%;
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;

  &.mobile {
    justify-content: flex-start;
    padding-top: 40px;

    h1 {
      font-size: 36px;
      text-align: center;
    }

    p {
      font-size: 18px;
      text-align: center;
    }
  }
}

h1 {
  font-size: 64px;
  text-shadow: 0 0 1px rgba(255, 255, 255, 0.5);
  background: -webkit-linear-gradient(60deg, rgba(249, 201, 98), rgba(243, 75, 243));
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

p {
  text-shadow: 0 0 1px rgba(0, 0, 0, 0.7);
  background: -webkit-linear-gradient(60deg, rgba(249, 201, 98), rgba(243, 75, 243));
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  font-size: 20px;
  text-align: center;
  margin: 12px 20px;
}

.tagline {
  font-size: 22px;
  font-weight: 600;
  margin: 4px 20px 12px;
  -webkit-text-fill-color: #2b1036;
  background: none;
  text-shadow: none;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
  margin: 4px 20px 8px;
}

.action {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 18px;
  border: none;
  border-radius: 999px;
  background-color: rgba(30, 10, 40, 0.75);
  color: #fff;
  font: inherit;
  font-size: 17px;
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
  transition:
    background-color 0.2s,
    transform 0.2s;

  &:hover {
    background-color: rgba(30, 10, 40, 0.95);
    transform: translateY(-1px);
  }

  .material-symbols-outlined {
    font-size: 20px;
  }
}

.dont-show-again {
  display: flex;
  align-items: center;

  input {
    transform: scale(1.5);
  }

  label p {
    font-size: 18px;
    text-shadow: 0 0 1px rgba(0, 0, 0, 0.7);
    background: -webkit-linear-gradient(60deg, rgba(249, 201, 98), rgba(243, 75, 243));
    -webkit-background-clip: text;
    background-clip: text;
  }
}
</style>
