// Хуки даних вкладки TanStack Query: useQuery і useMutation (§4.6, §4.7).
// Що повертає кожен хук, описано в useApi.js.
//
// Стартовий проєкт: заготовки. Кожна повертає помилку, тож сторінки цієї
// вкладки показують «Не вдалося завантажити дані» з її повідомленням.

import { useQuery } from '@tanstack/react-query'
import {
  daySessionsQuery,
  movieQuery,
  movieSessionsQuery,
  moviesQuery,
  sessionQuery,
  ticketsQuery,
} from './queries.js'
import { useUser } from '../auth/session.js'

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
  return {
    session: session,
    book: { mutate: () => {}, isPending: false, isError: false, error: null },
  }
}
