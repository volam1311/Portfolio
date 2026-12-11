import Container from '../components/ui/Container'
import PageHero from '../components/ui/PageHero'
import Button from '../components/ui/Button'
import { getSite } from '../lib/content'

export default function NotFound() {
  const { name } = getSite()

  return (
    <Container className="pb-16 md:pb-20">
      <title>{`Page not found | ${name}`}</title>
      <PageHero
        label="404"
        title="Page not found"
        description="The page you're looking for doesn't exist or has moved."
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <Button to="/">Back home</Button>
          <Button to="/projects" variant="secondary">See projects</Button>
        </div>
      </PageHero>
    </Container>
  )
}
