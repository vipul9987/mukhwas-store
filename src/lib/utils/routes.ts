export function slugOf(entry: { id: string; slug?: string }) {
  return entry.slug ?? entry.id;
}

export const productPath = (entry: { id: string; slug?: string }) => `/products/${encodeURIComponent(slugOf(entry))}/`;
export const collectionPath = (entry: { id: string; slug?: string }) => `/collections/${encodeURIComponent(slugOf(entry))}/`;
export const articlePath = (slug: string) => `/blog/${encodeURIComponent(slug)}/`;

export const infoPages = {
  "about-us": { title: "About Us", description: "Explore the after-meal ritual behind our mukhwas, seed blends and tasting sets." },
  "contact-us": { title: "Contact Us", description: "Find contact information for product, gifting and order enquiries." },
  "shipping-policy": { title: "Shipping Policy", description: "Read the storefront’s shipping and delivery information." },
  "return-refund-policy": { title: "Return & Refund Policy", description: "Read the storefront’s return and refund policy." },
  "privacy-policy": { title: "Privacy Policy", description: "Read the storefront’s privacy policy and data handling information." },
  "terms-and-conditions": { title: "Terms & Conditions", description: "Read the terms and conditions that apply to this storefront." }
} as const;
