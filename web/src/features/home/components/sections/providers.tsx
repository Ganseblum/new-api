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
import { Link } from '@tanstack/react-router'
import { ArrowRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { AnimateInView } from '@/components/animate-in-view'
import { getLobeIcon } from '@/lib/lobe-icon'

import { useModelSquareEnabled } from '../../hooks'

// Upstream families the gateway relays today; model names stay untranslated.
const PROVIDERS = [
  { name: 'OpenAI', icon: 'OpenAI' },
  { name: 'Claude', icon: 'Claude.Color' },
  { name: 'Gemini', icon: 'Gemini.Color' },
  { name: 'Qwen', icon: 'Qwen.Color' },
  { name: 'DeepSeek', icon: 'DeepSeek.Color' },
  { name: 'Doubao', icon: 'Doubao.Color' },
]

export function Providers() {
  const { t } = useTranslation()
  const modelSquareEnabled = useModelSquareEnabled()

  return (
    <section className='border-border/40 bg-muted/10 relative z-10 border-t px-6 py-24 md:py-32'>
      <div className='mx-auto max-w-6xl'>
        <AnimateInView className='mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end'>
          <div className='max-w-lg'>
            <p className='text-muted-foreground mb-3 text-xs font-medium tracking-widest uppercase'>
              {t('Supported providers')}
            </p>
            <h2 className='text-2xl leading-tight font-bold tracking-tight md:text-3xl'>
              {t('Mainstream providers behind one endpoint')}
            </h2>
            <p className='text-muted-foreground mt-4 text-sm leading-relaxed'>
              {t(
                'OpenAI, Anthropic, Gemini, Qwen, DeepSeek and dozens of other upstream services, including self-hosted and OpenAI-compatible endpoints.'
              )}
            </p>
          </div>
          {modelSquareEnabled && (
            <Link
              to='/pricing'
              className='group text-muted-foreground hover:text-foreground inline-flex shrink-0 items-center gap-1.5 text-sm font-medium transition-colors duration-200'
            >
              {t('View the full model list')}
              <ArrowRight className='size-3.5 transition-transform duration-200 group-hover:translate-x-0.5' />
            </Link>
          )}
        </AnimateInView>

        <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-3'>
          {PROVIDERS.map((provider, i) => (
            <AnimateInView
              key={provider.name}
              delay={i * 80}
              animation='fade-up'
              className='border-border/40 bg-background flex items-center gap-4 rounded-xl border p-5'
            >
              <div className='border-border/40 bg-muted/30 flex size-11 shrink-0 items-center justify-center rounded-lg border'>
                {getLobeIcon(provider.icon, 24)}
              </div>
              <span className='truncate text-sm font-semibold'>
                {provider.name}
              </span>
            </AnimateInView>
          ))}

          <AnimateInView
            delay={PROVIDERS.length * 80}
            animation='fade-up'
            className='border-border/40 bg-background flex items-center gap-4 rounded-xl border border-dashed p-5'
          >
            <div className='border-border/40 bg-muted/30 text-muted-foreground flex size-11 shrink-0 items-center justify-center rounded-lg border text-xs font-bold'>
              40+
            </div>
            <span className='text-muted-foreground truncate text-sm font-semibold'>
              {t('more providers')}
            </span>
          </AnimateInView>
        </div>
      </div>
    </section>
  )
}
