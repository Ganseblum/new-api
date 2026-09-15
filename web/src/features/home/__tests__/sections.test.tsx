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
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import {
  RouterProvider,
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
} from '@tanstack/react-router'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'

import { STATUS_QUERY_KEY } from '@/lib/status-query'
import { useSystemConfigStore } from '@/stores/system-config-store'

import { Comparison } from '../components/sections/comparison'
import { FAQ } from '../components/sections/faq'
import { Providers } from '../components/sections/providers'

vi.mock('react-i18next', () => ({
  useTranslation: () => ({ t: (key: string) => key }),
}))

const ASPECTS = [
  'Billing model',
  'Model selection',
  'Account management',
  'Stability',
  'Usage visibility',
]

const originalSystemConfig = useSystemConfigStore.getState().config

beforeEach(() => {
  vi.stubGlobal(
    'IntersectionObserver',
    class {
      observe() {}
      unobserve() {}
      disconnect() {}
      takeRecords() {
        return []
      }
    }
  )
})

afterEach(() => {
  useSystemConfigStore.setState({ config: originalSystemConfig })
})

function createClient(status?: Record<string, unknown>) {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  })
  if (status) {
    client.setQueryData(STATUS_QUERY_KEY, status)
  }
  return client
}

async function renderProviders(modules: Record<string, unknown>) {
  const client = createClient({ HeaderNavModules: modules })
  const root = createRootRoute()
  const home = createRoute({
    getParentRoute: () => root,
    path: '/',
    component: Providers,
  })
  const pricing = createRoute({
    getParentRoute: () => root,
    path: '/pricing',
    component: () => null,
  })
  const router = createRouter({
    routeTree: root.addChildren([home, pricing]),
    history: createMemoryHistory({ initialEntries: ['/'] }),
  })
  await router.load()

  render(
    <QueryClientProvider client={client}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  )
}

it('labels the comparison columns with the aspect, the direct route and the configured site name', () => {
  useSystemConfigStore.getState().setConfig({ systemName: 'Acme Gateway' })
  const client = createClient()

  render(
    <QueryClientProvider client={client}>
      <Comparison />
    </QueryClientProvider>
  )

  const table = screen.getByRole('table')
  expect(
    within(table)
      .getAllByRole('columnheader')
      .map((cell) => cell.textContent)
  ).toEqual(['Aspect', 'Direct provider access', 'Acme Gateway'])
})

it('gives every comparison aspect its own row', () => {
  const client = createClient()

  render(
    <QueryClientProvider client={client}>
      <Comparison />
    </QueryClientProvider>
  )

  const table = screen.getByRole('table')
  const rows = within(table).getAllByRole('row').slice(1)
  expect(
    rows.map((row) => within(row).getAllByRole('cell')[0].textContent)
  ).toEqual(ASPECTS)
})

it('hides the model list link while the pricing module is disabled', async () => {
  await renderProviders({
    pricing: { enabled: false, requireAuth: false },
  })

  expect(screen.queryByText('View the full model list')).toBeNull()
})

it('links to the model list once the pricing module is enabled', async () => {
  await renderProviders({
    pricing: { enabled: true, requireAuth: false },
  })

  const link = screen.getByRole('link', { name: 'View the full model list' })
  expect(link).toHaveAttribute('href', '/pricing')
})

it('expands a question on click and collapses it again on keyboard activation', async () => {
  const user = userEvent.setup()
  render(<FAQ />)

  const trigger = screen.getByRole('button', { name: 'How is usage billed?' })
  expect(trigger).toHaveAttribute('aria-expanded', 'false')

  await user.click(trigger)
  expect(trigger).toHaveAttribute('aria-expanded', 'true')
  expect(
    screen.getByText(
      'Usage is metered from the tokens each request consumes, and administrators can review or override the unit price of every model.'
    )
  ).toBeVisible()

  trigger.focus()
  await user.keyboard('{Enter}')
  expect(trigger).toHaveAttribute('aria-expanded', 'false')
})
