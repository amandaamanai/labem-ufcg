import { webinars, type Webinar } from './webinars'
import type { Photo } from './site'
import type { GoogleForm, Sharing, TimedNotice } from '../utils/opportunities'

export interface EventDetails {
  active: boolean
  registration: 'em-breve' | 'aberta' | 'encerrada' | 'sem-inscricao'
  registrationEndsAt?: string
  title: string
  subtitle?: string
  description: string
  banner?: Photo
  mobileBanner?: Photo
  startsAt: string
  endsAt?: string
  timeZone: string
  format: string
  location: string
  speakers?: { name: string; bio: string; photo?: Photo }[]
  schedule?: { time: string; title: string; description?: string }[]
  audience?: string
  certificate?: string
  form?: GoogleForm
  countdown?: boolean
  calendar?: boolean
  featured?: boolean
  notice?: TimedNotice
  sharing?: Sharing
}

// Cadastre eventos gerais aqui. As páginas de webinar têm sua própria coleção.
export function getEvent(): EventDetails | null {
  return null
}

export function getFeaturedWebinar(): Webinar | undefined {
  return webinars.find(webinar => webinar.active && webinar.featured)
}
