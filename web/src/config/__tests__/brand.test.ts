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
import { expect, it } from 'vitest'

import { APP_BRAND_NAME, LEGACY_BRAND_NAME, normalizeBrandName } from '../brand'

it('falls back to the deployment brand when no site name is configured', () => {
  expect(normalizeBrandName(undefined)).toBe(APP_BRAND_NAME)
  expect(normalizeBrandName(null)).toBe(APP_BRAND_NAME)
  expect(normalizeBrandName('   ')).toBe(APP_BRAND_NAME)
})

it('replaces the upstream product name saved by older deployments', () => {
  expect(normalizeBrandName(LEGACY_BRAND_NAME)).toBe(APP_BRAND_NAME)
})

it('keeps a site name configured by the administrator', () => {
  expect(normalizeBrandName('  Acme Gateway  ')).toBe('Acme Gateway')
})
