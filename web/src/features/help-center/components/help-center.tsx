/*
Copyright (C) 2023-2026 QuantumNous

This program is free software: you can redistribute it and/or modify
it under the terms of the GNU Affero General Public License as
published by the Free Software Foundation, either version 3 of the
License, or (at your option) any later version.

This program is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
GNU Affero General Public License for more details.

You should have received a copy of the GNU Affero General Public License
along with this program. If not, see <https://www.gnu.org/licenses/>.

For commercial licensing, please contact support@quantumnous.com
*/
import { ArrowLeft, ArrowRight, Search } from 'lucide-react'
import { useCallback, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'

import { PublicLayout } from '@/components/layout'
import { RichContent } from '@/components/rich-content'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useStatus } from '@/hooks/use-status'
import { cn } from '@/lib/utils'

import { applyHelpVariables, HELP_ARTICLES, HELP_SECTIONS } from '../content'

export function HelpCenter() {
  const { t } = useTranslation()
  const { status } = useStatus()
  const [query, setQuery] = useState('')
  const [activeId, setActiveId] = useState(HELP_ARTICLES[0].id)

  const serverAddress = (
    (status?.server_address as string | undefined) ||
    (typeof window === 'undefined' ? '' : window.location.origin)
  ).replace(/\/+$/, '')
  const variables = { serverAddress, apiBase: `${serverAddress}/v1` }

  const catalog = useMemo(() => {
    const keyword = query.trim().toLowerCase()
    if (!keyword) {
      return HELP_SECTIONS
    }
    return HELP_SECTIONS.map((section) => ({
      ...section,
      articles: section.articles.filter((article) =>
        `${t(article.titleKey)} ${article.body}`.toLowerCase().includes(keyword)
      ),
    })).filter((section) => section.articles.length > 0)
  }, [query, t])

  const activeIndex = HELP_ARTICLES.findIndex((item) => item.id === activeId)
  const activeArticle = HELP_ARTICLES[activeIndex] ?? HELP_ARTICLES[0]
  const previousArticle =
    activeIndex > 0 ? HELP_ARTICLES[activeIndex - 1] : undefined
  const nextArticle =
    activeIndex >= 0 && activeIndex < HELP_ARTICLES.length - 1
      ? HELP_ARTICLES[activeIndex + 1]
      : undefined

  const selectArticle = useCallback((id: string) => {
    setActiveId(id)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  // Articles cross-reference each other with `#<id>` links.
  const handleArticleClick = useCallback(
    (event: React.MouseEvent<HTMLDivElement>) => {
      const anchor = (event.target as HTMLElement).closest('a[href^="#"]')
      if (!anchor) {
        return
      }
      const id = anchor.getAttribute('href')?.slice(1) ?? ''
      if (!HELP_ARTICLES.some((item) => item.id === id)) {
        return
      }
      event.preventDefault()
      selectArticle(id)
    },
    [selectArticle]
  )

  return (
    <PublicLayout>
      <div className='mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-10 lg:flex-row lg:gap-12 lg:py-14'>
        <aside className='shrink-0 lg:w-64'>
          <p className='text-xs font-medium tracking-widest uppercase'>
            {t('Help Center')}
          </p>
          <div className='relative mt-4'>
            <Search
              aria-hidden
              className='text-muted-foreground pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2'
            />
            <Input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t('Search articles')}
              aria-label={t('Search articles')}
              className='pl-9'
            />
          </div>

          <nav aria-label={t('Help Center')} className='mt-6 space-y-6'>
            {catalog.map((section) => (
              <div key={section.key}>
                <p className='text-muted-foreground mb-2 text-xs font-medium tracking-wider uppercase'>
                  {t(section.titleKey)}
                </p>
                <ul className='space-y-1'>
                  {section.articles.map((article) => {
                    const isActive = article.id === activeArticle.id
                    return (
                      <li key={article.id}>
                        <button
                          type='button'
                          onClick={() => selectArticle(article.id)}
                          aria-current={isActive ? 'true' : undefined}
                          className={cn(
                            'w-full rounded-lg px-3 py-2 text-left text-sm transition-colors duration-200',
                            isActive
                              ? 'bg-muted text-foreground font-medium'
                              : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground'
                          )}
                        >
                          {t(article.titleKey)}
                          {article.recommended && (
                            <span className='text-muted-foreground/70 ml-1 text-xs'>
                              ({t('Recommended')})
                            </span>
                          )}
                        </button>
                      </li>
                    )
                  })}
                </ul>
              </div>
            ))}
            {catalog.length === 0 && (
              <p className='text-muted-foreground text-sm'>
                {t('No matching articles')}
              </p>
            )}
          </nav>
        </aside>

        <article className='min-w-0 flex-1'>
          <header className='border-border/40 border-b pb-6'>
            <h1 className='text-2xl font-bold tracking-tight md:text-3xl'>
              {t(activeArticle.titleKey)}
            </h1>
            <p className='text-muted-foreground mt-2 text-sm'>
              {t('Last updated')}: {activeArticle.updatedAt}
            </p>
          </header>

          <div onClick={handleArticleClick} className='py-6'>
            <RichContent
              mode='markdown'
              content={applyHelpVariables(activeArticle.body, variables)}
              className='prose-neutral dark:prose-invert max-w-none'
            />
          </div>

          <div className='border-border/40 flex items-center justify-between gap-4 border-t pt-6'>
            {previousArticle ? (
              <Button
                variant='outline'
                className='border-border/50 hover:border-border hover:bg-muted/50 rounded-lg'
                onClick={() => selectArticle(previousArticle.id)}
              >
                <ArrowLeft className='mr-1.5 size-3.5' />
                {t('Previous')}
              </Button>
            ) : (
              <span />
            )}
            {nextArticle && (
              <Button
                variant='outline'
                className='border-border/50 hover:border-border hover:bg-muted/50 rounded-lg'
                onClick={() => selectArticle(nextArticle.id)}
              >
                {t('Next')}
                <ArrowRight className='ml-1.5 size-3.5' />
              </Button>
            )}
          </div>
        </article>
      </div>
    </PublicLayout>
  )
}
