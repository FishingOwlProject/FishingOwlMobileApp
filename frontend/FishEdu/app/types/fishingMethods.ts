import type { LanguageCode } from "@/app/constants/language";

export interface FishingMethodApiResponse {
  id: number;
  title: string;
  content: string;
  language: string;
  isPublished: boolean;
}

export interface FishingMethodSummary {
  id: number;
  name: string;
  description: string;
  image_url: string | null;
  sort_order: number;
}

export type FishingMethodsListResponse = FishingMethodSummary[];

export interface FishingMethodsRequestParams {
  language: LanguageCode;
  publicationStatus: string;
}

export interface FishingMethodDetailsData
  extends FishingMethodApiResponse {
  techniques: FishingTechniqueWithRigs[];
  rigs: FishingRigApiResponse[];
}

export interface FishingTechniqueApiResponse {
  id: number;
  title: string;
  content: string;
  language: string;
  isPublished: boolean;
}

export interface FishingTechniqueWithRigs
  extends FishingTechniqueApiResponse {
  rigs: FishingRigApiResponse[];
}

export interface FishingRigApiResponse {
  id: number;
  title: string;
  content: string;
  language: string;
  isPublished: boolean;
}