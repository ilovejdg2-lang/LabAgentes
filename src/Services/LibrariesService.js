import { client } from './AuthService'

export async function getLibraries() {
  const { data } = await client.get('/api/libraries')
  return Array.isArray(data) ? data : []
}

export async function createLibrary({ name, location }) {
  const { data } = await client.post('/api/libraries', {
    name,
    location,
  })
  return data
}
