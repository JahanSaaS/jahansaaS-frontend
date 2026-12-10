export const SITE_CONFIG = {
  companyName: 'JahanSaaS Solutions',
  tagline: 'Empowering Industries, Worldwide',
  productPortalUrl:
    import.meta.env.VITE_PRODUCT_PORTAL_URL?.trim() || 'https://app.jahansaas.com',
  teamMessageUrl:
    import.meta.env.VITE_TEAM_MESSAGE_URL?.trim() ||
    'https://wa.me/923181819605?text=Hello%20JahanSaaS%20Solutions%20Team%2C%20I%20would%20like%20to%20discuss%20a%20deployment.',
  email: 'jahansaas.official@gmail.com',
  phone: '+92 318 1819605',
  location: 'Haripur, Pakistan',
  githubUrl: 'https://github.com/JahanSaaS',
};
