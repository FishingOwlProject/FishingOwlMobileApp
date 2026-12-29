export type UseFetchQueryReturnSingle<T> = {
  data: T | null
  loading: boolean
  error: Error | null
  refetch: () => void;
}