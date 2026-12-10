<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import AboutSkills from '@/components/pages/about/AboutSkills.vue'
import AboutTimeline from '@/components/pages/about/AboutTimeline.vue'
import { projectSections, projectUrl, projectLogo, type ProjectEntry } from '@/core/projects'
import { useIsMobile } from '@/core/composables/useIsMobile'

const { locale } = useI18n()
const { useDesktopVersion } = useIsMobile()

// Project overlay: shows the existing HTML page of a project in full screen
const openProject = ref<ProjectEntry | null>(null)
const overlayUrl = computed(() =>
  openProject.value ? projectUrl(openProject.value, locale.value) : null
)

const showProject = (project: ProjectEntry) => {
  openProject.value = project
  // So the phone's back button closes the overlay instead of leaving the site
  history.pushState({ projectOverlay: true }, '')
}

const closeProject = () => {
  if (history.state?.projectOverlay) {
    history.back() // triggers onPopState
  } else {
    openProject.value = null
  }
}

const onPopState = () => {
  openProject.value = null
}

// The project pages have a nav bar made for SharkOS windows; its links don't work here
const onIframeLoad = (event: Event) => {
  const doc = (event.target as HTMLIFrameElement).contentDocument
  if (!doc) return
  const style = doc.createElement('style')
  style.textContent = 'header { display: none !important; }'
  doc.head.appendChild(style)
}

onMounted(() => window.addEventListener('popstate', onPopState))
onBeforeUnmount(() => window.removeEventListener('popstate', onPopState))
</script>

<template>
  <div class="mobile-view" :class="{ locked: openProject }">
    <header class="hero">
      <h1>Alexandre Letellier</h1>
      <p class="role">{{ $t('mobile.role') }}</p>
      <p class="status">{{ $t('mobile.status') }}</p>
      <div class="actions">
        <a class="action" href="content/CV.pdf" download="CV_Alexandre_LETELLIER.pdf">
          <span class="material-symbols-outlined">download</span>
          {{ $t('welcome.downloadCv') }}
        </a>
        <a class="action" href="#contact">
          <span class="material-symbols-outlined">mail</span>
          {{ $t('welcome.contactMe') }}
        </a>
      </div>
    </header>

    <nav class="section-nav">
      <a href="#about">{{ $t('mobile.nav.about') }}</a>
      <a href="#projects">{{ $t('mobile.nav.projects') }}</a>
      <a href="#contact">{{ $t('mobile.nav.contact') }}</a>
    </nav>

    <main class="content">
      <section id="about">
        <h2>{{ $t('about.title') }}</h2>
        <p class="intro-text" v-html="$t('about.intro')" />

        <h3>{{ $t('about.skillsTitle') }}</h3>
        <AboutSkills />

        <h3>{{ $t('about.timelineTitle') }}</h3>
        <AboutTimeline />
      </section>

      <section id="projects">
        <h2>{{ $t('mobile.nav.projects') }}</h2>
        <div v-for="section in projectSections" :key="section.titleKey" class="project-section">
          <h3>{{ $t(section.titleKey) }}</h3>
          <template v-for="(group, index) in section.groups" :key="index">
            <h4 v-if="group.titleKey">{{ $t(group.titleKey) }}</h4>
            <div class="cards">
              <button
                v-for="project in group.projects"
                :key="project.file"
                class="card"
                @click="showProject(project)">
                <img :src="projectLogo(project)" alt="" loading="lazy" />
                <span>{{ project.title }}</span>
              </button>
            </div>
          </template>
        </div>
      </section>

      <section id="contact">
        <h2>{{ $t('mobile.nav.contact') }}</h2>
        <ul class="contact-list">
          <li>
            <span class="material-symbols-outlined">mail</span>
            <a href="mailto:alexandre.letellier09@gmail.com">alexandre.letellier09@gmail.com</a>
          </li>
          <li>
            <span class="material-symbols-outlined">call</span>
            <a href="tel:+33643323839">06 43 32 38 39</a>
          </li>
          <li>
            <span class="material-symbols-outlined">description</span>
            <a href="content/CV.pdf" download="CV_Alexandre_LETELLIER.pdf">
              {{ $t('welcome.downloadCv') }}
            </a>
          </li>
          <li>
            <span class="material-symbols-outlined">code</span>
            <a href="https://github.com/LadyRin" target="_blank" rel="noopener">github.com/LadyRin</a>
          </li>
        </ul>
      </section>
    </main>

    <footer class="footer">
      <p>{{ $t('mobile.desktopNote') }}</p>
      <button class="desktop-link" @click="useDesktopVersion">
        {{ $t('mobile.desktopLink') }}
      </button>
    </footer>

    <div v-if="openProject" class="overlay">
      <div class="overlay-bar">
        <button class="back" @click="closeProject">
          <span class="material-symbols-outlined">arrow_back</span>
          {{ $t('mobile.back') }}
        </button>
        <span class="overlay-title">{{ openProject.title }}</span>
      </div>
      <iframe
        v-if="overlayUrl"
        :src="overlayUrl"
        :title="openProject.title"
        @load="onIframeLoad"></iframe>
    </div>
  </div>
