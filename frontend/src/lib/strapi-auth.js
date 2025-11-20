const API_BASE_URL = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';

export const strapiAuth = {
  async login(email, password) {
    const response = await fetch(`${API_BASE_URL}/api/auth/local`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        identifier: email,
        password,
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error?.message || 'Authentication failed');
    }

    return response.json();
  },

  async logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },

  getToken() {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('token');
    }
    return null;
  },

  getUser() {
    if (typeof window !== 'undefined') {
      const user = localStorage.getItem('user');
      return user ? JSON.parse(user) : null;
    }
    return null;
  },

  isAuthenticated() {
    return !!this.getToken();
  },

  async updateHero(heroId, data) {
    const token = this.getToken();
    const response = await fetch(`${API_BASE_URL}/api/heros/${heroId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ data }),
    });

    if (!response.ok) throw new Error('Failed to update hero');
    return response.json();
  },

  async updateAbout(aboutId, data) {
    const token = this.getToken();
    const response = await fetch(`${API_BASE_URL}/api/abouts/${aboutId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ data }),
    });

    if (!response.ok) throw new Error('Failed to update about');
    return response.json();
  },

  async createTestimonial(data) {
    const token = this.getToken();
    const response = await fetch(`${API_BASE_URL}/api/testimonials`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ data }),
    });

    if (!response.ok) throw new Error('Failed to create testimonial');
    return response.json();
  },

  async updateTestimonial(testimonialId, data) {
    const token = this.getToken();
    const response = await fetch(`${API_BASE_URL}/api/testimonials/${testimonialId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ data }),
    });

    if (!response.ok) throw new Error('Failed to update testimonial');
    return response.json();
  },

  async deleteTestimonial(testimonialId) {
    const token = this.getToken();
    const response = await fetch(`${API_BASE_URL}/api/testimonials/${testimonialId}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) throw new Error('Failed to delete testimonial');
    return response.json();
  },

  async createFAQ(data) {
    const token = this.getToken();
    const response = await fetch(`${API_BASE_URL}/api/faqs`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ data }),
    });

    if (!response.ok) throw new Error('Failed to create FAQ');
    return response.json();
  },

  async updateFAQ(faqId, data) {
    const token = this.getToken();
    const response = await fetch(`${API_BASE_URL}/api/faqs/${faqId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ data }),
    });

    if (!response.ok) throw new Error('Failed to update FAQ');
    return response.json();
  },

  async deleteFAQ(faqId) {
    const token = this.getToken();
    const response = await fetch(`${API_BASE_URL}/api/faqs/${faqId}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) throw new Error('Failed to delete FAQ');
    return response.json();
  },
};
