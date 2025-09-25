// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  app: {
    pageTransition: { name: "slide-left", mode: "out-in" },
  },
  css: ["~/assets/css/main.css"],
  devtools: { enabled: false },
  modules: ["@nuxtjs/tailwindcss", "@nuxt/eslint"],
  tailwindcss: {
    viewer: { endpoint: "/_tailwind", exportViewer: true },
  },
});
