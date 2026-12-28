'use client'

import { useSyncExternalStore } from 'react'

// The year never changes during a session, so there is nothing to subscribe to
const subscribe = () => () => {}

export function Timestamp() {
  // Server render returns null; the client fills in the year after hydration
  // (avoids hydration mismatches and setState-in-effect cascading renders)
  const year = useSyncExternalStore(
    subscribe,
    () => new Date().getFullYear(),
    () => null
  )
  return year
}
