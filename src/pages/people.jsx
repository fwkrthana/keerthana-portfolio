import GalleryLayout from "../components/gallerylayout.jsx";

// Drop images into src/assets/people/ — no code changes needed.
const imageModules = import.meta.glob(
  "../assets/people/*.{png,jpg,jpeg,webp,PNG,JPG,JPEG,WEBP}",
  { eager: true }
);

const images = Object.entries(imageModules)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([path, mod]) => ({
    src: mod.default,
    alt: path.split("/").pop().replace(/\.[^/.]+$/, ""),
  }));

function People() {
  return (
    <GalleryLayout
      number="03"
      title="PEOPLE"
      subtitle="PORTRAITS"
      description="Faces, personalities and small moments I've had the chance to photograph."
      images={images}
    />
  );
}

export default People;
