import { api } from '@/lib/axios'
import type { City } from '@/models/city.type'

export async function getCity(username: string): Promise<City> {
  const response = await api.get('/city', { params: { username } })
  return response.data
}
