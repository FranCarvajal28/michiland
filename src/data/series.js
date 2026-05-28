import placeholderCover from "../assets/hero.png";
import { buildMediaCollection } from "./mediaCollection";

const seriesFiles = import.meta.glob(
  "../assets/series/**/*.{jpg,jpeg,jfif,png,webp,mp4,webm,mp3}",
  {
    eager: true,
    import: "default",
  },
);

const seriesItems = [
  { id: "himym", title: "Como conocí a vuestra madre" },
  { id: "shrek", title: "Shrek" },
  { id: "good-will-hunting", title: "Indomable Will Hunting" },
  { id: "el-diario-de-noah", title: "El diario de Noa" },
  { id: "rapunzel", title: "Rapunzel" },
  {
    id: "mifavorita",
    title: "Mi Favorita:Nuestra Historia",
    variant: "finale",
    storyOrder: "videos-first",
    coverFileName: "Portada",
    excludeFromStories: ["Portada"],
    finalStoryFileName: "Continuará",
  },
];

export const seriesCategories = buildMediaCollection({
  files: seriesFiles,
  sectionName: "series",
  placeholderCover,
  items: seriesItems,
});
