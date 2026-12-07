export type PageId =
  | 'cover'
  | 'overview'
  | 'key-findings'
  | 'activities'
  | 'activity-1'
  | 'activity-2'
  | 'activity-3'
  | 'activity-4'
  | 'references'
  | 'back-cover'

export type SectionId =
  | 'cover'
  | 'overview'
  | 'key-findings'
  | 'activities'
  | 'references'
  | 'back-cover'

export interface PageMeta {
  readonly id: PageId
  readonly index: number
  readonly pageNumber: number
  readonly title: string
  readonly shortLabel: string
  readonly section: SectionId
  readonly sectionLabel: string
}

export interface ActivityContent {
  readonly id: 'activity-1' | 'activity-2' | 'activity-3' | 'activity-4'
  readonly number: 1 | 2 | 3 | 4
  readonly title: string
  readonly basedOn: string
  readonly howItWorks: string
  readonly whyItMatters: string
}

export interface QualitativeIndicator {
  readonly label: string
  readonly level: 'Very High' | 'High'
  readonly levelIndex: 5 | 4
  readonly maxLevels: 5
}

export const BOOKLET_RUNNING_HEADER = 'Padayon nga Pagpamantala'

export const PAGES: readonly PageMeta[] = [
  {
    id: 'cover',
    index: 0,
    pageNumber: 1,
    title: 'Padayon nga Pagpamantala',
    shortLabel: 'Cover',
    section: 'cover',
    sectionLabel: 'Cover',
  },
  {
    id: 'overview',
    index: 1,
    pageNumber: 2,
    title: 'Overview',
    shortLabel: 'Overview',
    section: 'overview',
    sectionLabel: 'Overview',
  },
  {
    id: 'key-findings',
    index: 2,
    pageNumber: 3,
    title: 'Key Findings',
    shortLabel: 'Key Findings',
    section: 'key-findings',
    sectionLabel: 'Key Findings',
  },
  {
    id: 'activities',
    index: 3,
    pageNumber: 4,
    title: 'Activities and Exercises',
    shortLabel: 'Activities and Exercises',
    section: 'activities',
    sectionLabel: 'Activities',
  },
  {
    id: 'activity-1',
    index: 4,
    pageNumber: 5,
    title: '"Small Wins" Progress Board',
    shortLabel: '1. "Small Wins" Progress Board',
    section: 'activities',
    sectionLabel: 'Activities',
  },
  {
    id: 'activity-2',
    index: 5,
    pageNumber: 6,
    title: '"Check-In Ritual"',
    shortLabel: '2. "Check-In Ritual"',
    section: 'activities',
    sectionLabel: 'Activities',
  },
  {
    id: 'activity-3',
    index: 6,
    pageNumber: 7,
    title: '"Comp Day After Big Push"',
    shortLabel: '3. "Comp Day After Big Push"',
    section: 'activities',
    sectionLabel: 'Activities',
  },
  {
    id: 'activity-4',
    index: 7,
    pageNumber: 8,
    title: 'Weekly "Staff Shout-Out"',
    shortLabel: '4. Weekly "Staff Shout-Out"',
    section: 'activities',
    sectionLabel: 'Activities',
  },
  {
    id: 'references',
    index: 8,
    pageNumber: 9,
    title: 'References',
    shortLabel: 'References',
    section: 'references',
    sectionLabel: 'References',
  },
  {
    id: 'back-cover',
    index: 9,
    pageNumber: 10,
    title: 'Back Cover',
    shortLabel: 'Back Cover',
    section: 'back-cover',
    sectionLabel: 'Back Cover',
  },
] as const

export const COVER_CONTENT = {
  title: 'Padayon nga Pagpamantala',
  subtitle:
    'A Guide on How to Keep Editorial Staff in a Catholic University Motivated and Productive',
  studyTitle:
    'Motivation and Perceived Productivity of Editorial Staff in a Catholic University in Bacolod City',
  authors: [
    'Aungon, Phobe Jhon N.',
    'Barcelona, Leah M.',
    'Donio, Ann Monique R.',
    'Quesio, Francen C.',
    'Tingson, Samantha A.',
  ] as readonly string[],
} as const

export const OVERVIEW_CONTENT = {
  heading: 'Overview',
  paragraphs: [
    "Editorial staff motivation matters in a Catholic university because their purpose shapes whether the student publication serves as a genuine forum for truth-seeking, dialogue, accountability, and student formation—or merely as a promotional outlet. In a Catholic setting, motivated editors can connect journalistic responsibility with the university's mission of pursuing truth, building community, and respecting human dignity. (Vatican 1999) supported by Congregation for Catholic Education.",
    "Their motivation also affects editorial independence. A staff that sees its work as a service to the university community—not simply as a tool of administration—can investigate concerns, publish diverse viewpoints, and hold power accountable while still operating within the university's Catholic identity.",
  ] as readonly string[],
} as const

