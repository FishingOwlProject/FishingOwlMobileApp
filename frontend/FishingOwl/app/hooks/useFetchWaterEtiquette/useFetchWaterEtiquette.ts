import { WaterEtiquetteResponse } from "@/app/api/waterEtiquette"
import { useFetchQuery } from "../useFetchQuery/useFetchQuery"
import { useLanguage } from "../useLanguage/useLanguage"

export const useFetchWaterEtiquette = () => {
  const { language } = useLanguage()

  const { data } = useFetchQuery<WaterEtiquetteResponse>({
    endpoint: "waterEtiquette",
    localStorageId: "waterEtiquette",
    language,
  })

  return { data }
}