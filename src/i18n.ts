import i18n from "i18next";
import frenchAuth from "./locales/fr/frAuth.json";
import englishAuth from "./locales/eng/engAuth.json";
import { initReactI18next } from "react-i18next";

const resources = {
  fr: {
    auth: frenchAuth,
  },
  eng: {
    auth: englishAuth,
  },
} as const;

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'fr',
    fallbackLng: 'fr',
    ns: ['auth', 'register'],
    defaultNS: 'auth',
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
