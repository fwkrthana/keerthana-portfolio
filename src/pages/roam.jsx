import GalleryLayout from "../components/gallerylayout.jsx";

// Drop images into src/assets/roam/ — no code changes needed.
const imageModules = import.meta.glob(
  "../assets/roam/*.{png,jpg,jpeg,webp,PNG,JPG,JPEG,WEBP}",
  { eager: true }
);

const images = Object.entries(imageModules)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([path, mod]) => ({
    src: mod.default,
    alt: path.split("/").pop().replace(/\.[^/.]+$/, ""),
  }));

function Roam() {
  return (
    <GalleryLayout
      number="01"
      title="ROAM"
      subtitle="PLACES I'VE BEEN"
      description="Mountains, roads, cities, trails and everywhere that leaves something behind."
      images={images}
    />
  );
}

export default Roam;