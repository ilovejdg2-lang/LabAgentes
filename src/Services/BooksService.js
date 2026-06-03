import { client } from './AuthService'

export async function getBooksByLibrary(libraryId) {
  const { data } = await client.get(`/api/libraries/${libraryId}/books`)
  if (Array.isArray(data)) return data
  if (Array.isArray(data?.value)) return data.value
  return []
}

export async function createBook({ libraryId, name, category }) {
  const { data } = await client.post(`/api/libraries/${libraryId}/books`, {
    name,
    category,
  })
  return data
}
