import GalleryLayout from "../components/gallerylayout.jsx";

// Drop images into src/assets/make/ — no code changes needed.
const imageModules = import.meta.glob(
  "../assets/make/*.{png,jpg,jpeg,webp,PNG,JPG,JPEG,WEBP}",
  { eager: true }
);

const images = Object.entries(imageModules)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([path, mod]) => ({
    src: mod.default,
    alt: path.split("/").pop().replace(/\.[^/.]+$/, ""),
  }));

function Make() {
  return (
    <GalleryLayout
      number="05"
      title="MAKE"
      subtitle="PERSONAL PROJECTS"
      description="Things I've built, designed, photographed, experimented with and imagined."
      images={images}
    />
  );
}

export default Make;