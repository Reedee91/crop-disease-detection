
import React, { createContext, useContext, useState, useEffect } from "react";

const LanguageContext = createContext();

const translations = {
  en: {
    dashboard: "Dashboard",
    home: "Home",
    upload: "Upload Image",
    history: "Detection History",
    profile: "Profile",
    settings: "Settings",
    logout: "Logout",
    language: "Language",
    english: "English",
    bangla: "বাংলা",
    welcome: "Welcome",
    totalDetections: "Total Detections",
    availableCrops: "Available Crops",
    recentDetections: "Recent Detections",
    save: "Save",
    cancel: "Cancel",
  },

  bn: {
    dashboard: "ড্যাশবোর্ড",
    home: "হোম",
    upload: "ছবি আপলোড",
    history: "রোগ শনাক্তকরণের ইতিহাস",
    profile: "প্রোফাইল",
    settings: "সেটিংস",
    logout: "লগআউট",
    language: "ভাষা",
    english: "English",
    bangla: "বাংলা",
    welcome: "স্বাগতম",
    totalDetections: "মোট শনাক্তকরণ",
    availableCrops: "উপলব্ধ ফসল",
    recentDetections: "সাম্প্রতিক শনাক্তকরণ",
    save: "সংরক্ষণ করুন",
    cancel: "বাতিল",
  },
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(
    localStorage.getItem("language") || "en"
  );

  useEffect(() => {
    localStorage.setItem("language", language);
  }, [language]);

  const t = (key) => translations[language]?.[key] || key;

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
