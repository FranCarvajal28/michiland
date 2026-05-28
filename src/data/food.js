import placeholderCover from "../assets/hero.png";
import { buildMediaCollection } from "./mediaCollection";

const foodFiles = import.meta.glob(
  "../assets/food/**/*.{jpg,jpeg,jfif,png,webp,mp4,webm,mp3}",
  {
    eager: true,
    import: "default",
  },
);

export const foodCategories = buildMediaCollection({
  files: foodFiles,
  sectionName: "food",
  placeholderCover,
  rootItem: { id: "comida", title: "Comida" },
});
