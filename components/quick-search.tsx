'use client'

import { useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { SiteIcon } from './site-icon'
import type { searchIndex } from '@/lib/search-index'

type Items = ReturnType<typeof searchIndex>

export function QuickSearch() {
  const dialog = useRef<HTMLDialogElement>(null)
  const field = useRef<HTMLInputElement>(null)
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [items, setItems] = useState<Items>()
  const [failed, setFailed] = useState(false)
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)

  function show() {
    setQuery('')
    setActive(0)
    setFailed(false)
    setOpen(true)
    dialog.current?.showModal()
    field.current?.focus()
  }

  useEffect(() => {
    function shortcut(e: KeyboardEvent) {
      if (!(e.metaKey || e.ctrlKey) || e.key.toLowerCase() !== 'k') return
      e.preventDefault()
      if (dialog.current?.open) dialog.current.close()
      else show()
    }
    window.addEventListener('keydown', shortcut)
    return () => window.removeEventListener('keydown', shortcut)
  }, [])

  useEffect(() => {
    if (!open || items) return
    const controller = new AbortController()
    fetch('/search-index.json', {signal:controller.signal})
      .then(res => {
        if (!res.ok) throw Error()
        return res.json()
      })
      .then(setItems)
      .catch(() => { if (!controller.signal.aborted) setFailed(true) })
    return () => controller.abort()
  }, [open, items])

  const terms = query.trim().toLowerCase().split(/\s+/)
  const results = (items ?? []).filter(item => {
    const text = [item.title,item.kind,item.detail].join(' ').toLowerCase()
    return terms.every(term => text.includes(term))
  }).sort((a,b) => {
    const score = (item: Items[number]) => terms.filter(term => item.title.toLowerCase().includes(term)).length
    return score(b)-score(a)
  })

  function go(href: string) {
    dialog.current?.close()
    router.push(href)
  }

  useEffect(() => {
    if (open) document.getElementById('match-'+active)?.scrollIntoView({block:'nearest'})
  }, [active, open, query])

  return <>
    <button className="quick-trigger" aria-haspopup="dialog" aria-label="Search site" aria-keyshortcuts="Meta+K Control+K" onClick={show}>
      <SiteIcon name="search"/><kbd>⌘K</kbd>
    </button>
    <dialog className="quick" ref={dialog} aria-label="Search site" onClose={()=>setOpen(false)}
      onClick={e=>{if(e.target===dialog.current) dialog.current.close()}}>
      <div>
        <div className="quick-input"><SiteIcon name="search"/>
          <input ref={field} aria-label="Search the site" role="combobox" aria-controls="matches" aria-expanded={open}
            aria-activedescendant={results[active] ? 'match-'+active : undefined}
            placeholder="Search projects, courses, writing…" value={query}
            onChange={e=>{setQuery(e.target.value);setActive(0)}}
            onKeyDown={e=>{
              if (!results.length || e.nativeEvent.isComposing) return
              if (e.key==='Enter') go(results[active].href)
              if (e.key==='ArrowDown'||e.key==='ArrowUp') {
                e.preventDefault()
                setActive(i=>(i+(e.key==='ArrowDown'?1:-1)+results.length)%results.length)
              }
            }}/>
          <button aria-label="Close search" onClick={()=>dialog.current?.close()}><SiteIcon name="close"/></button>
        </div>
        <p role="status">{failed ? 'Search unavailable. Reopen to retry.' : !items ? 'Loading…' : !results.length ? 'No matches. Try a title or course number.' : query ? results.length+' results' : 'Jump to a page'}</p>
        <ul id="matches" role="listbox" aria-label="Results">
          {results.map(({title,kind,href},i)=><li role="option" aria-selected={active===i} key={href} id={'match-'+i}
            onClick={()=>go(href)}>{title}<small>{kind}</small></li>)}
        </ul>
      </div>
    </dialog>
  </>
}
