<script lang="ts">
  import { onMount, tick } from 'svelte'
  import BookOpenText from 'phosphor-svelte/lib/BookOpenText'
  import CaretDown from 'phosphor-svelte/lib/CaretDown'
  import Kanban from 'phosphor-svelte/lib/Kanban'
  import ChatsCircle from 'phosphor-svelte/lib/ChatsCircle'
  import Coffee from 'phosphor-svelte/lib/Coffee'
  import Megaphone from 'phosphor-svelte/lib/Megaphone'
  import List from 'phosphor-svelte/lib/List'
  import X from 'phosphor-svelte/lib/X'
  import ArrowUpRight from 'phosphor-svelte/lib/ArrowUpRight'
  import { ACTIVITIES, BOOKLET_RUNNING_HEADER } from '../lib/content'
  import {
    animateMenuReveal,
    attachMagnetic,
    glideNavBar,
    setupNavbarScroll,
  } from '../lib/motion'

  interface Props {
    onNavigate: (id: string) => void
  }

  let { onNavigate }: Props = $props()

  const NAV_ITEMS = [
    { id: 'overview', label: 'Overview', num: '01' },
    { id: 'key-findings', label: 'Key Findings', num: '02' },
    { id: 'activities', label: 'Activities', num: '03', hasDrawer: true },
    { id: 'references', label: 'References', num: '04' },
    { id: 'back-cover', label: 'Authors', num: '05' },
  ] as const

  const TRACKED_SECTIONS = [
    'cover',
    'overview',
    'key-findings',
    'activities',
    'activity-1',
    'activity-2',
    'activity-3',
    'activity-4',
    'references',
    'back-cover',
  ] as const

  let activeSection = $state<string>('cover')
  let isScrolled = $state<boolean>(false)
  let isActivitiesOpen = $state<boolean>(false)
  let isMobileOpen = $state<boolean>(false)

  let progressBarEl = $state<HTMLDivElement | null>(null)
  let railEl = $state<HTMLDivElement | null>(null)
  let underlineEl = $state<HTMLDivElement | null>(null)
  let activitiesDrawerEl = $state<HTMLDivElement | null>(null)
  let mobileDrawerEl = $state<HTMLDivElement | null>(null)

  const linkEls: Record<string, HTMLElement | null> = {}

  const normalizedActiveNav = $derived(
    activeSection.startsWith('activity-') ? 'activities' : activeSection
  )

  function syncBarTo(id: string | null) {
    if (!underlineEl || !railEl) return
    glideNavBar(underlineEl, railEl, id ? linkEls[id] ?? null : null)
  }

  $effect(() => {
    const id = normalizedActiveNav
    void tick().then(() => syncBarTo(id === 'cover' ? null : id))
  })

  $effect(() => {
    if (isActivitiesOpen && activitiesDrawerEl) return animateMenuReveal(activitiesDrawerEl)
  })

  $effect(() => {
    if (isMobileOpen && mobileDrawerEl) return animateMenuReveal(mobileDrawerEl)
  })

  function handleNavClick(event: MouseEvent, id: string) {
    event.preventDefault()
    isActivitiesOpen = false
    isMobileOpen = false
    onNavigate(id)
  }

  onMount(() => {
    const cleanups: (() => void)[] = []

    if (progressBarEl) {
      cleanups.push(
        setupNavbarScroll(
          progressBarEl,
          TRACKED_SECTIONS,
          (id) => (activeSection = id),
          (scrolled) => (isScrolled = scrolled)
        )
      )
    }

    for (const key of Object.keys(linkEls)) {
      const el = linkEls[key]
      if (el) cleanups.push(attachMagnetic(el, 4))
    }

    const onResize = () => syncBarTo(normalizedActiveNav === 'cover' ? null : normalizedActiveNav)
    const onKeydown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        isActivitiesOpen = false
        isMobileOpen = false
      }
    }

    window.addEventListener('resize', onResize)
    window.addEventListener('keydown', onKeydown)

    return () => {
      for (const fn of cleanups) fn()
      window.removeEventListener('resize', onResize)
      window.removeEventListener('keydown', onKeydown)
    }
  })

  function registerLink(node: HTMLElement, id: string) {
    linkEls[id] = node
    return {
      destroy() {
        delete linkEls[id]
      },
    }
  }