export const KEY_FINDINGS_CONTENT = {
  heading: 'Key Findings',
  summary:
    'Findings revealed a very high degree of intrinsic and high degree of extrinsic motivation, as well as high level of perceived productivity among student editorial staff, while demographic variables—specifically years of journalistic experience and General Weighted Average (GWA)—showed no direct influence on their motivation or perceived productivity. The higher the degree of motivation, the higher the level of their perceived productivity gets. That means that if the editorial staff is highly motivated, they tend to be productive in editorial work.',
  indicators: [
    {
      label: 'Intrinsic motivation',
      level: 'Very High',
      levelIndex: 5,
      maxLevels: 5,
    },
    {
      label: 'Extrinsic motivation',
      level: 'High',
      levelIndex: 4,
      maxLevels: 5,
    },
    {
      label: 'Perceived productivity',
      level: 'High',
      levelIndex: 4,
      maxLevels: 5,
    },
  ] as readonly QualitativeIndicator[],
  noDirectInfluenceNote: 'No direct influence: years of journalistic experience, GWA',
  relationshipLeft: 'higher motivation',
  relationshipRight: 'higher productivity',
} as const

export const ACTIVITIES_INTRO_CONTENT = {
  heading: 'Activities and Exercises',
} as const

export const ACTIVITIES: readonly ActivityContent[] = [
  {
    id: 'activity-1',
    number: 1,
    title: '"Small Wins" Progress Board',
    basedOn:
      "Teresa Amabile and Steven Kramer's The Progress Principle, which establishes that making progress in meaningful work is the primary driver of motivation and engagement.",
    howItWorks:
      'Editorial boards can implement a "Small Wins" Progress Board depending on their chosen medium: they can use a physical bulletin board or an online journal wherein they can post their small wins of the day. In this activity, editorial staff post one completed task each day or week—such as editing articles, publishing a feature, or figuring out a layout issue—and review the board together at the end of every week.',
    whyItMatters:
      'Making daily accomplishments visible, whether on an online or physical board, fuels ongoing motivation and fosters a shared sense of progress among the team.',
  },
  {
    id: 'activity-2',
    number: 2,
    title: '"Check-In Ritual"',
    basedOn:
      "America Amplified's Newsroom Leadership Playbook, which highlights the importance of nurturing staff well-being and a culture of belonging.",
    howItWorks:
      'Editorial leaders can open each meeting with a brief "rose and thorn" check-in. During this ritual, every member shares one highlight or win (rose) and one challenge or obstacle (thorn) from the past week.',
    whyItMatters:
      'This simple practice strengthens psychological safety within the newsroom and allows editors to address workload bottlenecks and morale concerns before they escalate.',
  },
  {
    id: 'activity-3',
    number: 3,
    title: '"Comp Day After Big Push"',
    basedOn:
      "America Amplified's Newsroom Leadership Playbook, which advocates for structured renewal following draining editorial coverage.",
    howItWorks:
      'Publications can institutionalize a "Comp Day After Big Push" policy. Following major releases—such as a special issue launch or a campus event coverage—editorial boards schedule a mandatory recovery day or a lighter workload period for the staff.',
    whyItMatters:
      'In this strategy, providing intentional rest prevents burnout and safeguards long-term motivation and productivity across the academic year.',
  },
  {
    id: 'activity-4',
    number: 4,
    title: 'Weekly "Staff Shout-Out"',
    basedOn:
      "Myra Lao Jucutan and Felix M. Lao, Jr.'s 101 Ways to Motivate Your People, which emphasizes employee recognition as a core driver of workplace commitment.",
    howItWorks:
      'Editorial boards can institute weekly "Staff Shout-Out" segments. During the weekly shout-out, the editorial board and editorial staff publicly acknowledge individual contributions—such as meeting deadlines, assisting a fellow writer, or producing standout coverage.',
    whyItMatters:
      "Pairing consistent peer recognition ensures that every editorial staff member feels valued and invested in the publication's collective success.",
  },
] as const

export const ACTIVITY_BLOCK_LABELS = {
  basedOn: 'Based on',
  howItWorks: 'How it works',
  whyItMatters: 'Why it matters',
} as const

export const REFERENCES_CONTENT = {
  heading: 'References',
  // Add reference strings here later when ready; leave empty for the intentionally blank page.
  references: [] as string[],
} as const

export const BACK_COVER_CONTENT = {
  studyTitle: COVER_CONTENT.studyTitle,
  authors: COVER_CONTENT.authors,
} as const

export const SITE_META = {
  title: 'Padayon nga Pagpamantala',
  description:
    'A Guide on How to Keep Editorial Staff in a Catholic University Motivated and Productive — digital companion booklet.',
  themeColor: '#6b1d2f',
} as const
