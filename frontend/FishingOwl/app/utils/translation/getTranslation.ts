import { LanguageCode } from "@/app/constants/language";
import { capitalizeText } from "../capitalizeText";
import { translations } from "./translations";

export const getTranslation = (
  key: keyof typeof translations.pl | keyof typeof translations.en,
  language: LanguageCode,
  capitalize: boolean = true
) => {
  let translation = translations[language][key] as string
  translation = capitalize 
    ? capitalizeText(translation) 
    : translation
  
  return translation
}
