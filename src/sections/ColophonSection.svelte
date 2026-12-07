<script lang="ts">
  import { onMount } from 'svelte'
  import ArrowUp from 'phosphor-svelte/lib/ArrowUp'
  import UsersThree from 'phosphor-svelte/lib/UsersThree'
  import { BACK_COVER_CONTENT } from '../lib/content'
  import { animateScrollSection, attachMagnetic } from '../lib/motion'

  interface Props {
    onNavigate: (id: string) => void
  }

  let { onNavigate }: Props = $props()
  let sectionEl = $state<HTMLElement | null>(null)
  let topBtnEl = $state<HTMLAnchorElement | null>(null)

  onMount(() => {
    const cleanups: (() => void)[] = []
    if (sectionEl) cleanups.push(animateScrollSection(sectionEl))
    if (topBtnEl) cleanups.push(attachMagnetic(topBtnEl, 5))
    return () => {
      for (const fn of cleanups) fn()
    }
  })
</script>

<footer
  id="back-cover"
  bind:this={sectionEl}
  class="scroll-mt-16 bg-charcoal text-paper"
  aria-label="Study authors and title"
>
  <div class="max-w-6xl mx-auto px-4 sm:px-8 py-14 sm:py-20 space-y-10">
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-b border-paper/20 pb-10">
      <div class="lg:col-span-8">
        <h2
          data-split-headline
          class="font-display italic text-3xl sm:text-4xl leading-[1.18] text-paper max-w-2xl"
        >
          {BACK_COVER_CONTENT.studyTitle}
        </h2>
      </div>

      <div class="lg:col-span-4 flex lg:justify-end">
        <a
          bind:this={topBtnEl}
          href="#cover"
          onclick={(e) => {
            e.preventDefault()
            onNavigate('cover')
          }}
          class="group inline-flex items-center gap-2 border-b border-paper/45 pb-1 text-sm font-body text-paper hover:text-press-bright hover:border-press-bright transition-colors"
        >
          <ArrowUp
            size={15}
            weight="regular"
            class="transition-transform duration-300 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
          <span>Padayon nga Pagpamantala</span>
        </a>
      </div>
    </div>

    <div data-stagger class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <UsersThree size={18} weight="duotone" class="text-press-bright shrink-0" aria-hidden="true" />

      <ul class="flex flex-wrap gap-x-6 gap-y-1 font-body text-sm leading-relaxed text-paper/85">
        {#each BACK_COVER_CONTENT.authors as author (author)}
          <li>{author}</li>
        {/each}
      </ul>
    </div>
  </div>
</footer>
