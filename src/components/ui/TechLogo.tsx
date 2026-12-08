import { tech, initials } from "@/lib/tech";

type Props = {
  name: string;
  /** "icon": bare logo · "chip": small logo + name · "tile": square tile with name below */
  variant?: "icon" | "chip" | "tile";
  /** always in brand colour (otherwise grey, brand colour on hover of the nearest .group) */
  colored?: boolean;
  size?: number;
  className?: string;
  /** extra line for the tooltip, e.g. "4 yrs · expert" */
  tip?: string;
  /** override the registry's brand colour */
  color?: string;
};

/** A real technology logo (from react-icons) with its name; monogram fallback if no logo exists. */
export default function TechLogo({ name, variant = "chip", colored = false, size, className = "", tip, color: override }: Props) {
  const { Icon, color: brand } = tech(name);
  const color = override ?? brand;
  const px = size ?? (variant === "tile" ? 28 : variant === "icon" ? 20 : 15);
  const tone = colored ? "text-[color:var(--brand)]" : "text-muted transition-colors duration-300 group-hover:text-[color:var(--brand)] group-focus-visible:text-[color:var(--brand)]";
  const logo = Icon ? (
    <Icon aria-hidden className={`shrink-0 ${tone}`} style={{ width: px, height: px }} />
  ) : (
    <span aria-hidden className={`mono grid shrink-0 place-items-center rounded-[4px] border border-current text-[9px] font-semibold leading-none ${tone}`} style={{ width: px, height: px }}>
      {initials(name)}
    </span>
  );
  const vars = { ["--brand" as string]: color } as React.CSSProperties;

  if (variant === "icon")
    return (
      <span className={`group/logo relative inline-flex ${className}`} style={vars} title={tip ? `${name} · ${tip}` : name}>
        {logo}
        <span className="sr-only">{name}</span>
      </span>
    );
  if (variant === "tile")
    return (
      <span className={`flex flex-col items-center gap-2 ${className}`} style={vars}>
        {logo}
        <span className="mono text-center text-[11.5px] leading-tight text-muted transition-colors group-hover:text-text">{name}</span>
      </span>
    );
  return (
    <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border border-line bg-surface-2 px-2 py-1 font-mono text-[12px] text-muted ${className}`} style={vars}>
      {logo}
      {name}
    </span>
  );
}

/** A row of small logos (no names), e.g. on role cards and project cards. */
export function LogoRow({ names, colored = true, size = 18, className = "" }: { names: string[]; colored?: boolean; size?: number; className?: string }) {
  return (
    <span className={`flex flex-wrap items-center gap-2.5 ${className}`}>
      {names.map((n) => (
        <TechLogo key={n} name={n} variant="icon" colored={colored} size={size} />
      ))}
    </span>
  );
}
