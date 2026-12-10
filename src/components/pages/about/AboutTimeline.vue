<!-- "Mon parcours" timeline, shared by the desktop About page and the mobile view -->
<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { tm, rt } = useI18n()
const items = computed(() =>
  (tm('about.timeline') as { date: string; text: string }[]).map((item) => ({
    date: rt(item.date),
    text: rt(item.text)
  }))
)
</script>

<template>
  <ol class="timeline">
    <li v-for="(item, index) in items" :key="index">
      <span class="timeline-date">{{ item.date }}</span>
      <span class="timeline-text" v-html="item.text" />
    </li>
  </ol>
</template>

<style scoped lang="scss">
@import '@/assets/pages.css';

.timeline {
  list-style: none;
  border-left: 2px solid var(--color3);
  margin-left: 8px;
  display: flex;
  flex-direction: column;
  gap: 14px;

  li {
    position: relative;
    padding-left: 20px;
    display: flex;
    flex-direction: column;
    gap: 2px;

    &::before {
      content: '';
      position: absolute;
      left: -7px;
      top: 6px;
      width: 12px;
      height: 12px;
      border-radius: 50%;
      background-color: var(--color4);
    }
  }
}

.timeline span {
  text-align: left;
}

.timeline-date {
  color: var(--color4);
  font-size: 0.9em;
}
</style>
