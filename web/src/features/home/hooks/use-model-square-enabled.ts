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
import { useMemo } from 'react'

import { useStatus } from '@/hooks/use-status'
import { parseHeaderNavModulesFromStatus } from '@/lib/nav-modules'

/**
 * Whether the public model pricing entry is available in this deployment.
 *
 * Resolved from the same `/api/status` payload that decides the header's Model
 * Square link, so the home page never advertises a route that redirects away.
 */
export function useModelSquareEnabled(): boolean {
  const { status } = useStatus()

  return useMemo(() => {
    const modules = parseHeaderNavModulesFromStatus(
      status as Record<string, unknown> | null
    )
    return modules.pricing?.enabled === true
  }, [status])
}
