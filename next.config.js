// next.config.js
module.exports = {
    reactStrictMode: true,
    // If using next-translate, you might not need extra i18n config here,
    // but if using built-in Next.js i18n, then:
    i18n: {
      locales: ['en', 'ja'],
      defaultLocale: 'en'
    }
  }