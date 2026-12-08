import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
  en: {
    translation: {
      min: "Min",
      max: "Max",
      Riyadh: "Riyadh",
      "scattered clouds": "scattered clouds", // لإضافة ترجمة وصف الطقس
    },
  },
  ar: {
    translation: {
      min: "الصغرى",
      max: "الكبرى",
      Riyadh: "الرياض",
      "scattered clouds": "غيوم متفرقة",
    },
  },
};

i18n.use(initReactI18next).init({
  resources,
  lng: "en",
  fallbackLng: "en", // لغة احتياطية في حال عدم وجود ترجمة لكلمة ما
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
