// pages/_document.tsx
import { Html, Head, Main, NextScript } from 'next/document'
import { Analytics } from "@vercel/analytics/next"

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        {/* Favicon link */}
        <link rel="icon" type="image/png" href="/favicon.png" sizes="32x32" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Caveat:wght@600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Sora:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </Head>
      <body>
        <Main />
        <NextScript />
        <Analytics />
      </body>
    </Html>
  )
}

