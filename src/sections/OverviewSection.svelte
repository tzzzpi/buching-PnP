<script lang="ts">
  import { onMount } from 'svelte'
  import Compass from 'phosphor-svelte/lib/Compass'
  import Quotes from 'phosphor-svelte/lib/Quotes'
  import { OVERVIEW_CONTENT } from '../lib/content'
  import { animateScrollSection } from '../lib/motion'

  let sectionEl = $state<HTMLElement | null>(null)

  onMount(() => {
    if (!sectionEl) return
    return animateScrollSection(sectionEl)
  })
</script>

<section
  id="overview"
  bind:this={sectionEl}
  class="scroll-mt-16 border-b border-rule bg-paper"
  aria-labelledby="overview-heading"
>
  <div class="max-w-6xl mx-auto px-4 sm:px-8 py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
    <div class="lg:col-span-4 lg:sticky lg:top-24 space-y-4">
      <div class="flex items-center gap-2.5 text-press">
        <Compass size={20} weight="duotone" aria-hidden="true" />
        <span class="font-display italic text-2xl leading-none">01</span>
      </div>

      <h2
        id="overview-heading"
        data-split-headline
        class="font-display text-[length:var(--text-display)] leading-[1.04] tracking-[-0.02em] text-ink"
      >
        {OVERVIEW_CONTENT.heading}
      </h2>

      <svg class="w-32 h-2 text-press overflow-visible" viewBox="0 0 128 4" preserveAspectRatio="none" aria-hidden="true">
        <line data-draw-rule x1="0" y1="2" x2="128" y2="2" stroke="currentColor" stroke-width="1.25" />
      </svg>
    </div>

    <div class="lg:col-span-8 space-y-8">
      <p
        data-stagger
        class="measure-editorial font-body text-[length:var(--text-body)] leading-[1.74] text-ink first-letter:float-left first-letter:font-display first-letter:text-[4.1rem] first-letter:leading-[0.82] first-letter:pr-3.5 first-letter:pt-1 first-letter:text-press"
      >
        {OVERVIEW_CONTENT.paragraphs[0]}
      </p>

      <div data-stagger class="pl-5 sm:pl-7 border-l border-press/65 space-y-2">
        <Quotes size={20} weight="duotone" class="text-press/75" aria-hidden="true" />
        <p class="measure-editorial font-body text-[length:var(--text-body)] leading-[1.72] text-ink">
          {OVERVIEW_CONTENT.paragraphs[1]}
        </p>
      </div>
    </div>
  </div>
</section>
