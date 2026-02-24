import { getIcon } from '../icons'

/**
 * FeatureHighlightsSection — Shopify-style section component
 * Renders a hero-style block with feature grid, CTA, and trust elements.
 * Mirrors Shopify section settings: title, features[], ctaButton, paymentInfo.
 */
export function FeatureHighlightsSection({
  title,
  subtitle,
  features = [],
  ctaButton = {},
  paymentInfo = {},
  centerImageSrc,
  centerImageAlt = '',
  paymentMethodsImage,
}) {
  const { text: ctaText, href: ctaHref = '#' } = ctaButton
  const { guaranteeText = '', paymentLogos = [] } = paymentInfo
  const showPaymentImage = Boolean(paymentMethodsImage)
  const showPaymentLogos = !showPaymentImage && paymentLogos.length > 0

  return (
    <section className="py-10 md:py-12" aria-labelledby="feature-highlights-heading">
      <div className="mx-auto max-w-5xl px-6 md:px-8">
        <header className="text-center">
          <h2
            id="feature-highlights-heading"
            className="text-2xl font-bold tracking-tight text-gray-900 md:text-3xl"
          >
            {title}
          </h2>
          {subtitle && (
            <p className="mt-1 text-2xl font-bold tracking-tight text-gray-900 md:text-3xl" aria-hidden>
              {subtitle}
            </p>
          )}
        </header>

        <div className="mt-6 grid gap-6 md:grid-cols-2 md:gap-8 lg:mt-8 lg:grid-cols-3 lg:items-center">
          <div className="flex flex-col justify-center gap-6 md:gap-8 lg:row-span-2">
            {features.slice(0, 2).map((feature, i) => (
              <FeatureBlock key={i} {...feature} />
            ))}
          </div>

          <div className="flex items-center justify-center md:col-span-2 lg:col-span-1 lg:row-span-2">
            <div className="relative aspect-square w-full max-w-[240px] overflow-hidden rounded-2xl bg-gray-100 md:max-w-[280px]">
              {centerImageSrc && (
                <img
                  src={centerImageSrc}
                  alt={centerImageAlt}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              )}
            </div>
          </div>

          <div className="flex flex-col justify-center gap-6 md:gap-8 md:col-span-2 lg:col-span-1 lg:row-span-2">
            {features.slice(2, 4).map((feature, i) => (
              <FeatureBlock key={i} {...feature} />
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center md:mt-10">
          {(ctaText || guaranteeText || showPaymentImage || showPaymentLogos) && (
            <div className="inline-flex min-w-0 flex-col items-stretch gap-2.5">
              {ctaText && (
                <a
                  href={ctaHref}
                  className="rounded-lg bg-[#EE6F4B] px-5 py-2.5 text-center text-sm font-semibold text-white shadow transition-all duration-200 hover:bg-[#d9623f] hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#EE6F4B] focus:ring-offset-2"
                >
                  {ctaText}
                </a>
              )}
              <div className="flex min-w-0 flex-wrap items-center justify-center gap-2 text-center">
                {guaranteeText && (
                  <p className="flex items-center justify-center gap-1.5 text-xs text-gray-500">
                    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0" aria-hidden>
                      <path d="M5.33801 1.59C4.38559 1.85248 3.43965 2.1379 2.50101 2.446C2.41529 2.47376 2.3391 2.52504 2.28111 2.59399C2.22312 2.66295 2.18567 2.7468 2.17301 2.836C1.61901 6.993 2.89901 10.026 4.42601 12.024C5.07252 12.8784 5.84341 13.6311 6.71301 14.257C7.05901 14.501 7.36501 14.677 7.60601 14.79C7.72601 14.847 7.82401 14.885 7.89901 14.908C7.93181 14.9195 7.96562 14.9279 8.00001 14.933C8.03398 14.9275 8.06743 14.9191 8.10001 14.908C8.17601 14.885 8.27401 14.847 8.39401 14.79C8.63401 14.677 8.94101 14.5 9.28701 14.257C10.1566 13.6311 10.9275 12.8784 11.574 12.024C13.101 10.027 14.381 6.993 13.827 2.836C13.8145 2.74676 13.777 2.66285 13.719 2.59388C13.661 2.52491 13.5848 2.47366 13.499 2.446C12.848 2.233 11.749 1.886 10.662 1.591C9.55201 1.29 8.53101 1.067 8.00001 1.067C7.47001 1.067 6.44801 1.29 5.33801 1.591V1.59ZM5.07201 0.56C6.15701 0.265 7.31001 0 8.00001 0C8.69001 0 9.84301 0.265 10.928 0.56C12.038 0.86 13.157 1.215 13.815 1.43C14.0901 1.52085 14.334 1.68747 14.5187 1.9107C14.7034 2.13394 14.8213 2.40474 14.859 2.692C15.455 7.169 14.072 10.487 12.394 12.682C11.6824 13.621 10.834 14.4479 9.87701 15.135C9.5461 15.3728 9.19549 15.5819 8.82901 15.76C8.54901 15.892 8.24801 16 8.00001 16C7.75201 16 7.45201 15.892 7.17101 15.76C6.80452 15.5819 6.45391 15.3728 6.12301 15.135C5.16603 14.4478 4.31759 13.621 3.60601 12.682C1.92801 10.487 0.545005 7.169 1.14101 2.692C1.17869 2.40474 1.29665 2.13394 1.48132 1.9107C1.666 1.68747 1.9099 1.52085 2.18501 1.43C3.1402 1.11681 4.10281 0.826725 5.07201 0.56Z" fill="#424153"/>
                      <path d="M10.8546 5.14687C10.9012 5.19331 10.9381 5.24849 10.9633 5.30923C10.9885 5.36998 11.0015 5.4351 11.0015 5.50087C11.0015 5.56663 10.9885 5.63175 10.9633 5.6925C10.9381 5.75324 10.9012 5.80842 10.8546 5.85487L7.85461 8.85487C7.80817 8.90143 7.75299 8.93837 7.69225 8.96358C7.6315 8.98878 7.56638 9.00176 7.50061 9.00176C7.43484 9.00176 7.36972 8.98878 7.30898 8.96358C7.24823 8.93837 7.19306 8.90143 7.14661 8.85487L5.64661 7.35487C5.60012 7.30838 5.56325 7.25319 5.53809 7.19245C5.51293 7.13171 5.49998 7.06661 5.49998 7.00087C5.49998 6.93512 5.51293 6.87002 5.53809 6.80928C5.56325 6.74854 5.60012 6.69335 5.64661 6.64687C5.6931 6.60038 5.74829 6.5635 5.80903 6.53834C5.86977 6.51318 5.93487 6.50023 6.00061 6.50023C6.06636 6.50023 6.13146 6.51318 6.1922 6.53834C6.25294 6.5635 6.30812 6.60038 6.35461 6.64687L7.50061 7.79387L10.1466 5.14687C10.1931 5.1003 10.2482 5.06336 10.309 5.03815C10.3697 5.01295 10.4348 4.99997 10.5006 4.99997C10.5664 4.99997 10.6315 5.01295 10.6922 5.03815C10.753 5.06336 10.8082 5.1003 10.8546 5.14687Z" fill="#424153"/>
                    </svg>
                    {guaranteeText}
                  </p>
                )}
                {(showPaymentImage || showPaymentLogos) && (
                  <div className="flex items-center justify-center" role="img" aria-label="Accepted payment methods">
                    {showPaymentImage ? (
                      <img
                        src={paymentMethodsImage}
                        alt="PayPal, Visa, Mastercard, American Express, Discover, Apple Pay, Google Pay"
                        className="h-5 w-auto max-w-[140px] shrink-0 object-contain"
                        loading="lazy"
                      />
                    ) : (
                      <div className="flex flex-wrap items-center justify-center gap-1.5">
                        {paymentLogos.map((logo, i) => (
                          <span
                            key={i}
                            className="rounded bg-gray-100 px-1.5 py-0.5 text-[10px] font-medium text-gray-600"
                          >
                            {logo}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

const iconBgClasses = {
  green: 'bg-green-100 text-green-700',
  orange: 'bg-amber-100 text-amber-700',
  blue: 'bg-sky-100 text-sky-700',
  pink: 'bg-pink-100 text-pink-700',
  none: '',
}

function FeatureBlock({ icon, iconBg = 'green', label, description }) {
  const Icon = typeof icon === 'string' ? getIcon(icon) : icon
  const bgClass = iconBgClasses[iconBg] ?? iconBgClasses.green
  const hasOwnBg = iconBg === 'none'
  return (
    <article className="flex gap-4">
      {Icon && (
        <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${hasOwnBg ? '' : bgClass}`} aria-hidden>
          <Icon />
        </span>
      )}
      <div className="max-w-content">
        <h3 className="font-bold text-gray-900">{label}</h3>
        <p className="mt-1 text-sm text-gray-600">{description}</p>
      </div>
    </article>
  )
}
