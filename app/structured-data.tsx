export function StructuredData() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "GODCHOSEN",
    "description": "Premium gaming gear for competitive gamers. High-quality gaming keyboards, mice, and accessories designed for esports professionals.",
    "url": "https://godchosen.store",
    "logo": "https://godchosen.store/logo2.png",
    "sameAs": [
      "https://godchosen.store"
    ],
    "contactPoint": {
      "@type": "ContactPoint",
      "contactType": "customer service",
      "url": "https://godchosen.store",
      "telephone": "+840586666388",
      "email": "contact@godchosen.store"
    },
    "address": {
      "@type": "PostalAddress",
      "addressCountry": "US"
    },
    "foundingDate": "2024",
    "slogan": "Gaming gear for competitive gamers"
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}

