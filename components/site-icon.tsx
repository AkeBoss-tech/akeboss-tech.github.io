const paths = {
  arrow: 'M3 12h17m-7-7 7 7-7 7',
  back: 'M21 12H4m7 7-7-7 7-7',
  diagonal: 'M5 19 19 5M6 5h13v13',
  external: 'M13 5h6v6m0-6L9 15m0-10H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4',
  menu: 'M3 8h18M3 16h18',
  close: 'M5 5l14 14M19 5 5 19',
  search: 'M17.5 10.25a7.25 7.25 0 1 1-14.5 0 7.25 7.25 0 0 1 14.5 0ZM16 16l5 5',
  resume: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8ZM14 2v6h6M8 12h8m-8 4h6',
  projects: 'M3 6a2 2 0 0 1 2-2h5l2 3h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2ZM3 10h18',
  experience: 'M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M5 7h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2ZM3 11q9 5 18 0m-9 1v3',
  wiki: 'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14',
  writing: 'M4 16 16 4a3 3 0 0 1 4 4L8 20l-5 1Zm10-10 4 4M13 21h8',
  about: 'M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4 21a8 7 0 0 1 16 0',
  contact: 'M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm-1 2 9 7 9-7',
}

export function SiteIcon({ name, size = 18 }: { name: keyof typeof paths; size?: number }) {
  return (
    <svg className="site-icon" aria-hidden="true" width={size} height={size} viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[name]} />
    </svg>
  )
}

export function Monogram() {
  return (
    <svg aria-hidden="true" width="43" height="28" viewBox="0 0 46 28" fill="currentColor">
      <path fillRule="evenodd" d="M0 25 10 3h5l10 22h-5l-2.1-5H7l-2.1 5Zm8.8-9h7.4L12.5 7.3Z" />
      <path d="M18 3h9a11 11 0 0 1 0 22l-1.9-4H27a7 7 0 0 0 0-14h-7.2Z" />
      <circle cx="42" cy="22.5" r="2.5" fill="var(--accent)" />
    </svg>
  )
}
