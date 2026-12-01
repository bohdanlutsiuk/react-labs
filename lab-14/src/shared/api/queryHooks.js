// Хуки даних вкладки TanStack Query: useQuery і useMutation (§4.6, §4.7).
// Що повертає кожен хук, описано в useApi.js.
//
// Стартовий проєкт: заготовки. Кожна повертає помилку, тож сторінки цієї
// вкладки показують «Не вдалося завантажити дані» з її повідомленням.

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  daySessionsQuery,
  movieQuery,
  movieSessionsQuery,
  moviesQuery,
  sessionQuery,
  ticketsQuery,
} from './queries.js'
import { useUser } from '../auth/session.js'
import { fetchClient } from './fetchClient.js'

function notWritten(section) {
  return {
    data: undefined,
    isPending: false,
    isError: true,
    error: new Error(`Вкладку TanStack Query ще не написано (${section})`),
    refetch: () => {},
  }
}

export function useMovies() {
  return useQuery(moviesQuery())
}

export function useMovie(movieId) {
  return useQuery(movieQuery(movieId))
}

export function useMovieSessions(movieId) {
  return useQuery(movieSessionsQuery(movieId))
}

export function useDaySessions(day) {
  return useQuery(daySessionsQuery(day))
}

export function useTickets() {
  const user = useUser()
  return useQuery(ticketsQuery(user?.email))
}

export function useBooking(sessionId) {
  const session = useQuery(sessionQuery(sessionId))

  const queryClient = useQueryClient()
  const book = useMutation({
    mutationFn: (seats) => fetchClient.post('/bookings', { sessionId, seats }),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['tickets'] })
      void queryClient.invalidateQueries({ queryKey: ['sessions'] })
    },
    onError: (error) => {
      if (error.status === 409) {
        void queryClient.invalidateQueries({ queryKey: ['sessions'] })
      }
    },
  })

  return {
    session: session,
    book,
  }
}
