import { asset } from '../asset'
import type { StoryInsert } from './types'

interface Props {
  insert: StoryInsert
  beatIds: string[]
  beatId: string
}

export function StoryInsertCard({ insert, beatIds, beatId }: Props) {
  const cur = beatIds.indexOf(beatId)
  const from = beatIds.indexOf(insert.from)
  const to = beatIds.indexOf(insert.to)
  if (cur < 0 || from < 0 || to < 0 || cur < from || cur > to) return null

  const lineState = (line: NonNullable<StoryInsert['lines']>[number]) => {
    const atIdx = line.at ? beatIds.indexOf(line.at) : -1
    const show = atIdx < 0 || cur >= atIdx
    const current = !!line.at && line.at === beatId
    const strikeIdx = line.strikeAt ? beatIds.indexOf(line.strikeAt) : -1
    const struck = strikeIdx >= 0 && cur >= strikeIdx
    return { show, current, struck }
  }

  const isVisual = insert.layout === 'drawing' || insert.layout === 'photo'
  const visibleLines = (insert.lines ?? []).filter((line) => (line.at ? cur >= beatIds.indexOf(line.at) : true))

  if (isVisual) {
    return (
      <figure
        key={insert.id}
        className={`story-insert story-insert-${insert.layout}`}
        role="img"
        aria-label={insert.alt ?? insert.kicker ?? ''}
      >
        <span className="si-tape si-tape-l" aria-hidden="true" />
        <span className="si-tape si-tape-r" aria-hidden="true" />
        <div className="si-art-frame">
          {insert.art && <img className="si-art" src={asset(insert.art)} alt="" draggable={false} />}
        </div>
        {insert.kicker && <figcaption className="si-kicker">{insert.kicker}</figcaption>}
        {visibleLines.map((line) => {
          const st = lineState(line)
          if (!st.show) return null
          return (
            <figcaption
              key={line.id}
              className={`si-line si-line-${line.style ?? 'caption'}${st.current ? ' is-current' : ''}`}
            >
              {line.text}
            </figcaption>
          )
        })}
      </figure>
    )
  }

  return (
    <div
      key={insert.id}
      className={`story-insert story-insert-${insert.layout}`}
      aria-hidden="true"
    >
      <span className="si-tape si-tape-l" />
      <span className="si-tape si-tape-r" />
      {insert.kicker && <div className="si-kicker">{insert.kicker}</div>}
      <div className="si-lines">
        {visibleLines.map((line) => {
          const st = lineState(line)
          if (!st.show) return null
          return (
            <div
              key={line.id}
              className={[
                'si-line',
                `si-line-${line.style ?? 'item'}`,
                st.current ? 'is-current' : '',
                st.struck ? 'is-struck' : '',
              ]
                .filter(Boolean)
                .join(' ')}
            >
              {line.style === 'blank' ? <span className="si-blank-rule" /> : line.text}
            </div>
          )
        })}
      </div>
    </div>
  )
}
