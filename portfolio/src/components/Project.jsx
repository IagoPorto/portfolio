import { useEffect, useState } from "react";
import PropTypes from "prop-types";
import "./Project.css";

const PHOTO_WIDTH = 400;
const PHOTO_HEIGHT = 300;

export function Project({ name, description, url, photos = [], technologies }) {
  const [current, setCurrent] = useState(0);
  const INTERVAL = 3000;
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % photos.length);
    }, INTERVAL);
    return () => clearInterval(interval);
  }, [photos.length]);

  return (
    <article className="project">
      <h3>{name}</h3>
      <p>
        <strong>Description:</strong> {description}
      </p>
      <p>
        <strong>Stack:</strong> {technologies.join(", ")}
      </p>
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${name} source code on GitHub`}
      >
        {photos.length > 0 && (
          <img
            src={photos[current]}
            alt={`${name} screenshot ${current + 1} of ${photos.length}`}
            className="project-photo"
            width={PHOTO_WIDTH}
            height={PHOTO_HEIGHT}
            loading="lazy"
            decoding="async"
          />
        )}
      </a>
    </article>
  );
}

Project.propTypes = {
  name: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  url: PropTypes.string.isRequired,
  photos: PropTypes.arrayOf(PropTypes.string),
  technologies: PropTypes.arrayOf(PropTypes.string).isRequired,
};
