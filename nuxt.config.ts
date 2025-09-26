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
  routeRules: {
    // Generated at build time for SEO purpose
    "/": { prerender: true },
    // Cached for 1 hour
    "/api/*": { cache: { maxAge: 60 * 60 } },
    // Redirection to avoid 404
    "/old-page": {
      redirect: { to: "/new-page", statusCode: 302 },
    },
    // ...
  },
  // imports: {
  //   dirs: [
  //     // Scan top-level composables
  //     "~/composables",
  //     // ... or scan composables nested one level deep with a specific name and file extension
  //     "~/composables/*/index.{ts,js,mjs,mts}",
  //     // ... or scan all composables within given directory
  //     "~/composables/**",
  //   ],
  // },
});
