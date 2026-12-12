import { HomeStory } from '@/components/home-story'
import { getProjects } from '@/lib/content'

export const metadata = { title: 'Interactive portfolio', robots: { index: false } }

export default function InteractivePortfolio() {
  return <HomeStory projects={getProjects()} />
}
