
import { getTranslation } from "@/app/utils/translation/getTranslation";
import { useLanguage } from "@/app/hooks/useLanguage/useLanguage";

import FishDetailSection from "./FishDetailSection";

type Props = {
  minProtectionLength: number | null;
  maxProtectionLength: number | null;
};

export default function FishProtectionInfo({
  minProtectionLength,
  maxProtectionLength,
}: Props) {
  const { languageCode } = useLanguage();

  const protectionNone = getTranslation(
    "fishDetails.protectionLength.none",
    languageCode
  );

  const minLength =
    minProtectionLength != null
      ? `${minProtectionLength} cm`
      : protectionNone;

  const maxLength =
    maxProtectionLength != null
      ? `${maxProtectionLength} cm`
      : protectionNone;

  return (
    <FishDetailSection
      title={getTranslation(
        "fishDetails.protectionInPoland",
        languageCode
      )}
      icon="shield-checkmark-outline"
    >
      {[
        `${getTranslation(
          "fishDetails.minProtectionLength",
          languageCode
        )}: ${minLength}`,
        `${getTranslation(
          "fishDetails.maxProtectionLength",
          languageCode
        )}: ${maxLength}`,
      ]}
    </FishDetailSection>
  );
}
