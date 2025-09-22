import Script from 'next/script'
import { useEffect } from 'react'
import { useRouter } from 'next/router'
export default function Analytics() {
  const provider = process.env.NEXT_PUBLIC_ANALYTICS_PROVIDER
  const gaId = process.env.NEXT_PUBLIC_GA_ID
  const plausibleDomain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN
  const router = useRouter()
  useEffect(() => {
    if (provider === 'ga4' && gaId) {
      const handleRouteChange = (url: string) => { /* @ts-ignore */ window.gtag && window.gtag('event', 'page_view', { page_path: url }) }
      router.events.on('routeChangeComplete', handleRouteChange)
      return () => { router.events.off('routeChangeComplete', handleRouteChange) }
    }
  }, [router, provider, gaId])
  if (provider === 'ga4' && gaId) {
    return (<>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
      <Script id="ga-init" strategy="afterInteractive">{`
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', '${gaId}', { page_path: window.location.pathname });
      `}</Script>
    </>)
  }
  if (provider === 'plausible' && plausibleDomain) {
    return (<Script async defer data-domain={plausibleDomain} src="https://plausible.io/js/plausible.js" />)
  }
  return null
}
