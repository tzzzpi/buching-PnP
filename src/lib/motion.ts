import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin'
import { CustomEase } from 'gsap/CustomEase'

gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin, CustomEase)

CustomEase.create('inkReveal', 'M0,0 C0.16,1 0.3,1 1,1')
CustomEase.create('snapInk', 'M0,0 C0.22,1.08 0.32,1 1,1')

/**
 * Hero choreography: SplitText word reveal (no mask clipping on descenders) + DrawSVG rule.
 */
export function animateHero(container: HTMLElement): () => void {
  let cancelled = false
  let mm: gsap.MatchMedia | null = null
  const splits: SplitText[] = []

  const run = async () => {
    try {
      await document.fonts.ready
    } catch {
      // proceed
    }
    if (cancelled) return

    const titleEl = container.querySelector<HTMLElement>('[data-hero-title]')
    const ruleEl = container.querySelector<SVGGeometryElement>('[data-hero-rule]')
    const items = container.querySelectorAll<HTMLElement>('[data-hero-item]')

    mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const tl = gsap.timeline({ delay: 0.04 })

      if (titleEl) {
        const split = SplitText.create(titleEl, {
          type: 'words',
          aria: 'auto',
        })
        splits.push(split)
        tl.from(
          split.words,
          {
            y: 30,
            opacity: 0,
            duration: 0.95,
            stagger: 0.1,
            ease: 'inkReveal',
            clearProps: 'transform,opacity',
          },
          0
        )
      }

      if (ruleEl) {
        tl.fromTo(
          ruleEl,
          { drawSVG: '0% 0%', opacity: 0 },
          { drawSVG: '0% 100%', opacity: 1, duration: 0.9, ease: 'inkReveal' },
          0.25
        )
      }

      if (items.length > 0) {
        tl.fromTo(
          items,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            stagger: 0.1,
            ease: 'inkReveal',
            clearProps: 'transform,opacity',
          },
          0.32
        )
      }

      return () => {
        for (const s of splits) s.revert()
        splits.length = 0
      }
    })

    mm.add('(prefers-reduced-motion: reduce)', () => {
      gsap.set(items, { opacity: 1, clearProps: 'transform,opacity' })
    })
  }

  void run()

  return () => {
    cancelled = true
    mm?.revert()
    for (const s of splits) s.revert()
  }
}

/**
 * Per-element ScrollTrigger fade-in transitions across editorial sections.
 */
export function animateScrollSection(section: HTMLElement): () => void {
  let cancelled = false
  let mm: gsap.MatchMedia | null = null
  const splits: SplitText[] = []

  const run = async () => {
    try {
      await document.fonts.ready
    } catch {
      // proceed
    }
    if (cancelled) return

    const headlines = Array.from(section.querySelectorAll<HTMLElement>('[data-split-headline]'))
    const drawPaths = Array.from(section.querySelectorAll<SVGGeometryElement>('[data-draw-rule]'))
    const items = Array.from(section.querySelectorAll<HTMLElement>('[data-stagger]'))
    const fills = Array.from(section.querySelectorAll<HTMLElement>('[data-indicator-fill]'))
    const arrowDraw = Array.from(section.querySelectorAll<SVGGeometryElement>('[data-arrow-draw]'))

    mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const isFooter = section.tagName === 'FOOTER'
      const scrollEnd = isFooter ? 'bottom 100%' : 'top 76%'

      for (const el of headlines) {
        const split = SplitText.create(el, { type: 'words', aria: 'auto' })
        splits.push(split)
        gsap.from(split.words, {
          opacity: 0,
          y: 26,
          stagger: 0.05,
          ease: 'none',
          scrollTrigger: {
            trigger: isFooter ? section : el,
            start: 'top 96%',
            end: scrollEnd,
            scrub: 1.15,
          },
        })
      }

      for (const pathEl of drawPaths) {
        gsap.fromTo(
          pathEl,
          { drawSVG: '0% 0%', opacity: 0 },
          {
            drawSVG: '0% 100%',
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: isFooter ? section : pathEl,
              start: 'top 96%',
              end: isFooter ? 'bottom 100%' : 'top 78%',
              scrub: 1.1,
            },
          }
        )
      }

      for (const item of items) {
        gsap.fromTo(
          item,
          { opacity: 0, y: 32 },
          {
            opacity: 1,
            y: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: isFooter ? section : item,
              start: 'top 96%',
              end: scrollEnd,
              scrub: 1.2,
            },
          }
        )
      }

      if (fills.length > 0) {
        gsap.fromTo(
          fills,
          { scaleX: 0, opacity: 0, transformOrigin: 'left center' },
          {
            scaleX: 1,
            opacity: 1,
            stagger: 0.12,
            ease: 'none',
            scrollTrigger: {
              trigger: fills[0],
              start: 'top 96%',
              end: 'top 72%',
              scrub: 1.2,
            },
          }
        )
      }

      if (arrowDraw.length > 0) {
        gsap.fromTo(
          arrowDraw,
          { drawSVG: '0% 0%', opacity: 0 },
          {
            drawSVG: '0% 100%',
            opacity: 1,
            stagger: 0.08,
            ease: 'none',
            scrollTrigger: {
              trigger: arrowDraw[0],
              start: 'top 96%',
              end: 'top 78%',
              scrub: 1.15,
            },
          }
        )
      }

      ScrollTrigger.refresh()

      return () => {
        for (const s of splits) s.revert()
        splits.length = 0
      }
    })

    mm.add('(prefers-reduced-motion: reduce)', () => {
      gsap.set([items, fills].flat(), {
        opacity: 1,
        scaleX: 1,
        clearProps: 'transform,opacity',
      })
    })
  }

  void run()

  return () => {
    cancelled = true
    mm?.revert()
    for (const s of splits) s.revert()
  }
}

