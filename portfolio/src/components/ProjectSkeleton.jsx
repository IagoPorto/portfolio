import { useEffect, useState } from "react";
import "./Project.css";
import "./ProjectSkeleton.css";
import { useI18n } from "../i18n/index.js";

const WORDS = [
  "This",
  "XR29",
  "ALPHA",
  "ECHO",
  "DELTA",
  "ZK01",
  "CMD01",
  "PROTO",
  "COMMIT",
  "PUSH",
  "BUILD",
  "DEPLOY",
  "STREAM",
  "NODE",
  "HASH",
  "CIPHER",
  "NEURAL",
  "SYNAPSE",
  "CORE",
  "LOOP",
  "METRIC",
  "BETA",
];

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

export function ProjectSkeleton() {
  const { t } = useI18n();
  const targetTitle = t.projects.comingSoon;
  const [title, setTitle] = useState(targetTitle.split(""));
  const [desc, setDesc] = useState([]);

  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches)
      return;
    let frame = 0;

    const interval = setInterval(() => {
      setTitle((prev) =>
        prev.map((c, i) =>
          i < frame
            ? targetTitle[i]
            : CHARS[Math.floor(Math.random() * CHARS.length)],
        ),
      );

      const randomWords = Array.from(
        { length: 10 },
        () => WORDS[Math.floor(Math.random() * WORDS.length)],
      ).join(" ");

      const sliced = randomWords.slice(0, 80);
      setDesc(sliced.split(""));

      frame = (frame + 1) % targetTitle.length;
    }, 140);

    return () => clearInterval(interval);
  }, [targetTitle]);

  return (
    <div className="project skeleton hacker">
      <h3>
        <span className="visually-hidden">{targetTitle}</span>
        <span aria-hidden="true">
          {title.map((c, i) => (
            <span key={i} className="fade-char">
              {c}
            </span>
          ))}
        </span>
      </h3>

      <p className="scramble-desc" aria-hidden="true">
        {desc.map((c, i) => (
          <span key={i} className="fade-char">
            {c}
          </span>
        ))}
      </p>

      <div className="project-photo skeleton-photo" aria-hidden="true" />
    </div>
  );
}
