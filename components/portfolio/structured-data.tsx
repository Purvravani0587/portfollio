// JSON-LD Structured Data — Google ને portfolio ની full info મળે
export function StructuredData() {
  const siteUrl = 'https://v0-portfolio-creation-c31fi0p27-purvravani0587s-projects.vercel.app'

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Ravani Purv',
    url: siteUrl,
    jobTitle: 'Flutter Developer',
    description:
      'Flutter Developer with 5+ years of experience building high-performance mobile apps for Android & iOS.',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Surat',
      addressRegion: 'Gujarat',
      addressCountry: 'IN',
    },
    telephone: '+91-7265986754',
    knowsAbout: [
      'Flutter',
      'Dart',
      'Firebase',
      'Supabase',
      'REST APIs',
      'Mobile App Development',
      'Android',
      'iOS',
      'Payment Gateways',
      'State Management',
    ],
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: 'Vidhyadeep University',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Surat',
        addressRegion: 'Gujarat',
        addressCountry: 'IN',
      },
    },
    sameAs: [
      // LinkedIn / GitHub links hoy to yahan add karo
    ],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  )
}
