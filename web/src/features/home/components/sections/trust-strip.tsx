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

const COMPATIBLE_CLIENTS = [
  'OpenAI SDK',
  'Anthropic SDK',
  'Gemini SDK',
  'LangChain',
  'LlamaIndex',
  'Dify',
]

export function TrustStrip() {
  const { t } = useTranslation()

  return (
    <section className='relative z-10 px-6 py-8 md:py-10'>
      <AnimateInView className='mx-auto max-w-6xl'>
        <p className='text-muted-foreground/50 text-center text-[10px] font-bold tracking-[0.15em] uppercase'>
          {t('Compatible with official SDKs and mainstream frameworks')}
        </p>
        <div className='mt-5 flex flex-wrap items-center justify-center gap-x-10 gap-y-3'>
          {COMPATIBLE_CLIENTS.map((client) => (
            <span
              key={client}
              className='text-muted-foreground/70 text-sm font-semibold tracking-tight'
            >
              {client}
            </span>
          ))}
        </div>
      </AnimateInView>
    </section>
  )
}
