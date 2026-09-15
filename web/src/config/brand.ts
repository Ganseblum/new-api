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
/**
 * Deployment brand used wherever the site name or logo is not configured in
 * System Settings. Administrators can still override both at runtime.
 */
export const APP_BRAND_NAME = 'YOUC'
export const APP_BRAND_LOGO = '/youc-logo.png'

/** Product default that older deployments still carry in their saved settings. */
export const LEGACY_BRAND_NAME = 'New API'

/**
 * Resolve the displayed brand name.
 *
 * A name configured in System Settings wins; a blank value or the legacy
 * product default falls back to the deployment brand, so deployments that
 * never touched the setting no longer show the upstream project name.
 */
export function normalizeBrandName(value?: string | null): string {
  const name = typeof value === 'string' ? value.trim() : ''
  if (!name || name === LEGACY_BRAND_NAME) {
    return APP_BRAND_NAME
  }
  return name
}
