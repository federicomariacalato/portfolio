import { useMediaQuery } from './useMediaQuery.ts'

export function useRiduciMovimento() {
  return useMediaQuery('(prefers-reduced-motion: reduce)')
}