</template>

<style scoped lang="scss">
@import '@/assets/pages.css';

// pages.css sets a font on every element; give the icon font back to the icons
.material-symbols-outlined {
  font-family: 'Material Symbols Outlined';
  font-weight: normal;
  font-style: normal;
  font-size: 20px;
  line-height: 1;
  letter-spacing: normal;
  text-transform: none;
  white-space: nowrap;
  direction: ltr;
  -webkit-font-smoothing: antialiased;
}

// html has overflow: hidden for the desktop, so this view is its own scroll container
.mobile-view {
  position: fixed;
  inset: 0;
  overflow-y: auto;
  overflow-x: hidden;
  background-color: var(--color1);
  font-size: 17px;
  line-height: 1.6;
  scroll-behavior: smooth;
  -webkit-overflow-scrolling: touch;

  &.locked {
    overflow: hidden;
  }
}

.hero {
  padding: 40px 20px 28px;
  background: linear-gradient(60deg, rgb(249, 201, 98), rgb(243, 75, 243));
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;

  * {
    color: #2b1036;
    text-align: left;
  }

  h1 {
    font-size: 2rem;
    line-height: 1.2;
  }

  .role {
    font-size: 1.2rem;
    font-weight: 600;
  }

  .actions {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-top: 16px;
  }

  .action {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 10px 16px;
    border-radius: 999px;
    background-color: rgba(30, 10, 40, 0.85);
    color: #fff;
    font-weight: 600;
    text-decoration: none;

    * {
      color: #fff;
    }
  }
}

.section-nav {
  position: sticky;
  top: 0;
  z-index: 10;
  height: 48px;
  margin: 0;
  display: flex;
  justify-content: space-around;
  align-items: center;
  background-color: var(--color2);
  border-bottom: 1px solid var(--color3);
  filter: none;

  a {
    color: var(--color5);
    font-weight: 600;
    padding: 10px;
  }
}

.content {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 40px;
  padding: 28px 20px;

  section {
    display: flex;
    flex-direction: column;
    gap: 14px;
    scroll-margin-top: 60px;
  }

  h2 {
    font-size: 1.6rem;
  }

  h3 {
    margin-top: 10px;
    font-size: 1.2rem;
    color: var(--color4);
  }

  h4 {
    font-size: 1rem;
    color: var(--color4);
  }

  .intro-text {
    text-align: left;
  }

  :deep(li),
  :deep(span) {
    text-align: left;
  }
}

.cards {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

.card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  padding: 0;
  border: 1px solid var(--color4);
  border-radius: 10px;
  background-color: var(--color2);
  cursor: pointer;
  font: inherit;

  img {
    width: 100%;
    aspect-ratio: 400 / 566;
    object-fit: cover;
  }

  span {
    padding: 8px;
    font-weight: 600;
    text-align: center;
  }
}

.project-section {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.contact-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 12px;

  li {
    display: flex;
    align-items: center;
    gap: 10px;
    overflow-wrap: anywhere;
  }

  .material-symbols-outlined {
    color: var(--color4);
  }
}

.footer {
  padding: 24px 20px 40px;
  border-top: 1px solid var(--color3);
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 10px;

  p {
    color: var(--color4);
    text-align: left;
  }
}

.desktop-link {
  background: none;
  border: 1px solid var(--color4);
  border-radius: 999px;
  padding: 8px 16px;
  font: inherit;
  cursor: pointer;
}

.overlay {
  position: fixed;
  inset: 0;
  z-index: 100;
  display: flex;
  flex-direction: column;
  background-color: var(--color1);

  iframe {
    flex: 1;
    width: 100%;
    border: none;
  }
}

.overlay-bar {
  height: 48px;
  min-height: 48px;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 0 8px;
  background-color: var(--color2);
  border-bottom: 1px solid var(--color3);

  .back {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    background: none;
    border: none;
    padding: 8px;
    font: inherit;
    font-weight: 600;
    cursor: pointer;
  }

  .overlay-title {
    font-weight: 600;
    color: var(--color4);
  }
}
</style>
