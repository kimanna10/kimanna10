import { useTranslations } from "next-intl";

import CreditBlock from "@/components/ui/CreditBlock";
export default function ProjectCredits({ projects }) {
  const t = useTranslations("Projects");
  const customArtists = [
    "BLACKJACK",
    "THE EGIZ",
    "XTZ",
    "JANGUL",
    "TEOINSPASE",
    "ZHASULAN",
    "ARSENALEEN",
    "ANIKO",
    "REME",
    "TAMIRIS",
    "DIVINE",
  ];

  const artists = [
    ...new Map(
      [...projects.map((project) => project.artist), ...customArtists]
        .map((artist) => artist?.trim())
        .filter(Boolean)
        .map((artist) => [artist.toLowerCase(), artist]),
    ).values(),
  ];

  //   const preformances = [
  //     ...new Map(
  //       [...projects.map((project) => project.performance)]
  //         .map((performance) => performance?.trim())
  //         .filter(Boolean)
  //         .map((performance) => [performance.toLowerCase(), performance]),
  //     ).values(),
  //   ];

  return (
    <div className="py-6 px-5 space-y-5">
      <CreditBlock items={artists} title={t("credits")} />
      {/* <CreditBlock items={preformances} title="Preformances" /> */}
    </div>
  );
}
