import PageTransition from '../components/PageTransition'
import Hero from '../components/Hero'
import ButtonLink from '../components/Button'
import { images } from '../data/images'

export default function NotFound() {
  return (
    <PageTransition title="Page not found" image={images.forestPath}>
      <Hero
        image={images.forestPath}
        size="full"
        align="center"
        eyebrow="404"
        title={['This path leads', 'somewhere else.']}
        subtitle="The page you’re looking for has moved or no longer exists."
      >
        <ButtonLink to="/" variant="light" arrow>
          Return Home
        </ButtonLink>
        <ButtonLink to="/accommodation" variant="glass">
          View Stays
        </ButtonLink>
      </Hero>
    </PageTransition>
  )
}
