<script lang="ts">
  import { onMount } from 'svelte'
  import Notebook from 'phosphor-svelte/lib/Notebook'
  import { REFERENCES_CONTENT } from '../lib/content'
  import { animateScrollSection } from '../lib/motion'

  let sectionEl = $state<HTMLElement | null>(null)

  onMount(() => {
    if (!sectionEl) return
    return animateScrollSection(sectionEl)
  })
</script>

<section
  id="references"
  bind:this={sectionEl}
  class="scroll-mt-16 border-b border-rule bg-paper"
  aria-labelledby="references-heading"
>
  <div class="max-w-6xl mx-auto px-4 sm:px-8 py-16 sm:py-20 space-y-8">
    <div class="space-y-3 border-b border-rule pb-5">
      <div class="flex items-center gap-2.5 text-press">
        <Notebook size={20} weight="duotone" aria-hidden="true" />
        <span class="font-display italic text-2xl leading-none">04</span>
      </div>

      <h2
        id="references-heading"
        data-split-headline
        class="font-display text-[length:var(--text-display)] leading-[1.04] tracking-[-0.02em] text-ink"
      >
        {REFERENCES_CONTENT.heading}
      </h2>
    </div>

    {#if REFERENCES_CONTENT.references.length > 0}
      <ol class="space-y-3 list-decimal pl-6 font-body text-[length:var(--text-body)] leading-relaxed text-ink measure-editorial">
        {#each REFERENCES_CONTENT.references as ref, i (i)}
          <li>{ref}</li>
        {/each}
      </ol>
    {:else}
      <div data-stagger class="notebook-lines min-h-[220px]" aria-hidden="true"></div>
    {/if}
  </div>
</section>
