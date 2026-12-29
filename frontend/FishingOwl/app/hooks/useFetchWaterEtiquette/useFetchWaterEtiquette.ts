import { WaterEtiquetteResponse } from "@/app/api/waterEtiquette"
import { useFetchQuery } from "../useFetchQuery/useFetchQuery"
import { useLanguage } from "../useLanguage/useLanguage"

export const useFetchWaterEtiquette = () => {
  const { language } = useLanguage()

  const { data } = useFetchQuery<WaterEtiquetteResponse>({
    endpoint: "ecoTips",
    localStorageId: "waterEqiguette",
    language,
  })

  return { data }
}