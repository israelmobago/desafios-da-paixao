'use client'

import NextTopLoader from 'nextjs-toploader'

export function ProgressBar() {
  return (
    <NextTopLoader
      color="#8250df"
      height={3}
      showSpinner={false}
      shadow={false}
    />
  )
}
