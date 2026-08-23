import GalleryLayout from "../components/gallerylayout.jsx";

// Drop images into src/assets/frame/ — no code changes needed.
const imageModules = import.meta.glob(
  "../assets/frame/*.{png,jpg,jpeg,webp,PNG,JPG,JPEG,WEBP}",
  { eager: true }
);

const images = Object.entries(imageModules)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([path, mod]) => ({
    src: mod.default,
    alt: path.split("/").pop().replace(/\.[^/.]+$/, ""),
  }));

function Frame() {
  return (
    <GalleryLayout
      number="02"
      title="FRAME"
      subtitle="PHOTOGRAPHY"
      description="Images, experiments and visual fragments collected through the camera."
      images={images}
    />
  );
}

export default Frame;