import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { createBook, getBooksByLibrary } from '../Services/BooksService'

export function useBooksByLibrary(libraryId) {
  return useQuery({
    queryKey: ['books', libraryId],
    queryFn: () => getBooksByLibrary(libraryId),
    enabled: Boolean(libraryId),
  })
}

export function useCreateBook() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createBook,
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['books', variables.libraryId] })
    },
  })
}
