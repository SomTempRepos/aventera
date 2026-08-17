import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { Container } from '@/components/layout/Container'
import { buttonVariants } from '@/components/ui/Button'

export default function NotFoundPage() {
  return (
    <section className="flex min-h-[80vh] items-center py-32">
      <Container className="text-center">
        <p className="font-heading text-2xl text-crimson">404</p>
        <h1 className="mt-4 text-[40px] font-medium md:text-[56px]">
          This page wandered off.
        </h1>
        <p className="mx-auto mt-4 max-w-[480px] text-warm-grey">
          The page you're looking for doesn't exist, or has moved. Let's get
          you back on track.
        </p>
        <div className="mt-10 flex justify-center">
          <Link to="/" className={buttonVariants()}>
            <ArrowLeft size={16} />
            Back to homepage
          </Link>
        </div>
      </Container>
    </section>
  )
}
