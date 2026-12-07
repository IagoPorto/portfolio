import { useEffect, useState } from "react";
import PropTypes from "prop-types";
import "./Project.css";
import { useI18n } from "../i18n/index.js";

const PHOTO_WIDTH = 400;
const PHOTO_HEIGHT = 300;

export function Project({ name, description, url, photos = [], technologies }) {
  const { t } = useI18n();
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
        <strong>{t.projects.descriptionLabel}</strong> {description}
      </p>
      <p>
        <strong>{t.projects.stackLabel}</strong> {technologies.join(", ")}
      </p>
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t.projects.sourceCode(name)}
      >
        {photos.length > 0 && (
          <img
            src={photos[current]}
            alt={t.projects.screenshot(name, current + 1, photos.length)}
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
