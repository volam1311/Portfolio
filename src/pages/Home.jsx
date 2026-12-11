import { getHome, getSite, getFeaturedProjects } from '../lib/content'
import Container from '../components/ui/Container'
import HeroSection from '../components/home/HeroSection'
import FeaturedProjects from '../components/home/FeaturedProjects'
import SkillsSection from '../components/home/SkillsSection'

export default function Home() {
  const { hero, skillsSection, skills } = getHome()
  const { name } = getSite()

  return (
    <Container className="pb-16 pt-8 sm:pt-12 md:pb-20">
      <title>{`${name} | Data & Software Engineer`}</title>
      <HeroSection hero={hero} />
      <FeaturedProjects projects={getFeaturedProjects()} />
      <SkillsSection section={skillsSection} skills={skills} />
    </Container>
  )
}
