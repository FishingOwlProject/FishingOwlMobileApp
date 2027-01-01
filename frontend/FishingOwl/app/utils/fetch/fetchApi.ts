import { getBaseApiUrl } from "@/app/utils/getBaseApiUrl";

export const fetchApi = async (endpoint: string) => {
  const apiBaseUrl = getBaseApiUrl();
  const url = `${apiBaseUrl}/${endpoint}`;
  
  const response = await fetch(url)

    if (!response.ok) {
      const errorBody = await response.text();

      throw new Error(
        `Request failed with status ${response.status}: ${errorBody}`
      );
    }

  const json = await response.json()

  return json
} 