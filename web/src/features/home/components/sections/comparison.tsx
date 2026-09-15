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
import { useTranslation } from 'react-i18next'

import { AnimateInView } from '@/components/animate-in-view'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { useSystemConfig } from '@/hooks/use-system-config'

const COMPARISON_ROWS = [
  {
    aspect: 'Billing model',
    direct: 'A separate subscription or prepayment for every provider',
    gateway: 'One balance for all providers, charged per request',
  },
  {
    aspect: 'Model selection',
    direct: 'Different accounts and keys to switch between providers',
    gateway: 'One credential, model names decide the upstream service',
  },
  {
    aspect: 'Account management',
    direct: 'Credentials, quotas and limits tracked provider by provider',
    gateway: 'Channels, keys and quotas managed in a single console',
  },
  {
    aspect: 'Stability',
    direct: 'A single upstream account hits rate limits or outages alone',
    gateway: 'Multi-key channels with scheduling, retries and failover',
  },
  {
    aspect: 'Usage visibility',
    direct: 'Usage scattered across provider dashboards',
    gateway: 'Per-request logs with models, tokens, latency and cost',
  },
]

export function Comparison() {
  const { t } = useTranslation()
  const { systemName } = useSystemConfig()

  return (
    <section className='border-border/40 relative z-10 border-t px-6 py-24 md:py-32'>
      <div className='mx-auto max-w-6xl'>
        <AnimateInView className='mb-14 max-w-lg'>
          <p className='text-muted-foreground mb-3 text-xs font-medium tracking-widest uppercase'>
            {t('Comparison')}
          </p>
          <h2 className='text-2xl leading-tight font-bold tracking-tight md:text-3xl'>
            {t('Direct provider access or a unified gateway')}
          </h2>
          <p className='text-muted-foreground mt-4 text-sm leading-relaxed'>
            {t(
              'The same models behind a different operating model. Here is what changes once requests go through the gateway.'
            )}
          </p>
        </AnimateInView>

        <AnimateInView animation='scale-in'>
          <div className='border-border/40 bg-muted/10 overflow-hidden rounded-xl border'>
            <Table className='min-w-3xl'>
              <TableHeader>
                <TableRow className='bg-muted/30 hover:bg-muted/30'>
                  <TableHead className='text-muted-foreground/60 px-5 text-[11px] font-semibold tracking-widest uppercase'>
                    {t('Aspect')}
                  </TableHead>
                  <TableHead className='text-muted-foreground/60 px-5 text-[11px] font-semibold tracking-widest uppercase'>
                    {t('Direct provider access')}
                  </TableHead>
                  <TableHead className='text-foreground px-5 text-[11px] font-semibold tracking-widest uppercase'>
                    {systemName}
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {COMPARISON_ROWS.map((row) => (
                  <TableRow key={row.aspect}>
                    <TableCell className='px-5 py-4 align-top font-medium whitespace-normal'>
                      {t(row.aspect)}
                    </TableCell>
                    <TableCell className='text-muted-foreground px-5 py-4 align-top text-sm whitespace-normal'>
                      {t(row.direct)}
                    </TableCell>
                    <TableCell className='px-5 py-4 align-top text-sm font-medium whitespace-normal'>
                      {t(row.gateway)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </AnimateInView>
      </div>
    </section>
  )
}
