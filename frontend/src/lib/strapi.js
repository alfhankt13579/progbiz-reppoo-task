const API_BASE_URL =
  process.env.NEXT_PUBLIC_STRAPI_URL || "http://localhost:1337";

export const strapiAPI = {
  async fetchHero() {
    const response = await fetch(`${API_BASE_URL}/api/hero?populate=*`);
    if (!response.ok) throw new Error("Failed to fetch hero");
    const data = await response.json();
    return data.data;
  },

  async fetchAbout() {
    const response = await fetch(`${API_BASE_URL}/api/about?populate=*`);
    if (!response.ok) throw new Error("Failed to fetch about");
    const data = await response.json();
    return data.data;
  },

  async fetchTestimonials() {
    const response = await fetch(`${API_BASE_URL}/api/testimonials?populate=*`);
    if (!response.ok) throw new Error("Failed to fetch testimonials");
    const data = await response.json();
    return data.data;
  },

  async fetchFAQs() {
    const response = await fetch(
      `${API_BASE_URL}/api/faqs?populate=*&sort=order:asc`
    );
    if (!response.ok) throw new Error("Failed to fetch FAQs");
    const data = await response.json();
    return data.data;
  },

  async fetchGlobal() {
    const response = await fetch(`${API_BASE_URL}/api/global?populate=*`);
    if (!response.ok) throw new Error("Failed to fetch global");
    const data = await response.json();
    return data.data;
  },

  async fetchLandingPageContent() {
    const [hero, about, testimonials, faqs, global] = await Promise.all([
      this.fetchHero(),
      this.fetchAbout(),
      this.fetchTestimonials(),
      this.fetchFAQs(),
      this.fetchGlobal(),
    ]);

    return { hero, about, testimonials, faqs, global };
  },

  getImageUrl(image) {
    if (!image) return null;
    if (typeof image === "string") return image;
    if (image.url) return `${API_BASE_URL}${image.url}`;
    return null;
  },
};
