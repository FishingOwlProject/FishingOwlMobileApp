export type FishGetResponse = {
  id: number;
  latinName: string;
  isInvasive: boolean;
  minProtectionLength: number | null;
  maxProtectionLength: number | null;
  image: string;
  language: string;
  name: string;
  family: string;
  habitatType: string;
  description: string;
  isPublished: boolean;
};