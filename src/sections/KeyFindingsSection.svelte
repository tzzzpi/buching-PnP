<script lang="ts">
  import { onMount } from 'svelte'
  import ChartLineUp from 'phosphor-svelte/lib/ChartLineUp'
  import { KEY_FINDINGS_CONTENT } from '../lib/content'
  import { animateScrollSection } from '../lib/motion'

  let sectionEl = $state<HTMLElement | null>(null)

  onMount(() => {
    if (!sectionEl) return
    return animateScrollSection(sectionEl)
  })
</script>

<section
  id="key-findings"
  bind:this={sectionEl}
  class="scroll-mt-16 bg-charcoal text-paper border-b border-paper/15"
  aria-labelledby="key-findings-heading"
>
  <div class="max-w-6xl mx-auto px-4 sm:px-8 py-16 sm:py-24 space-y-12">
    <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-paper/20 pb-6">
      <div class="space-y-3">
        <div class="flex items-center gap-2.5 text-press-bright">
          <ChartLineUp size={20} weight="duotone" aria-hidden="true" />
          <span class="font-display italic text-2xl leading-none">02</span>
        </div>

        <h2
          id="key-findings-heading"
          data-split-headline
          class="font-display text-[length:var(--text-display)] leading-[1.04] tracking-[-0.02em] text-paper"
        >
          {KEY_FINDINGS_CONTENT.heading}
        </h2>
      </div>

      <p data-stagger class="font-body italic text-sm text-paper/75 max-w-xs">
        {KEY_FINDINGS_CONTENT.noDirectInfluenceNote}
      </p>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
      <div class="lg:col-span-6 space-y-8">
        <div data-stagger class="divide-y divide-paper/15 border-y border-paper/20">
          {#each KEY_FINDINGS_CONTENT.indicators as item (item.label)}
            {@const pct = (item.levelIndex / item.maxLevels) * 100}
            <div class="py-4 space-y-2.5">
              <div class="flex items-baseline justify-between gap-3 font-body">
                <span class="text-base text-paper">{item.label}</span>
                <span class="font-display italic text-lg text-press-bright">
                  {item.level}
                </span>
              </div>
              <div
                class="h-[3px] w-full bg-paper/15 overflow-hidden"
                role="img"
                aria-label={`${item.label}: ${item.level}`}
              >
                <div
                  data-indicator-fill
                  class="h-full bg-press-bright"
                  style={`width: ${pct}%;`}
                ></div>
              </div>
            </div>
          {/each}
        </div>

        <!-- Drawn relationship connector -->
        <div data-stagger class="flex items-center justify-between gap-3 text-sm sm:text-base font-body pt-1">
          <span class="text-paper">{KEY_FINDINGS_CONTENT.relationshipLeft}</span>

          <svg class="flex-1 min-w-8 h-5 text-press-bright overflow-visible" viewBox="0 0 140 20" preserveAspectRatio="none" aria-hidden="true">
            <line data-arrow-draw x1="0" y1="10" x2="130" y2="10" stroke="currentColor" stroke-width="1.5" />
            <polyline
              data-arrow-draw
              points="122,4 132,10 122,16"
              fill="none"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>

          <span class="font-display italic text-xl text-press-bright text-right">
            {KEY_FINDINGS_CONTENT.relationshipRight}
          </span>
        </div>
      </div>

      <div class="lg:col-span-6 space-y-5">
        <svg class="w-28 h-2 text-press-bright overflow-visible" viewBox="0 0 112 4" preserveAspectRatio="none" aria-hidden="true">
          <line data-draw-rule x1="0" y1="2" x2="112" y2="2" stroke="currentColor" stroke-width="1.25" />
        </svg>

        <p data-stagger class="measure-editorial font-body text-[length:var(--text-body)] leading-[1.74] text-paper/92">
          {KEY_FINDINGS_CONTENT.summary}
        </p>
      </div>
    </div>
  </div>
</section>
