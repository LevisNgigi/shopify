import { useState } from 'react'

/**
 * SplitImageTextSection — Shopify-style section component
 * Two-column layout: text + optional stats on one side, image on the other.
 * Accepts `reverse` to swap columns (alternating layout for reading flow).
 * Mirrors Shopify section settings: title, description, image, stats[], ctaButton, reverse.
 */
export function SplitImageTextSection({
  title,
  description,
  image = {},
  stats = [],
  ctaButton = {},
  reverse = false,
  grayBackground = false,
  muted = false,
}) {
  const { src: imageSrc, alt: imageAlt = '', fallbackSrc } = image
  const { text: ctaText, href: ctaHref = '#' } = ctaButton
  const [currentSrc, setCurrentSrc] = useState(imageSrc)

  const sectionId = slugify(title ?? '')
  const contentWithId = (
    <div className="flex flex-col justify-center">
      <h2
        id={sectionId}
        className={
          muted
            ? 'text-xl font-semibold tracking-tight text-gray-600 md:text-2xl'
            : 'text-2xl font-bold tracking-tight text-gray-900 md:text-3xl'
        }
      >
        {title}
      </h2>
      {description && (
        <p className={muted ? 'mt-4 max-w-lg text-sm text-gray-500' : 'mt-4 max-w-lg text-gray-600'}>
          {description}
        </p>
      )}
      {stats.length > 0 && (
        <>
          <h3
            className={
              muted ? 'mt-6 text-xs font-semibold text-gray-500' : 'mt-6 text-base font-bold text-gray-900'
            }
          >
            Key Points:
          </h3>
          <ul className="mt-3 space-y-4" role="list">
            {stats.map((stat, i) => (
              <li key={i} className="flex gap-3">
                <span className="shrink-0 text-2xl font-bold text-[#EE6F4B] md:text-3xl">
                  {stat.percentage}
                </span>
                <span className={muted ? 'text-sm text-gray-500' : 'text-gray-600'}>{stat.text}</span>
              </li>
            ))}
          </ul>
        </>
      )}
      {ctaText && (
        <a
          href={ctaHref}
          className="mt-8 inline-block w-fit rounded-lg bg-[#EE6F4B] px-5 py-2.5 text-base font-semibold text-white shadow transition-all duration-200 hover:bg-[#d9623f] hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#EE6F4B] focus:ring-offset-2"
        >
          {ctaText}
        </a>
      )}
    </div>
  )

  const isGif = typeof currentSrc === 'string' && currentSrc.toLowerCase().endsWith('.gif')
  const imageBlock = currentSrc ? (
    <div className="relative overflow-hidden rounded-2xl bg-gray-100">
      <img
        src={currentSrc}
        alt={imageAlt}
        className="h-full w-full object-cover"
        loading={isGif ? 'eager' : 'lazy'}
        onError={() => {
          if (fallbackSrc && currentSrc !== fallbackSrc) setCurrentSrc(fallbackSrc)
        }}
      />
    </div>
  ) : null

  const order = reverse
    ? { first: imageBlock, second: contentWithId }
    : { first: contentWithId, second: imageBlock }

  return (
    <section
      className={`py-16 md:py-20 ${grayBackground ? (muted ? 'bg-gray-50' : 'bg-gray-100') : ''}`}
      aria-labelledby={sectionId}
    >
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        <div className="grid gap-10 md:grid-cols-2 md:items-center md:gap-12">
          <div>{order.first}</div>
          <div>{order.second}</div>
        </div>
      </div>
    </section>
  )
}

function slugify(s) {
  return s.replace(/\s+/g, '-').toLowerCase().replace(/[^a-z0-9-]/g, '')
}
