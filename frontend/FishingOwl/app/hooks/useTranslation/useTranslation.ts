import { getTranslation } from "@/app/utils/translation/getTranslation";
import { useLanguage } from "../useLanguage/useLanguage";

type TranslationKey = Parameters<typeof getTranslation>[0];

export function useTranslation() {
  const { languageCode } = useLanguage();
  const t = (key: TranslationKey) => getTranslation(key, languageCode);

  return { t, languageCode };
}