</script>

<header
  class={`sticky top-0 z-50 w-full transition-[background-color,padding] duration-300 border-b border-rule bg-paper/94 backdrop-blur-md ${
    isScrolled ? 'py-2.5' : 'py-3.5'
  }`}
>
  <div class="max-w-6xl mx-auto px-4 sm:px-8 flex items-center justify-between gap-4">
    <!-- Brand -->
    <a
      href="#cover"
      onclick={(e) => handleNavClick(e, 'cover')}
      class="group inline-flex items-center gap-2 text-ink hover:text-press transition-colors min-w-0"
    >
      <BookOpenText
        size={19}
        weight="duotone"
        class="text-press shrink-0 transition-transform duration-300 group-hover:-rotate-6"
        aria-hidden="true"
      />
      <span class="font-display italic text-lg sm:text-2xl tracking-tight whitespace-nowrap">
        {BOOKLET_RUNNING_HEADER}
      </span>
    </a>

    <!-- Desktop kinetic editorial rail (no pill clutter) -->
    <nav
      aria-label="Primary navigation"
      class="hidden md:flex items-center"
      onmouseleave={() => {
        isActivitiesOpen = false
        syncBarTo(normalizedActiveNav === 'cover' ? null : normalizedActiveNav)
      }}
    >
      <div bind:this={railEl} class="relative flex items-center gap-6">
        <div
          bind:this={underlineEl}
          aria-hidden="true"
          class="pointer-events-none absolute -bottom-1 left-0 h-[2px] bg-press opacity-0"
        ></div>

        {#each NAV_ITEMS as item (item.id)}
          {@const isActive = normalizedActiveNav === item.id}
          <a
            use:registerLink={item.id}
            href={`#${item.id}`}
            onclick={(e) => {
              if ('hasDrawer' in item && item.hasDrawer) {
                e.preventDefault()
                isActivitiesOpen = !isActivitiesOpen
                onNavigate(item.id)
              } else {
                handleNavClick(e, item.id)
              }
            }}
            onmouseenter={() => {
              syncBarTo(item.id)
              isActivitiesOpen = 'hasDrawer' in item && Boolean(item.hasDrawer)
            }}
            onfocus={() => syncBarTo(item.id)}
            aria-current={isActive ? 'location' : undefined}
            class={`group inline-flex items-center gap-1.5 py-1 text-sm font-body transition-colors ${
              isActive ? 'text-press font-semibold' : 'text-ink hover:text-press'
            }`}
          >
            <span class="font-display italic text-xs text-ink-soft">{item.num}</span>
            <span class="nav-roll">
              <span class="nav-roll-inner">{item.label}</span>
              <span class="nav-roll-clone text-press" aria-hidden="true">{item.label}</span>
            </span>
            {#if 'hasDrawer' in item && item.hasDrawer}
              <CaretDown
                size={13}
                weight="bold"
                class={`transition-transform duration-300 ${isActivitiesOpen ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            {/if}
          </a>
        {/each}
      </div>
    </nav>

    <!-- Mobile menu trigger -->
    <button
      type="button"
      onclick={() => (isMobileOpen = !isMobileOpen)}
      aria-expanded={isMobileOpen}
      aria-controls="mobile-editorial-menu"
      aria-label={isMobileOpen ? 'Close menu' : 'Open menu'}
      class="inline-flex md:hidden items-center gap-1.5 px-2.5 py-1.5 text-sm font-body text-ink hover:text-press transition-colors cursor-pointer shrink-0"
    >
      {#if isMobileOpen}
        <X size={20} weight="regular" aria-hidden="true" />
      {:else}
        <List size={20} weight="regular" aria-hidden="true" />
      {/if}
    </button>
  </div>

  <!-- Desktop Activities Quick-Jump Tray -->
  {#if isActivitiesOpen}
    <div
      bind:this={activitiesDrawerEl}
      role="region"
      aria-label="Activities quick jump"
      onmouseenter={() => (isActivitiesOpen = true)}
      onmouseleave={() => {
        isActivitiesOpen = false
        syncBarTo(normalizedActiveNav === 'cover' ? null : normalizedActiveNav)
      }}
      class="hidden md:block border-t border-rule bg-paper shadow-sm"
    >
      <div class="max-w-6xl mx-auto px-8 py-4 grid grid-cols-4 divide-x divide-rule">
        {#each ACTIVITIES as act (act.id)}
          <a
            data-menu-item
            href={`#${act.id}`}
            onclick={(e) => handleNavClick(e, act.id)}
            class="group flex items-start justify-between gap-3 px-4 first:pl-0 last:pr-0 py-1 text-ink hover:text-press transition-colors"
          >
            <div class="space-y-1 min-w-0">
              <div class="flex items-center gap-2 text-press">
                {#if act.number === 1}
                  <Kanban size={17} weight="duotone" aria-hidden="true" />
                {:else if act.number === 2}
                  <ChatsCircle size={17} weight="duotone" aria-hidden="true" />
                {:else if act.number === 3}
                  <Coffee size={17} weight="duotone" aria-hidden="true" />
                {:else}
                  <Megaphone size={17} weight="duotone" aria-hidden="true" />
                {/if}
                <span class="font-display italic text-sm">0{act.number}</span>
              </div>
              <p class="font-display text-lg leading-tight truncate">{act.title}</p>
            </div>
            <ArrowUpRight
              size={14}
              weight="light"
              class="shrink-0 mt-1 opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
              aria-hidden="true"
            />
          </a>
        {/each}
      </div>
    </div>
  {/if}

  <!-- Reading progress hairline -->
  <div class="absolute inset-x-0 bottom-0 h-[2px] bg-rule/35 pointer-events-none" aria-hidden="true">
    <div bind:this={progressBarEl} class="h-full bg-press origin-left scale-x-0"></div>
  </div>
</header>

<!-- Mobile editorial menu -->
{#if isMobileOpen}
  <div
    bind:this={mobileDrawerEl}
    id="mobile-editorial-menu"
    role="dialog"
    aria-modal="true"
    aria-label="Site navigation"
    class="fixed inset-0 top-[57px] z-40 md:hidden bg-charcoal text-paper overflow-y-auto px-5 py-6"
  >
    <div class="space-y-6">
      <ul class="divide-y divide-paper/15 border-y border-paper/15">
        {#each NAV_ITEMS as item (item.id)}
          <li data-menu-item>
            <a
              href={`#${item.id}`}
              onclick={(e) => handleNavClick(e, item.id)}
              class="flex items-center justify-between py-3.5 text-paper hover:text-press-bright transition-colors"
            >
              <span class="flex items-baseline gap-3">
                <span class="font-display italic text-lg text-press-bright">{item.num}</span>
                <span class="font-display text-3xl leading-none">{item.label}</span>
              </span>
              <ArrowUpRight size={18} weight="light" aria-hidden="true" />
            </a>
          </li>
        {/each}
      </ul>

      <div data-menu-item class="space-y-1">
        {#each ACTIVITIES as act (act.id)}
          <a
            href={`#${act.id}`}
            onclick={(e) => handleNavClick(e, act.id)}
            class="flex items-center justify-between gap-3 py-2.5 border-b border-paper/10 text-paper/85 hover:text-press-bright transition-colors"
          >
            <span class="flex items-center gap-2.5 min-w-0">
              <span class="text-press-bright shrink-0">
                {#if act.number === 1}
                  <Kanban size={17} weight="duotone" aria-hidden="true" />
                {:else if act.number === 2}
                  <ChatsCircle size={17} weight="duotone" aria-hidden="true" />
                {:else if act.number === 3}
                  <Coffee size={17} weight="duotone" aria-hidden="true" />
                {:else}
                  <Megaphone size={17} weight="duotone" aria-hidden="true" />
                {/if}
              </span>
              <span class="font-body text-sm truncate">{act.title}</span>
            </span>
            <span class="font-display italic text-sm text-paper/55 shrink-0">0{act.number}</span>
          </a>
        {/each}
      </div>
    </div>
  </div>
{/if}
