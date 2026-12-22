import { t } from './i18n'
import { PageHead } from './ui'

export function IntroPage() {
  return (
    <div className="reader">
      <PageHead kicker={t('简介')} title={t('关于本站')} />
      <div className="reader-layout">
        <article className="paper">
          <span className="paper-stamp">{t('简介')}</span>
          <p>
            {t(
              'OverdoseWiki 是一份关于 od 圈层、药物档案与减害的档案式站点。别人说过的话、留下的字，还有后来补上的资料，被收进碎片、词条和人物档案里。',
            )}
          </p>
          <p>
            {t('档案之外，站点里还有一批虚构部门、一个互动剧情游戏，以及一间可以走动的柳岸 3D 房间。')}
          </p>
          <p>{t('不知道从哪里开始的话，先随便翻一片碎片，或者直接走进剧情。')}</p>
          <div className="preface-cta">
            <a className="btn btn-enter" href="#/fragments">
              {t('翻翻碎片')}
            </a>
            <a className="btn btn-ghost" href="#/play">
              {t('走入高原')}
            </a>
          </div>
        </article>
        <aside className="reader-aside">
          <div className="aside-card">
            <div className="aside-title">{t('站内导航')}</div>
            <ul className="aside-list">
              <li>
                <a className="aside-link" href="#/fragments">
                  <span>{t('碎片')}</span>
                </a>
              </li>
              <li>
                <a className="aside-link" href="#/entries">
                  <span>{t('词条')}</span>
                </a>
              </li>
              <li>
                <a className="aside-link" href="#/people">
                  <span>{t('人物')}</span>
                </a>
              </li>
              <li>
                <a className="aside-link" href="#/departments">
                  <span>{t('部门')}</span>
                </a>
              </li>
              <li>
                <a className="aside-link" href="#/play">
                  <span>{t('剧情')}</span>
                </a>
              </li>
              <li>
                <a className="aside-link" href="#/scene/willow">
                  <span>{t('柳岸')}</span>
                </a>
              </li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  )
}
