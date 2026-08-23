import { Link } from "react-router-dom";
import "./GalleryLayout.css";

function GalleryLayout({ number, title, subtitle, description, images }) {
  return (
    <div className="gallery-page">

      <header className="gallery-topbar">

        <Link to="/" className="gallery-back">
          ← BACK TO ARCHIVE
        </Link>

        <span className="gallery-meta">
          KRS / 2026
        </span>

      </header>

      <div className="gallery-hero">

        <span className="gallery-number">
          {number}
        </span>

        <h1>
          {title}
        </h1>

        <p className="gallery-subtitle">
          {subtitle}
        </p>

        {description && (
          <p className="gallery-description">
            {description}
          </p>
        )}

      </div>

      <div className="gallery-grid">

        {images.length === 0 && (
          <div className="gallery-empty">
            PHOTOGRAPHS COMING SOON
            <br />
            Drop images into the matching /src/assets folder
            and they'll appear here automatically.
          </div>
        )}

        {images.map((img) => (
          <div className="gallery-item" key={img.src}>
            <img src={img.src} alt={img.alt} loading="lazy" />
          </div>
        ))}

      </div>

    </div>
  );
}

export default GalleryLayout;