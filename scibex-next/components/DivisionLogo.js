import Image from "next/image";

export default function DivisionLogo({ division, size = "card" }) {
  const sizeClass = size === "feature" ? "division-logo--feature" : "division-logo--card";

  return (
    <div className={`division-logo ${sizeClass}`}>
      {division.logo ? (
        <Image
          src={division.logo}
          alt={`${division.name} logo`}
          fill
          sizes={size === "feature" ? "(min-width: 1024px) 40vw, 100vw" : "(min-width: 1024px) 25vw, 50vw"}
          className="division-logo-image object-contain p-3"
        />
      ) : (
        <div
          className="division-logo-lockup"
          role="img"
          aria-label={`SCIBEX Biosciences Group mark for ${division.name}`}
        >
          <Image
            src="/logo-scibex.png"
            alt=""
            width={280}
            height={140}
            className="division-logo-groupmark"
          />
          <span className="division-logo-label">
            {division.name.replace(/^SCIBEX\s*/i, "")}
          </span>
        </div>
      )}
    </div>
  );
}
