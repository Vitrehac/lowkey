import { createContext, useContext } from 'react'

export type DialState = {
  digits: string
  backspace: () => void
}

export const DialContext = createContext<DialState>({
  digits: '',
  backspace: () => {},
})

export function useDial() {
  return useContext(DialContext)
}
