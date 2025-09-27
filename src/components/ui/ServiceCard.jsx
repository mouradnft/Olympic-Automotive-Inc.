import Pill from "./Pill.jsx";

export default function ServiceCard({
  index,
  title,
  description,
  highlights = [],
  imageSrc,
  imageAlt,
  imageWidth,
  imageHeight,
  className = "",
}) {
  return (
    <article
      className={`card-surface flex flex-col gap-4 overflow-hidden ${className}`.trim()}
    >
      <div className="relative -mx-6 -mt-6 h-40 overflow-hidden rounded-[1.7rem] bg-navy/80">
        {imageSrc ? (
          <img
            src={imageSrc}
            alt={imageAlt}
            className="h-full w-full object-cover opacity-90"
            loading="lazy"
            width={imageWidth}
            height={imageHeight}
          />
        ) : null}
        <span className="absolute inset-0 bg-gradient-to-t from-navy/70 via-transparent" />
        {typeof index === "number" ? (
          <span className="absolute bottom-4 left-4 inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-white/90 text-sm font-semibold text-surface/80 shadow-sm">
            {String(index + 1).padStart(2, "0")}
          </span>
        ) : null}
      </div>

      <h3 className="text-xl font-semibold text-navy dark:text-white">
        {title}
      </h3>
      <p className="text-sm leading-6 text-navy/80 dark:text-lavender/80">
        {description}
      </p>

      {highlights.length ? (
        <ul className="mt-auto flex flex-wrap gap-2">
          {highlights.map((item) => (
            <li key={item}>
              <Pill>{item}</Pill>
            </li>
          ))}
        </ul>
      ) : null}
    </article>
  );
}
