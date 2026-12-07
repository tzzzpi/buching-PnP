<script lang="ts">
  import { onMount } from 'svelte'
  import ListChecks from 'phosphor-svelte/lib/ListChecks'
  import Kanban from 'phosphor-svelte/lib/Kanban'
  import ChatsCircle from 'phosphor-svelte/lib/ChatsCircle'
  import Coffee from 'phosphor-svelte/lib/Coffee'
  import Megaphone from 'phosphor-svelte/lib/Megaphone'
  import ArrowUpRight from 'phosphor-svelte/lib/ArrowUpRight'
  import {
    ACTIVITIES,
    ACTIVITIES_INTRO_CONTENT,
    ACTIVITY_BLOCK_LABELS,
  } from '../lib/content'
  import { animateScrollSection } from '../lib/motion'

  interface Props {
    onNavigate: (id: string) => void
  }

  let { onNavigate }: Props = $props()

  let introEl = $state<HTMLElement | null>(null)
  const activityEls: Record<string, HTMLElement | null> = {}

  function registerSection(node: HTMLElement, id: string) {
    activityEls[id] = node
    return {
      destroy() {
        delete activityEls[id]
      },
    }
  }

  onMount(() => {
    const cleanups: (() => void)[] = []
    if (introEl) cleanups.push(animateScrollSection(introEl))
    for (const act of ACTIVITIES) {
      const el = activityEls[act.id]
      if (el) cleanups.push(animateScrollSection(el))
    }
    return () => {
      for (const fn of cleanups) fn()
    }
  })
</script>

<!-- Chapter Index (Editorial Ledger, no rounded card boxes) -->
<section
  id="activities"
  bind:this={introEl}
  class="scroll-mt-16 border-b border-rule bg-paper-tint/60"
  aria-labelledby="activities-heading"
>
  <div class="max-w-6xl mx-auto px-4 sm:px-8 py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
    <div class="lg:col-span-5 space-y-4">
      <div class="flex items-center gap-2.5 text-press">
        <ListChecks size={20} weight="duotone" aria-hidden="true" />
        <span class="font-display italic text-2xl leading-none">03</span>
      </div>

      <h2
        id="activities-heading"
        data-split-headline
        class="font-display text-[length:var(--text-display)] leading-[1.04] tracking-[-0.02em] text-ink"
      >
        {ACTIVITIES_INTRO_CONTENT.heading}
      </h2>

      <svg class="w-32 h-2 text-press overflow-visible" viewBox="0 0 128 4" preserveAspectRatio="none" aria-hidden="true">
        <line data-draw-rule x1="0" y1="2" x2="128" y2="2" stroke="currentColor" stroke-width="1.25" />
      </svg>
    </div>

    <ol class="lg:col-span-7 divide-y divide-rule border-y border-rule">
      {#each ACTIVITIES as activity (activity.id)}
        <li data-stagger>
          <a
            href={`#${activity.id}`}
            onclick={(e) => {
              e.preventDefault()
              onNavigate(activity.id)
            }}
            class="group flex items-center justify-between gap-4 py-4 px-1 text-ink hover:text-press transition-colors"
          >
            <span class="flex items-center gap-3.5 min-w-0">
              <span class="text-press shrink-0">
                {#if activity.number === 1}
                  <Kanban size={20} weight="duotone" aria-hidden="true" />
                {:else if activity.number === 2}
                  <ChatsCircle size={20} weight="duotone" aria-hidden="true" />
                {:else if activity.number === 3}
                  <Coffee size={20} weight="duotone" aria-hidden="true" />
                {:else}
                  <Megaphone size={20} weight="duotone" aria-hidden="true" />
                {/if}
              </span>
              <span class="font-display italic text-xl text-ink-soft shrink-0">0{activity.number}</span>
              <span class="font-display text-2xl sm:text-[26px] leading-tight truncate">
                {activity.title}
              </span>
            </span>
            <ArrowUpRight
              size={17}
              weight="light"
              class="shrink-0 opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
              aria-hidden="true"
            />
          </a>
        </li>
      {/each}
    </ol>
  </div>
</section>

<!-- Individual Activity Editorial Features -->
{#each ACTIVITIES as activity (activity.id)}
  {@const isEven = activity.number % 2 === 0}
  <section
    id={activity.id}
    use:registerSection={activity.id}
    class={`scroll-mt-16 border-b border-rule ${isEven ? 'bg-paper-tint/35' : 'bg-paper'}`}
    aria-labelledby={`${activity.id}-heading`}
  >
    <div class="max-w-6xl mx-auto px-4 sm:px-8 py-14 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
      <div class={`lg:col-span-5 space-y-5 ${isEven ? 'lg:order-2' : ''}`}>
        <div class="flex items-center gap-3 text-press">
          {#if activity.number === 1}
            <Kanban size={24} weight="duotone" aria-hidden="true" />
          {:else if activity.number === 2}
            <ChatsCircle size={24} weight="duotone" aria-hidden="true" />
          {:else if activity.number === 3}
            <Coffee size={24} weight="duotone" aria-hidden="true" />
          {:else}
            <Megaphone size={24} weight="duotone" aria-hidden="true" />
          {/if}
          <span class="font-display italic text-2xl leading-none text-ink-soft">
            0{activity.number}
          </span>
        </div>

        <h3
          id={`${activity.id}-heading`}
          data-split-headline
          class="font-display text-[length:var(--text-display)] leading-[1.04] tracking-[-0.02em] text-ink"
        >
          {activity.title}
        </h3>

        <svg class="w-28 h-2 text-press overflow-visible" viewBox="0 0 112 4" preserveAspectRatio="none" aria-hidden="true">
          <line data-draw-rule x1="0" y1="2" x2="112" y2="2" stroke="currentColor" stroke-width="1.25" />
        </svg>

        <div data-stagger class="pt-2 space-y-1">
          <p class="font-display italic text-base text-press">
            {ACTIVITY_BLOCK_LABELS.basedOn}
          </p>
          <p class="font-body italic text-sm sm:text-[15px] leading-relaxed text-ink-soft">
            {activity.basedOn}
          </p>
        </div>
      </div>

      <div class={`lg:col-span-7 divide-y divide-rule border-t lg:border-t-0 border-rule ${isEven ? 'lg:order-1' : ''}`}>
        <div data-stagger class="py-5 lg:pt-0 space-y-2">
          <h4 class="font-display italic text-lg text-press">
            {ACTIVITY_BLOCK_LABELS.howItWorks}
          </h4>
          <p class="measure-editorial font-body text-[length:var(--text-body)] leading-[1.72] text-ink">
            {activity.howItWorks}
          </p>
        </div>

        <div data-stagger class="py-5 space-y-2">
          <h4 class="font-display italic text-lg text-ink">
            {ACTIVITY_BLOCK_LABELS.whyItMatters}
          </h4>
          <p class="measure-editorial font-body text-[length:var(--text-body)] leading-[1.72] text-ink">
            {activity.whyItMatters}
          </p>
        </div>
      </div>
    </div>
  </section>
{/each}
