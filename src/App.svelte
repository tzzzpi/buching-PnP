<script lang="ts">
  import { onMount } from 'svelte'
  import Navbar from './components/Navbar.svelte'
  import HeroSection from './sections/HeroSection.svelte'
  import OverviewSection from './sections/OverviewSection.svelte'
  import KeyFindingsSection from './sections/KeyFindingsSection.svelte'
  import ActivitiesSection from './sections/ActivitiesSection.svelte'
  import ReferencesSection from './sections/ReferencesSection.svelte'
  import ColophonSection from './sections/ColophonSection.svelte'

  let liveAnnouncement = $state<string>('')

  function scrollToSection(id: string, updateHash = true) {
    const clean = id.replace(/^#/, '').trim().toLowerCase() || 'cover'
    const target = document.getElementById(clean) ?? document.getElementById('cover')
    if (!target) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })

    if (updateHash) {
      const nextHash = `#${target.id}`
      if (window.location.hash !== nextHash) {
        window.history.replaceState(null, '', nextHash)
      }
    }

    const heading = target.querySelector<HTMLElement>('h1, h2, h3')
    if (heading) {
      liveAnnouncement = heading.textContent?.trim() || ''
    }
  }

  onMount(() => {
    const initial = window.location.hash.replace(/^#/, '').trim()
    if (initial && initial !== 'cover') {
      requestAnimationFrame(() => scrollToSection(initial, false))
    }

    const onHashChange = () => {
      const id = window.location.hash.replace(/^#/, '').trim() || 'cover'
      scrollToSection(id, false)
    }

    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  })
</script>

<div class="min-h-dvh flex flex-col bg-paper text-ink">
  <div class="sr-only" aria-live="polite" aria-atomic="true">
    {liveAnnouncement}
  </div>

  <Navbar onNavigate={(id) => scrollToSection(id)} />

  <main class="flex-1">
    <HeroSection onNavigate={(id) => scrollToSection(id)} />
    <OverviewSection />
    <KeyFindingsSection />
    <ActivitiesSection onNavigate={(id) => scrollToSection(id)} />
    <ReferencesSection />
  </main>

  <ColophonSection onNavigate={(id) => scrollToSection(id)} />
</div>
