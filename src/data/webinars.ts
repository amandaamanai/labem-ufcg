import type { EventDetails } from './events'
import type { Photo } from './site'

export interface Webinar extends EventDetails {
  slug: string
  subtitle: string
  heroTitle: [string, string]
  artwork?: Photo
  displayDate: string
  times: { place: string; hours: string }[]
  featuredUntil: string
  speaker: {
    name: string
    initials: string
    role: string
    area: string
    bio: string[]
    photo: Photo
    milestones: { period: string; label: string }[]
  }
  about: string[]
  audience: string
  topics: { icon: 'briefcase' | 'trophy' | 'settings'; title: string; description: string }[]
  organizer: { name: string; logo?: string }
  supporters: { name: string; logo?: string }[]
  questions: { question: string; answer: string }[]
}

const directory = 'eventos/webinar-yamaha/'
const timezone = 'America/Sao_Paulo'
const displayDate = '10 de dezembro de 2026'
const speaker = 'Johanes Skyler'
const audience = 'Estudantes de graduação da UFCG e de outras instituições de ensino superior, especialmente das áreas de Engenharia, interessados em estágio e na atuação profissional na indústria.'
const slug = 'da-ufcg-a-yamaha'
const startsAt = '2026-12-10T19:00:00-03:00'

export const webinars: Webinar[] = [{
  slug,
  active: true,
  registration: 'aberta',
  title: 'Da UFCG à Yamaha',
  heroTitle: ['Da UFCG', 'à Yamaha'],
  artwork: { file: directory + 'arte-principal.webp', alt: 'Arte oficial de divulgação do webinar Da UFCG à Yamaha' },
  subtitle: 'Estágio, Desafios e Experiências na Engenharia',
  description: 'Conheça a trajetória de Johanes Skyler, engenheiro mecânico formado pela UFCG e Especialista Industrial Jr. na Yamaha Motor.',
  banner: { file: directory + 'banner.webp', alt: 'Banner oficial do webinar Da UFCG à Yamaha' },
  startsAt,
  endsAt: '2026-12-10T20:00:00-03:00',
  timeZone: timezone,
  displayDate,
  times: [{ place: 'Brasília', hours: '19h às 20h' }, { place: 'Manaus', hours: '18h às 19h' }],
  format: 'Webinar on-line',
  location: 'Google Meet',
  speaker: {
    name: speaker,
    initials: 'JS',
    role: 'Especialista Industrial Jr.',
    area: 'Setor de Solda e Estamparia · Yamaha Motor',
    photo: { file: directory + 'palestrante.webp', alt: 'Retrato de Johanes Skyler' },
    bio: [
      'Graduado em Engenharia Mecânica pela UFCG em 2025, Johanes começou na Yamaha Motor como estagiário em julho de 2024. Depois atuou como Analista Industrial Jr. e, em maio de 2026, tornou-se Especialista Industrial Jr. no setor de Solda e Estamparia.',
      'Sua atuação envolve processos industriais, melhoria contínua e desenvolvimento de soluções para a produção. No webinar, ele vai compartilhar o que aprendeu no estágio e no chão de fábrica.',
    ],
    milestones: [
      { period: 'Jul. de 2024 a fev. de 2025', label: 'Estagiário · Yamaha Motor' },
      { period: '2025', label: 'Graduação em Engenharia Mecânica · UFCG' },
      { period: 'Até maio de 2026', label: 'Analista Industrial Jr. · Yamaha Motor' },
      { period: 'Desde maio de 2026', label: 'Especialista Industrial Jr. · Solda e Estamparia' },
    ],
  },
  about: [
    'O que muda quando o aprendizado da universidade chega ao chão de fábrica? O LABEM promove este encontro para aproximar a formação acadêmica do trabalho na indústria.',
    'Johanes Skyler vai contar como ingressou na Yamaha Motor, quais desafios encontrou durante o estágio e como aplica a engenharia no dia a dia da produção.',
  ],
  audience,
  topics: [
    { icon: 'briefcase', title: 'Estágio', description: 'O ingresso na indústria, a experiência de estágio e os primeiros passos da carreira.' },
    { icon: 'trophy', title: 'Desafios', description: 'O que muda na passagem da universidade para o ambiente industrial.' },
    { icon: 'settings', title: 'Experiências', description: 'Processos industriais e aplicação da engenharia no chão de fábrica.' },
  ],
  organizer: { name: 'Laboratório de Engenharia da Motocicleta (LABEM)', logo: directory + 'labem.webp' },
  supporters: [
    { name: 'Yamaha', logo: directory + 'yamaha.webp' },
    { name: 'Universidade Federal de Campina Grande (UFCG)', logo: directory + 'ufcg.webp' },
    { name: 'Centro de Ciências e Tecnologia (CCT)', logo: directory + 'cct.webp' },
    { name: 'Unidade Acadêmica de Engenharia Mecânica (UAEM)', logo: directory + 'uaem.webp' },
  ],
  form: { externalUrl: 'https://forms.gle/jyghbhheDKzvWwVb6' },
  featured: true,
  featuredUntil: startsAt,
  countdown: true,
  calendar: true,
  notice: {
    active: true,
    text: 'Inscrições abertas | Webinar Da UFCG à Yamaha — 10 de dezembro.',
    href: 'eventos/' + slug + '/',
    color: 'red',
    startsAt: '2026-12-02T00:00:00-03:00',
    endsAt: startsAt,
    priority: 20,
  },
  sharing: {
    title: 'Da UFCG à Yamaha — Webinar LABEM',
    description: 'Estágio, desafios e experiências na Engenharia. Participe do webinar com Johanes Skyler, Especialista Industrial Jr. na Yamaha Motor.',
    image: directory + 'compartilhamento.jpg',
  },
  questions: [
    { question: 'Quando será realizado o webinar?', answer: 'Em ' + displayDate + ', das 19h às 20h em Brasília e das 18h às 19h em Manaus.' },
    { question: 'Qual será a modalidade?', answer: 'O encontro será on-line, pelo Google Meet.' },
    { question: 'Quem pode participar?', answer: audience },
    { question: 'Como realizar a inscrição?', answer: 'Use um dos botões de inscrição desta página para abrir e preencher o formulário oficial.' },
  ],
}]

export function webinarPath(webinar: Webinar) {
  return 'eventos/' + webinar.slug + '/'
}
