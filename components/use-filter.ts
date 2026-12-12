'use client'

import { useSyncExternalStore } from 'react'

function subscribe(listener: () => void) {
  window.addEventListener('popstate', listener)
  window.addEventListener('filterschange', listener)
  return () => {
    window.removeEventListener('popstate', listener)
    window.removeEventListener('filterschange', listener)
  }
}

// Keep the list's history entry current without adding a Back stop per keystroke.
export function useFilter<T extends string = string>(key: string, fallback: T, options?: readonly string[]): [T, (value: T) => void] {
  const search = useSyncExternalStore(subscribe, () => location.search, () => '')
  const value = new URLSearchParams(search).get(key)
  return [value && (!options || options.includes(value)) ? value as T : fallback, next => {
    const url = new URL(location.href)
    if (next === fallback) url.searchParams.delete(key)
    else url.searchParams.set(key, next)
    history.replaceState(null, '', url)
    window.dispatchEvent(new Event('filterschange'))
  }]
}
