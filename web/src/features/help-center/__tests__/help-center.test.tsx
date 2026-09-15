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
import { expect, it } from 'vitest'

import { STATUS_QUERY_KEY } from '@/lib/status-query'

import { HelpCenter } from '../components/help-center'

async function renderHelpCenter(status: Record<string, unknown> = {}) {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  })
  client.setQueryData(STATUS_QUERY_KEY, status)

  const root = createRootRoute()
  const home = createRoute({
    getParentRoute: () => root,
    path: '/',
    component: () => null,
  })
  const dashboard = createRoute({
    getParentRoute: () => root,
    path: '/dashboard',
    component: () => null,
  })
  const help = createRoute({
    getParentRoute: () => root,
    path: '/help-center',
    component: HelpCenter,
  })
  const router = createRouter({
    routeTree: root.addChildren([home, dashboard, help]),
    history: createMemoryHistory({ initialEntries: ['/help-center'] }),
  })
  await router.load()

  render(
    <QueryClientProvider client={client}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  )
}

function catalog() {
  return screen.getByRole('navigation', { name: 'Help Center' })
}

it('opens the first article and switches when another entry is chosen', async () => {
  const user = userEvent.setup()
  await renderHelpCenter()

  expect(
    screen.getByRole('heading', { level: 1, name: 'Introduction' })
  ).toBeVisible()
  expect(
    within(catalog()).getByRole('button', { name: 'Introduction' })
  ).toHaveAttribute('aria-current', 'true')

  await user.click(within(catalog()).getByRole('button', { name: 'Billing' }))

  expect(
    screen.getByRole('heading', { level: 1, name: 'Billing' })
  ).toBeVisible()
  expect(
    within(catalog()).getByRole('button', { name: 'Billing' })
  ).toHaveAttribute('aria-current', 'true')
})

it('filters the catalog by the search box', async () => {
  const user = userEvent.setup()
  await renderHelpCenter()

  await user.type(screen.getByLabelText('Search articles'), '缓存读取单价')

  const nav = catalog()
  expect(within(nav).getByRole('button', { name: 'Billing' })).toBeVisible()
  expect(within(nav).queryByRole('button', { name: 'Introduction' })).toBeNull()
})

it('reports when no article matches the search', async () => {
  const user = userEvent.setup()
  await renderHelpCenter()

  await user.type(screen.getByLabelText('Search articles'), 'zzz-not-found')

  expect(screen.getByText('No matching articles')).toBeVisible()
  expect(
    within(catalog()).queryByRole('button', { name: 'Introduction' })
  ).toBeNull()
})

it('walks the catalog with the previous and next buttons', async () => {
  const user = userEvent.setup()
  await renderHelpCenter()

  await user.click(screen.getByRole('button', { name: 'Next' }))
  expect(
    screen.getByRole('heading', { level: 1, name: 'Quick Start' })
  ).toBeVisible()

  await user.click(screen.getByRole('button', { name: 'Previous' }))
  expect(
    screen.getByRole('heading', { level: 1, name: 'Introduction' })
  ).toBeVisible()
})

it('fills the configured server address into the article body', async () => {
  await renderHelpCenter({ server_address: 'https://api.example.com' })

  expect(screen.getByText('https://api.example.com/v1')).toBeInTheDocument()
})
