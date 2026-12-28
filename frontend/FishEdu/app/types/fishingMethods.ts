import type { LanguageCode } from "@/app/constants/language";

export type FishingMethodId = number;

export interface FishingMethodApiResponse {
  id: number;
  title: string;
  content: string;
  language: string;
  isPublished: boolean;
}

export type FishingMethodSummary = FishingMethodApiResponse;

export type FishingMethodsListResponse = FishingMethodSummary[];

export interface FishingMethodsRequestParams {
  language: LanguageCode;
  publicationStatus: string;
}

export interface FishingTechniqueApiResponse {
  id: number;
  title: string;
  content: string;
  language: string;
  isPublished: boolean;
  fishingMethodId: number;
}

export interface FishingMethodDetailsData
  extends FishingMethodApiResponse {
  techniques: FishingTechniqueApiResponse[];
}