<script lang="ts">
  import { onMount } from 'svelte'
  import ArrowDown from 'phosphor-svelte/lib/ArrowDown'
  import { COVER_CONTENT } from '../lib/content'
  import { animateHero, attachMagnetic } from '../lib/motion'

  interface Props {
    onNavigate: (id: string) => void
  }

  let { onNavigate }: Props = $props()
  let sectionEl = $state<HTMLElement | null>(null)
  let ctaEl = $state<HTMLAnchorElement | null>(null)

  onMount(() => {
    const cleanups: (() => void)[] = []
    if (sectionEl) cleanups.push(animateHero(sectionEl))
    if (ctaEl) cleanups.push(attachMagnetic(ctaEl, 5))
    return () => {
      for (const fn of cleanups) fn()
    }
  })
</script>

<section
  id="cover"
  bind:this={sectionEl}
  class="border-b border-rule bg-paper"
  aria-label="Cover"
>
  <div class="max-w-6xl mx-auto px-4 sm:px-8 pt-12 pb-16 sm:pt-24 sm:pb-28 min-h-[calc(100svh-60px)] flex flex-col justify-center">
    <div class="space-y-10">
      <h1
        data-hero-title
        class="font-display text-[length:var(--text-hero)] leading-[1.04] tracking-[-0.028em] text-ink max-w-5xl"
      >
        Padayon <em class="italic text-press">nga</em><br />
        Pagpamantala
      </h1>

      <svg class="w-full h-2 text-ink/80 overflow-visible" viewBox="0 0 800 4" preserveAspectRatio="none" aria-hidden="true">
        <line data-hero-rule x1="0" y1="2" x2="800" y2="2" stroke="currentColor" stroke-width="1" />
      </svg>

      <!-- Balanced editorial whitespace left + subtitle block right -->
      <div data-hero-item class="grid grid-cols-1 lg:grid-cols-12 pt-2">
        <div class="lg:col-start-6 lg:col-span-7 space-y-5 lg:border-l lg:border-rule lg:pl-10">
          <p class="font-body text-xl sm:text-2xl leading-[1.42] text-ink">
            {COVER_CONTENT.subtitle}
          </p>
          <p class="font-body italic text-sm sm:text-base leading-relaxed text-ink-soft">
            {COVER_CONTENT.studyTitle}
          </p>

          <div class="pt-2">
            <a
              bind:this={ctaEl}
              href="#overview"
              onclick={(e) => {
                e.preventDefault()
                onNavigate('overview')
              }}
              class="group inline-flex items-center gap-2.5 border-b border-ink pb-1 text-sm font-body text-ink hover:text-press hover:border-press transition-colors"
            >
              <span>Overview</span>
              <ArrowDown
                size={15}
                weight="regular"
                class="transition-transform duration-300 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
