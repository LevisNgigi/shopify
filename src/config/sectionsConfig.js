/**
 * Page sections config — SaaS / Shopify-style content driving.
 * Mirrors how a CMS or Shopify theme would store section order and settings.
 * Sections can be reordered, toggled, or have settings changed without touching JSX.
 */

const IMAGES = {
  bowl: '/main-meal-bowl.png',
  dogWithBag: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=800&q=80',
  dogsEating: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=800&q=80',
  kibble: 'https://images.unsplash.com/photo-1605460375642-7fcbf32c2f8c?w=800&q=80',
}

export const sections = [
  {
    type: 'featureHighlights',
    props: {
      title: 'What makes us different',
      subtitle: 'makes them stronger',
      centerImageSrc: IMAGES.bowl,
      centerImageAlt: 'Dog food bowl with fresh ingredients and kibble',
      features: [
        {
          icon: 'realFood',
          iconBg: 'none',
          label: 'Real Food',
          description: 'Wholesome recipes for dogs with real meat and veggies.',
        },
        {
          icon: 'premiumIngredient',
          iconBg: 'none',
          label: 'Premium Ingredient',
          description: 'Elevating pet care with unmatched safety and quality.',
        },
        {
          icon: 'madeFresh',
          iconBg: 'none',
          label: 'Made Fresh',
          description: 'We prioritize maintaining the integrity of whole foods and nutrition.',
        },
        {
          icon: 'vetDeveloped',
          iconBg: 'none',
          label: 'Vet Developed',
          description: 'We raise the bar for dog nutrition, surpassing industry expectations.',
        },
      ],
      ctaButton: {
        text: "Get your dog's healthy meal today!",
        href: '#',
      },
      paymentInfo: {
        guaranteeText: '30-day money back guarantee',
        paymentLogos: ['Visa', 'Mastercard', 'American Express', 'Discover'],
      },
      paymentMethodsImage: '/payment-methods.svg',
    },
  },
  {
    type: 'split',
    props: {
      title: 'Nutrition is the foundation for longer, healthier lives in dogs.',
      description:
        "Invest in your dog's future with our scientifically formulated superfood-powered supplements. Give them the nutrition they deserve and watch them thrive with vitality, energy, and the joy of a longer, healthier life.",
      stats: [
        {
          percentage: '97%',
          text: 'Dogs choose our dog food over leading brands because of its real functional ingredients and delicious flavor.',
        },
        {
          percentage: '84%',
          text: 'Our dog food provides superior nutrition and a patented probiotic for optimal nutrient absorption.',
        },
        {
          percentage: '92%',
          text: "Our dog food's high protein and fat digestibility contribute to ideal stool quality.",
        },
      ],
      ctaButton: {
        text: "Give your furry friend the gift of wholesome nutrition",
        href: '#',
      },
      image: {
        src: '/dog-food-bag.png',
        alt: 'Happy Dog Bites dog food bag with a dog',
      },
      reverse: false,
      grayBackground: true,
      muted: true,
    },
  },
  {
    type: 'split',
    props: {
      title: 'Improve overall gastrointestinal health for better nutrient absorption',
      description:
        "Through rigorous scientific studies and consultations with veterinarians, we have created a breakthrough formula exclusively tailored to combat the health challenges prevalent in dogs. A staggering 91% of our customers have reported significant improvements in their dogs' health after incorporating our product into their diet.",
      image: {
        src: '/dogs-eating.gif',
        alt: 'Two dogs eating from bowls with Happy Dog Bites',
        fallbackSrc: IMAGES.dogsEating,
      },
      reverse: true,
    },
  },
  {
    type: 'split',
    props: {
      title: 'Prebiotics nourish the beneficial gut bacteria, supporting digestive health',
      description:
        'Our dog food formula contains carefully selected prebiotics that work in harmony with the gut microbiota, providing the necessary nutrients for the growth and maintenance of beneficial bacteria, ultimately supporting digestive health.',
      image: {
        src: '/prebiotics-kibble.png',
        alt: 'Close-up of premium dog kibble',
      },
      reverse: false,
    },
  },
]
