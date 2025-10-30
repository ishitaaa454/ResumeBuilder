import React, { createContext, useContext, useState, useEffect } from "react";
import { ResumeData, ThemeColor } from "@/types/resume";

interface ResumeContextType {
  resumeData: ResumeData;
  updateResumeData: (data: Partial<ResumeData>) => void;
  resetResumeData: () => void;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  themeColor: ThemeColor;
  setThemeColor: (color: ThemeColor) => void;
}

const defaultResumeData: ResumeData = {
  personalInfo: {
    fullName: "",
    email: "",
    phone: "",
    location: "",
    website: "",
    linkedin: "",
    github: "",
    photo: "",
    tagline: "",
  },
  summary: "",
  experience: [],
  education: [],
  skills: [],
  languages: [],
  certifications: [],
  awards: [],
  volunteer: [],
  publications: [],
  references: [],
  designSettings: {
    accentColor: "hsl(182 78% 45%)",
    font: "Inter",
    logo: "",
  },
  sectionVisibility: {
    photo: true,
    tagline: true,
    summary: true,
    experience: true,
    education: true,
    skills: true,
    languages: true,
    certifications: true,
    awards: true,
    volunteer: true,
    publications: true,
    references: true,
  },
};

const ResumeContext = createContext<ResumeContextType | undefined>(undefined);

export function ResumeProvider({ children }: { children: React.ReactNode }) {
  const [resumeData, setResumeData] = useState<ResumeData>(() => {
    const saved = localStorage.getItem("resumeData");
    return saved ? JSON.parse(saved) : defaultResumeData;
  });
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem("isDarkMode");
    return saved ? JSON.parse(saved) : true;
  });
  const [themeColor, setThemeColor] = useState<ThemeColor>(() => {
    const saved = localStorage.getItem("themeColor");
    return saved ? JSON.parse(saved) : "slate";
  });

  useEffect(() => {
    localStorage.setItem("resumeData", JSON.stringify(resumeData));
  }, [resumeData]);

  useEffect(() => {
    localStorage.setItem("isDarkMode", JSON.stringify(isDarkMode));
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDarkMode]);

  useEffect(() => {
    localStorage.setItem("themeColor", JSON.stringify(themeColor));
  }, [themeColor]);

  const updateResumeData = (data: Partial<ResumeData>) => {
    setResumeData((prev) => ({ ...prev, ...data }));
  };

  const resetResumeData = () => {
    setResumeData(defaultResumeData);
  };

  const toggleDarkMode = () => {
    setIsDarkMode((prev) => !prev);
  };

  return (
    <ResumeContext.Provider
      value={{
        resumeData,
        updateResumeData,
        resetResumeData,
        isDarkMode,
        toggleDarkMode,
        themeColor,
        setThemeColor,
      }}
    >
      {children}
    </ResumeContext.Provider>
  );
}

export function useResume() {
  const context = useContext(ResumeContext);
  if (!context) {
    throw new Error("useResume must be used within ResumeProvider");
  }
  return context;
}