/**
 * Navbar global progress bar, sticky condense state, and active section spy.
 */
export function setupNavbarScroll(
  progressBarEl: HTMLElement,
  sectionIds: readonly string[],
  onActiveChange: (id: string) => void,
  onScrolledChange: (scrolled: boolean) => void
): () => void {
  const mm = gsap.matchMedia()

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    gsap.fromTo(
      progressBarEl,
      { scaleX: 0, transformOrigin: 'left center' },
      {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: document.documentElement,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.15,
        },
      }
    )
  })

  mm.add('(prefers-reduced-motion: reduce)', () => {
    const updateProgress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
      progressBarEl.style.transform = `scaleX(${ratio})`
    }
    updateProgress()
    window.addEventListener('scroll', updateProgress, { passive: true })
    return () => window.removeEventListener('scroll', updateProgress)
  })

  const headerTrigger = ScrollTrigger.create({
    start: 36,
    onUpdate: (self) => onScrolledChange(self.scroll() > 36),
  })

  const sectionTriggers: ScrollTrigger[] = []
  for (const id of sectionIds) {
    const el = document.getElementById(id)
    if (!el) continue
    sectionTriggers.push(
      ScrollTrigger.create({
        trigger: el,
        start: 'top 45%',
        end: 'bottom 45%',
        onEnter: () => onActiveChange(id),
        onEnterBack: () => onActiveChange(id),
      })
    )
  }

  return () => {
    mm.revert()
    headerTrigger.kill()
    for (const t of sectionTriggers) t.kill()
  }
}

/**
 * Glides the editorial crimson underline bar under the active/hovered nav link.
 */
export function glideNavBar(
  barEl: HTMLElement,
  containerEl: HTMLElement,
  targetEl: HTMLElement | null
): void {
  if (!targetEl) {
    gsap.to(barEl, { opacity: 0, duration: 0.18, ease: 'power2.out' })
    return
  }

  const cRect = containerEl.getBoundingClientRect()
  const tRect = targetEl.getBoundingClientRect()
  const x = tRect.left - cRect.left
  const width = tRect.width

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduced) {
    gsap.set(barEl, { x, width, opacity: 1 })
  } else {
    gsap.to(barEl, { x, width, opacity: 1, duration: 0.34, ease: 'snapInk' })
  }
}

/**
 * Subtle magnetic pull on hover-capable devices.
 */
export function attachMagnetic(el: HTMLElement, strength = 5): () => void {
  const mm = gsap.matchMedia()

  mm.add('(prefers-reduced-motion: no-preference) and (hover: hover)', () => {
    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect()
      const dx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2)
      const dy = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2)
      gsap.to(el, { x: dx * strength, y: dy * (strength * 0.6), duration: 0.25, ease: 'power2.out' })
    }
    const onLeave = () => {
      gsap.to(el, { x: 0, y: 0, duration: 0.38, ease: 'elastic.out(1, 0.55)' })
    }
    el.addEventListener('mousemove', onMove)
    el.addEventListener('mouseleave', onLeave)
    return () => {
      el.removeEventListener('mousemove', onMove)
      el.removeEventListener('mouseleave', onLeave)
    }
  })

  return () => mm.revert()
}

/**
 * Staggered reveal for Activities quick-jump tray or mobile menu.
 */
export function animateMenuReveal(containerEl: HTMLElement): () => void {
  const items = containerEl.querySelectorAll<HTMLElement>('[data-menu-item]')
  const mm = gsap.matchMedia()

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    gsap.fromTo(
      containerEl,
      { opacity: 0, y: -8 },
      { opacity: 1, y: 0, duration: 0.24, ease: 'inkReveal', clearProps: 'transform,opacity' }
    )
    if (items.length > 0) {
      gsap.fromTo(
        items,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.3, stagger: 0.04, ease: 'inkReveal', clearProps: 'transform,opacity' }
      )
    }
  })

  mm.add('(prefers-reduced-motion: reduce)', () => {
    gsap.set([containerEl, ...items], { opacity: 1, clearProps: 'transform,opacity' })
  })

  return () => mm.revert()
}
