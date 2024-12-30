//pages/results.js

import { useSession } from 'next-auth/react'
import useTranslation from 'next-translate/useTranslation'

export async function getStaticProps({ locale }) {
  const common = (await import(`../locales/${locale}/common.json`)).default
  return {
    props: {
      __lang: locale,
      _ns: { common }
    }
  }
}

export default function ResultsPage() {
  const { t } = useTranslation('common')
  const { data: session } = useSession()

  if (!session && typeof window !== 'undefined') {
    window.location.href = '/'
    return null
  }

  return (
    <main>
      <h1>{t('resultsTitle')}</h1>
      <p>{t('resultsDescription')}</p>
      {/* Add logic to display past interview feedback */}
      <ul>
        <li>Feedback item 1</li>
        <li>Feedback item 2</li>
      </ul>
    </main>
  )
}