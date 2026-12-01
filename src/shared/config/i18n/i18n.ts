import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import enAuth from "./eng/auth";
import ruAuth from "./ru/auth";
import uzAuth from "./uz/auth";

i18n.use(initReactI18next).init({
  resources: {
    en: { auth: enAuth },
    ru: { auth: ruAuth },
    uz: { auth: uzAuth },
  },
  lng: localStorage.getItem("pdp_lang") || "en",
  fallbackLng: "en",
  defaultNS: "auth",
  ns: ["auth"],
  interpolation: { escapeValue: false },
});

export default i18n;
