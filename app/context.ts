import { createContext } from 'react-router'
import type { Env } from '~/types/Env'
import type { Mode } from '~/utils/mode'

/** What the Worker hands to every loader and action. */
export const appContext = createContext<{ env: Env; mode: Mode }>()
