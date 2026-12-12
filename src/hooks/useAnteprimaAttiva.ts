import { useMediaQuery } from './useMediaQuery.ts'
import { useRiduciMovimento } from './useRiduciMovimento.ts'

export const queryCursore = '(min-width: 721px) and (hover: hover) and (pointer: fine)'

export function useAnteprimaAttiva() {
  const conCursore = useMediaQuery(queryCursore)
  const riduci = useRiduciMovimento()
  return conCursore && !riduci
}
