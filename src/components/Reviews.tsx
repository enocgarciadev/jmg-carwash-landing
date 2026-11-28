import { Star } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { LINKS } from '@/lib/links'
import { useLanguage } from '../i18n/useLanguage'
import type { TranslationKey } from '../i18n/messages'

const reviews: { quote: TranslationKey; author: TranslationKey }[] = [
  { quote: 'reviews.quote1', author: 'reviews.author1' },
  { quote: 'reviews.quote2', author: 'reviews.author2' },
  { quote: 'reviews.quote3', author: 'reviews.author3' },
]

function Stars({ className }: { className: string }) {
  return (
    <span className="flex gap-0.5" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((n) => (
        <Star key={n} className={className} fill="currentColor" strokeWidth={0} />
      ))}
    </span>
  )
}

export default function Reviews() {
  const { t } = useLanguage()
  const language = t('reviews.language')

  return (
    <section id="reviews" className="py-16 md:py-28 bg-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-text-light mb-6">
            {t('reviews.title')}
          </h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 text-text-light">
            <Stars className="w-6 h-6 text-accent-bright" />
            <p className="text-lg">
              <span className="sr-only">{t('reviews.ratingLabel')}. </span>
              <span className="text-2xl font-bold">{t('reviews.rating')}</span>
              <span aria-hidden="true"> ★</span> · {t('reviews.count')}
            </p>
          </div>
          <div className="w-[60px] h-[5px] bg-accent-bright mx-auto mt-6" />
        </div>

        <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map(({ quote, author }) => (
            <li key={quote}>
              <Card className="h-full rounded-2xl ring-0 p-0 gap-0">
                <CardContent className="p-6 flex flex-col h-full">
                  <Stars className="w-4 h-4 text-accent-bright mb-4" />
                  <blockquote className="text-primary text-base leading-relaxed flex-1">
                    <p lang="es">“{t(quote)}”</p>
                  </blockquote>
                  <p className="mt-4 text-sm text-text-muted">
                    <span className="font-semibold text-primary">{t(author)}</span>
                    {' · Google'}
                    {language && <span> {language}</span>}
                  </p>
                </CardContent>
              </Card>
            </li>
          ))}
        </ul>

        <div className="flex flex-col sm:flex-row gap-3 justify-center mt-10">
          <Button
            variant="secondary"
            size="lg"
            asChild
            className="px-7 py-4 h-auto text-base font-semibold rounded-xl"
          >
            <a href={LINKS.mapsListing} target="_blank" rel="noopener noreferrer">
              {t('reviews.see')}
            </a>
          </Button>
          <Button
            variant="outline"
            size="lg"
            asChild
            className="px-7 py-4 h-auto text-base font-semibold rounded-xl bg-transparent border-text-light/40 text-text-light hover:bg-text-light/10 hover:text-text-light dark:bg-transparent"
          >
            <a href={LINKS.mapsListing} target="_blank" rel="noopener noreferrer">
              {t('reviews.leave')}
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
