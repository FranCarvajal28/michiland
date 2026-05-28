import placeholderCover from "../assets/hero.png";
import { buildMediaCollection } from "./mediaCollection";

const travelFiles = import.meta.glob(
  "../assets/travel/**/*.{jpg,jpeg,jfif,png,webp,mp4,webm,mp3}",
  {
    eager: true,
    import: "default",
  },
);

const destinationMeta = [
  { id: "albayzin", title: "Albayzín" },
  { id: "budapest", title: "Budapest" },
  { id: "cabo-de-gata", title: "Cabo de Gata" },
  { id: "cerdena", title: "Cerdeña" },
  { id: "madrid", title: "Madrid" },
  { id: "mallorca", title: "Mallorca" },
  { id: "napoles", title: "Nápoles" },
  { id: "nerja", title: "Nerja" },
  { id: "roma", title: "Roma" },
  { id: "sevilla", title: "Sevilla" },
];

export const destinations = buildMediaCollection({
  files: travelFiles,
  sectionName: "travel",
  placeholderCover,
  items: destinationMeta,
});
