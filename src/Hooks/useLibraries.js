import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { createLibrary, getLibraries } from '../Services/LibrariesService'

export function useLibraries() {
  return useQuery({
    queryKey: ['libraries'],
    queryFn: getLibraries,
  })
}

export function useCreateLibrary() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createLibrary,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['libraries'] })
    },
  })
}
