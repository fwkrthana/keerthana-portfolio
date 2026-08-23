import GalleryLayout from "../components/gallerylayout.jsx";

// Drop images into src/assets/taste/ — no code changes needed.
const imageModules = import.meta.glob(
  "../assets/taste/*.{png,jpg,jpeg,webp,PNG,JPG,JPEG,WEBP}",
  { eager: true }
);

const images = Object.entries(imageModules)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([path, mod]) => ({
    src: mod.default,
    alt: path.split("/").pop().replace(/\.[^/.]+$/, ""),
  }));

function Taste() {
  return (
    <GalleryLayout
      number="04"
      title="TASTE"
      subtitle="CAFÉS + FOOD"
      description="Places I've stopped, things I've eaten and details worth remembering."
      images={images}
    />
  );
}

export default Taste;
