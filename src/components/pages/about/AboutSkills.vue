<!-- Skill groups, shared by the desktop About page and the mobile view -->
<template>
  <div class="skills">
    <div>
      <h3>{{ $t('about.languages') }}</h3>
      <ul>
        <li>Java</li>
        <li>C#</li>
        <li>C et C++</li>
        <li>Python</li>
        <li>JavaScript</li>
        <li>TypeScript</li>
        <li>HTML / CSS</li>
        <li>PHP</li>
        <li>SQL (PostgreSQL & Oracle)</li>
      </ul>
    </div>

    <div>
      <h3>{{ $t('about.frameworks') }}</h3>
      <ul>
        <li>Django</li>
        <li>Vue.js</li>
        <li>Symfony</li>
        <li>API Platform</li>
        <li>Qt</li>
        <li>OpenGL</li>
        <li>Celery</li>
        <li>Cypress</li>
      </ul>
    </div>

    <div>
      <h3>{{ $t('about.gameEngines') }}</h3>
      <ul>
        <li>Unity (C#)</li>
        <li>Unity DOTS (ECS, Netcode)</li>
      </ul>
    </div>

    <div>
      <h3>{{ $t('about.tools') }}</h3>
      <ul>
        <li>Git</li>
        <li>Linux</li>
        <li>Docker</li>
        <li>JWT, LDAP, Stripe</li>
        <li>{{ $t('about.projectManagement') }}</li>
        <li>{{ $t('about.aiDev') }}</li>
        <li>{{ $t('about.tongues') }}</li>
      </ul>
    </div>
  </div>
</template>

<style scoped lang="scss">
@import '@/assets/pages.css';
</style>
