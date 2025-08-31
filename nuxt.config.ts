// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  modules: [
    "@nuxt/image",
    "@nuxtjs/i18n",
    "vuetify-nuxt-module",
    "@nuxtjs/tailwindcss",
    "@vueuse/nuxt",
  ],
  css: ["~/assets/css/tailwind.css"],
  i18n: {
    defaultLocale: "en",
    locales: [
      {
        code: "en",
        name: "English",
        file: "en-US.ts",
      },
      {
        code: "ar",
        name: "Arabic",
        file: "ar-SA.ts",
      },
      //
    ],
  },
});
