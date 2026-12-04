export function getOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    "name": "LankaVoyage",
    "url": "https://lankavoyage.com",
    "logo": "https://lankavoyage.com/logo.png",
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+94-77-123-4567",
      "contactType": "customer service",
      "areaServed": "LK",
      "availableLanguage": ["en", "si", "ru", "zh", "de", "fr"]
    },
    "sameAs": [
      "https://facebook.com/lankavoyage",
      "https://instagram.com/lankavoyage",
      "https://twitter.com/lankavoyage"
    ]
  };
}

export function getWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "LankaVoyage",
    "url": "https://lankavoyage.com",
    "potentialAction": {
      "@type": "SearchAction",
      "target": "https://lankavoyage.com/search?q={search_term_string}",
      "query-input": "required name=search_term_string"
    }
  };
}
