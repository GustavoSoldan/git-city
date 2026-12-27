import { useQuery } from '@tanstack/react-query'

import { getCity } from '@/api/city'
import type { City } from '@/models/city.type'
import type { ApiError } from '@/models/error.type'

export const cityKeys = {
  all: ['cities'] as const,
  detail: (username: string) =>
    [...cityKeys.all, username.toLowerCase()] as const,
}

export function useCity(username: string) {
  return useQuery<City, ApiError>({
    queryKey: cityKeys.detail(username),
    queryFn: () => getCity(username),
    enabled: !!username,
    staleTime: 1000 * 60 * 10,
  })
}
