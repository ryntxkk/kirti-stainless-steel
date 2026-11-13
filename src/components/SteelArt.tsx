import { HeroSculpture } from "./HeroSculpture";
export function SteelArt({
  variant = 0,
  hero = false,
}: {
  variant?: number;
  hero?: boolean;
}) {
  if (hero) return <HeroSculpture />;
  return (
    <div
      className={"steel-art art-" + variant + (hero ? " hero-art" : "")}
      aria-label="Illustrative stainless steel design, not a photograph of shop work"
      role="img"
    >
      <div className="art-floor" />
      {variant === 2 ? (
        <div className="pipe-stack">
          {Array.from({ length: 9 }, (_, i) => (
            <span key={i} />
          ))}
        </div>
      ) : variant === 3 || variant === 6 ? (
        <div className="fittings">
          {Array.from({ length: 5 }, (_, i) => (
            <span key={i} />
          ))}
        </div>
      ) : variant === 5 ? (
        <div className="metal-table">
          <span />
          <i />
          <b />
        </div>
      ) : (
        <div className="railing">
          <div className="rail-top" />
          {Array.from({ length: 5 }, (_, i) => (
            <span className="steel-post" key={i}>
              <i />
              <b />
            </span>
          ))}
          <div className="rail-line line-one" />
          <div className="rail-line line-two" />
          <div className="rail-glass" />
        </div>
      )}
      <span className="art-label">DESIGN ILLUSTRATION</span>
    </div>
  );
}
