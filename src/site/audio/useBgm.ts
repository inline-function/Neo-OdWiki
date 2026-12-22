import { useEffect, useRef } from 'react'
import { createBgmOwner, playBgm, setBgmEnabled, stopBgm } from './bgm'
import type { TrackId } from './tracks'

export function useBgm(trackId: TrackId | null, enabled: boolean) {
  const ownerRef = useRef<number | null>(null)
  if (ownerRef.current === null) ownerRef.current = createBgmOwner()
  const owner = ownerRef.current

  useEffect(() => {
    setBgmEnabled(enabled)
    if (trackId) playBgm(trackId, owner)
    else stopBgm(owner)
  }, [trackId, enabled, owner])

  useEffect(
    () => () => {
      stopBgm(owner)
    },
    [owner],
  )
}
