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
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'

const FAQ_ITEMS = [
  {
    id: 'code-changes',
    question: 'Do I have to change my application code?',
    answer:
      'No. Keep the official SDKs and change only the base URL and API key; request and response formats stay the same.',
  },
  {
    id: 'model-coverage',
    question: 'Which models and providers can I use?',
    answer:
      'OpenAI, Anthropic, Gemini, Qwen, DeepSeek and dozens of other upstream services, including self-hosted and OpenAI-compatible endpoints.',
  },
  {
    id: 'metering',
    question: 'How is usage billed?',
    answer:
      'Usage is metered from the tokens each request consumes, and administrators can review or override the unit price of every model.',
  },
  {
    id: 'deployment',
    question: 'Can I deploy it on my own infrastructure?',
    answer:
      'Yes. The gateway is self-hosted and open source, storing data in SQLite, MySQL or PostgreSQL with optional Redis caching.',
  },
  {
    id: 'spending-controls',
    question: 'How do I control spending?',
    answer:
      'Configure quota, rate limits and allowed models per API key, per user and per group from the console.',
  },
]

export function FAQ() {
  const { t } = useTranslation()

  return (
    <section className='border-border/40 bg-muted/10 relative z-10 border-t px-6 py-24 md:py-32'>
      <div className='mx-auto max-w-3xl'>
        <AnimateInView className='mb-14 text-center'>
          <p className='text-muted-foreground mb-3 text-xs font-medium tracking-widest uppercase'>
            {t('FAQ')}
          </p>
          <h2 className='text-2xl font-bold tracking-tight md:text-3xl'>
            {t('Frequently asked questions')}
          </h2>
        </AnimateInView>

        <AnimateInView animation='fade-up'>
          <Accordion className='border-border/40 bg-background rounded-xl border px-5'>
            {FAQ_ITEMS.map((item) => (
              <AccordionItem
                key={item.id}
                value={item.id}
                className='border-border/40'
              >
                <AccordionTrigger className='py-4 text-sm font-medium md:text-base'>
                  {t(item.question)}
                </AccordionTrigger>
                <AccordionContent className='text-muted-foreground pb-4 text-sm leading-relaxed'>
                  {t(item.answer)}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </AnimateInView>
      </div>
    </section>
  )
}
