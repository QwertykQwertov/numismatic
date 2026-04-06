export default defineNuxtConfig({
  devtools: { enabled: false },

  nitro: {
    server: {
      host: "0.0.0.0", // Чтобы был доступен извне
      port: 3001, // Принудительный порт
    },
  },

  telemetry: false,

  css: ["~/assets/css/main.css"],

  ssr: false,

  app: {
    baseURL: "/",

    head: {
      title: "Нумизматика Маркет | Коллекционные монеты и купюры",
      meta: [
        { charset: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        { name: "description", content: "Торговая площадка коллекционных монет и купюр" },
      ],
      link: [
        { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        { rel: "preconnect", href: "https://fonts.gstatic.com", crossorigin: true },
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap",
        },
      ],
    },
  },

  router: {
    options: {
      strict: false,
    },
  },

  compatibilityDate: "2024-04-03",
});
