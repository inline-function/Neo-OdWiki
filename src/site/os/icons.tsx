import type { FsKind, OsAppId } from './osData'

export function AppIcon({ id, size = 48 }: { id: OsAppId; size?: number }) {
  const common = {
    viewBox: '0 0 16 16',
    width: size,
    height: size,
    shapeRendering: 'crispEdges' as const,
    'aria-hidden': true,
    focusable: false,
  }

  if (id === 'thispc') {
    return (
      <svg {...common}>
        <rect x="1" y="1" width="14" height="10" fill="#17151f" />
        <rect x="2" y="2" width="12" height="8" fill="#e8e0cc" />
        <rect x="3" y="3" width="10" height="6" fill="#2f4f8f" />
        <rect x="4" y="4" width="8" height="1" fill="#e3edf3" />
        <rect x="4" y="6" width="5" height="1" fill="#e8e0cc" />
        <rect x="4" y="7" width="3" height="1" fill="#d9a441" />
        <rect x="6" y="11" width="4" height="2" fill="#17151f" />
        <rect x="4" y="13" width="8" height="1" fill="#17151f" />
      </svg>
    )
  }

  if (id === 'recycle') {
    return (
      <svg {...common}>
        <rect x="6" y="1" width="4" height="1" fill="#17151f" />
        <rect x="3" y="2" width="10" height="2" fill="#8c8270" />
        <rect x="3" y="2" width="10" height="1" fill="#d6ccb4" opacity="0.55" />
        <rect x="4" y="4" width="8" height="10" fill="#d6ccb4" />
        <rect x="4" y="4" width="1" height="10" fill="#17151f" />
        <rect x="11" y="4" width="1" height="10" fill="#17151f" />
        <rect x="3" y="14" width="10" height="1" fill="#17151f" />
        <rect x="5" y="6" width="1" height="6" fill="#8c8270" />
        <rect x="7.5" y="6" width="1" height="6" fill="#8c8270" />
        <rect x="10" y="6" width="1" height="6" fill="#8c8270" />
        <rect x="6.5" y="9" width="3" height="1" fill="#3f6b3f" />
      </svg>
    )
  }

  if (id === 'browser') {
    return (
      <svg {...common}>
        <rect x="1" y="2" width="14" height="12" fill="#17151f" />
        <rect x="2" y="3" width="12" height="10" fill="#e8e0cc" />
        <rect x="2" y="3" width="12" height="2" fill="#2b2735" />
        <rect x="3" y="4" width="1" height="1" fill="#a62b20" />
        <rect x="5" y="4" width="1" height="1" fill="#d9a441" />
        <rect x="7" y="4" width="1" height="1" fill="#3f6b3f" />
        <rect x="5" y="7" width="6" height="1" fill="#2f4f8f" />
        <rect x="4" y="8" width="8" height="3" fill="#2f4f8f" />
        <rect x="5" y="11" width="6" height="1" fill="#2f4f8f" />
        <rect x="7" y="7" width="2" height="5" fill="#e3edf3" />
        <rect x="4" y="9" width="8" height="1" fill="#e3edf3" />
      </svg>
    )
  }

  if (id === 'catalyst') {
    return (
      <svg {...common}>
        <rect x="1" y="2" width="14" height="12" fill="#17151f" />
        <rect x="2" y="3" width="12" height="10" fill="#14121b" />
        <rect x="2" y="3" width="12" height="2" fill="#2f4f8f" />
        <rect x="3" y="4" width="1" height="1" fill="#f0c866" />
        <rect x="5" y="4" width="1" height="1" fill="#e8e0cc" />
        <rect x="10" y="6" width="2" height="1" fill="#2de2e6" />
        <rect x="8" y="7" width="2" height="1" fill="#2de2e6" />
        <rect x="7" y="8" width="2" height="2" fill="#2de2e6" />
        <rect x="8" y="9" width="2" height="1" fill="#2de2e6" />
        <rect x="10" y="10" width="2" height="1" fill="#2de2e6" />
        <rect x="4" y="7" width="2" height="1" fill="#f0c866" />
        <rect x="4" y="9" width="2" height="1" fill="#f0c866" />
      </svg>
    )
  }

  return (
    <svg {...common}>
      <rect x="1" y="4" width="14" height="9" fill="#17151f" />
      <rect x="2" y="5" width="12" height="7" fill="#e8e0cc" />
      <path d="M2 5 L8 9 L14 5" fill="none" stroke="#17151f" strokeWidth="1" />
      <path d="M2 11 L6 8 M14 11 L10 8" fill="none" stroke="#8c8270" strokeWidth="1" />
      <rect x="11" y="5" width="2" height="2" fill="#a62b20" />
    </svg>
  )
}

export function FsGlyph({ kind }: { kind: FsKind | 'text' }) {
  return <span className="os-fs-glyph" data-kind={kind} aria-hidden="true" />
}

export function PixelArrow({ dir }: { dir: 'left' | 'right' }) {
  return (
    <svg viewBox="0 0 8 8" width="10" height="10" shapeRendering="crispEdges" aria-hidden="true" focusable="false">
      {dir === 'left' ? (
        <path d="M5 1 H4 V2 H3 V3 H2 V4 H1 V5 H2 V6 H3 V7 H4 V8 H5 V6 H4 V5 H3 V4 H4 V3 H5 Z" fill="currentColor" />
      ) : (
        <path d="M2 1 H3 V2 H4 V3 H5 V4 H6 V5 H5 V6 H4 V7 H3 V8 H2 V6 H3 V5 H4 V4 H3 V3 H2 Z" fill="currentColor" />
      )}
    </svg>
  )
}
