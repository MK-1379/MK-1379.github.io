<script setup lang="ts">
import { computed } from 'vue'
import type { Project } from '@/types'
import { useLocale, type Locale } from '@/i18n/locale'
import { useProjectStatus } from '@/composables/useProjectStatus'

const props = defineProps<{ project: Project }>()

const { t, locale } = useLocale()
const { pushedAt } = useProjectStatus(props.project.repo)

const units: [Intl.RelativeTimeFormatUnit, number][] = [
  ['year', 31_536_000],
  ['month', 2_592_000],
  ['week', 604_800],
  ['day', 86_400],
  ['hour', 3_600],
  ['minute', 60],
]

function relativeTime(date: Date, language: Locale) {
  const seconds = (date.getTime() - Date.now()) / 1000
  const formatter = new Intl.RelativeTimeFormat(language, { numeric: 'auto' })
  for (const [unit, size] of units) {
    if (Math.abs(seconds) >= size) return formatter.format(Math.round(seconds / size), unit)
  }
  return formatter.format(0, 'minute')
}

const lastPush = computed(() =>
  pushedAt.value ? relativeTime(pushedAt.value, locale.value) : null,
)
</script>

<template>
  <p v-if="lastPush" class="mt-2 text-sm text-muted">{{ t.projects.updated }} {{ lastPush }}</p>
</template>
