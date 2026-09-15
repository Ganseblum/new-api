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
import { Coins, Gauge, Receipt } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { AnimateInView } from '@/components/animate-in-view'
import { Button } from '@/components/ui/button'

import { useModelSquareEnabled } from '../../hooks'

const BILLING_ITEMS = [
  {
    icon: <Receipt className='size-5' strokeWidth={1.5} />,
    title: 'Per-model unit prices',
    description:
      'Every connected model exposes a unit price, so a request can be costed before it is sent.',
  },
  {
    icon: <Coins className='size-5' strokeWidth={1.5} />,
    title: 'Pay for what you use',
    description:
      'Charges are calculated from the tokens a request actually consumes.',
  },
  {
    icon: <Gauge className='size-5' strokeWidth={1.5} />,
    title: 'Quotas and limits',
    description:
      'Set quota, rate limits and allowed models per API key, user and group.',
  },
]

export function Billing() {
  const { t } = useTranslation()
  const modelSquareEnabled = useModelSquareEnabled()

  return (
    <section className='relative z-10 px-6 py-24 md:py-32'>
      <div className='mx-auto max-w-6xl'>
        <AnimateInView className='mb-14 max-w-lg'>
          <p className='text-muted-foreground mb-3 text-xs font-medium tracking-widest uppercase'>
            {t('Billing')}
          </p>
          <h2 className='text-2xl leading-tight font-bold tracking-tight md:text-3xl'>
            {t('Transparent billing, without the guesswork')}
          </h2>
          <p className='text-muted-foreground mt-4 text-sm leading-relaxed'>
            {t(
              'Costs follow real consumption instead of fixed subscriptions, and every request is recorded for later review.'
            )}
          </p>
        </AnimateInView>

        <div className='grid gap-8 md:grid-cols-3 md:gap-12'>
          {BILLING_ITEMS.map((item, i) => (
            <AnimateInView
              key={item.title}
              delay={i * 120}
              animation='fade-up'
              className='flex flex-col items-start'
            >
              <div className='text-muted-foreground border-border/50 bg-muted/30 mb-4 flex size-12 items-center justify-center rounded-xl border'>
                {item.icon}
              </div>
              <h3 className='mb-1.5 text-sm font-semibold'>{t(item.title)}</h3>
              <p className='text-muted-foreground text-xs leading-relaxed'>
                {t(item.description)}
              </p>
            </AnimateInView>
          ))}
        </div>

        {modelSquareEnabled && (
          <AnimateInView className='mt-12' animation='fade-up'>
            <Button
              className='group rounded-lg'
              render={<Link to='/pricing' />}
            >
              {t('View model pricing')}
            </Button>
          </AnimateInView>
        )}
      </div>
    </section>
  )
}
