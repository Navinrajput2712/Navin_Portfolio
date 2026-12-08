import TiltBanner from "../fx/TiltBanner";

/** Page header: a big photo banner card with a pill label, huge title and lede. Text animates in with CSS (visible on first paint). */
export default function PageHeader({
  image,
  label,
  title,
  text,
  children,
  aside,
}: {
  image?: string;
  /** kept for data compatibility; no longer shown */
  file?: string;
  label: string;
  title: string;
  text?: string;
  children?: React.ReactNode;
  aside?: React.ReactNode;
}) {
  return (
    <header className="wrap pb-14 pt-4 md:pb-20">
      <TiltBanner image={image} className="min-h-[420px] items-end md:min-h-[520px]">
        <div className={`w-full p-6 sm:p-10 md:p-14 ${aside ? "grid items-end gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,400px)]" : ""}`}>
          <div>
            <p className="rise eyebrow capitalize">{label.replace(/-/g, " ")}</p>
            <h1 className="rise h-page mt-6 max-w-[16ch]" style={{ ["--d" as string]: ".08s" }}>
              {title}
            </h1>
            {text && (
              <p className="rise lede mt-5" style={{ ["--d" as string]: ".16s" }}>
                {text}
              </p>
            )}
            {children && (
              <div className="rise mt-8" style={{ ["--d" as string]: ".24s" }}>
                {children}
              </div>
            )}
          </div>
          {aside && (
            <div className="rise hidden lg:block" style={{ ["--d" as string]: ".2s" }}>
              {aside}
            </div>
          )}
        </div>
      </TiltBanner>
    </header>
  );
}

/** Section heading: pill label, big title, optional text and an action on the right. */
export function SectionHead({ label, title, text, action, id, center = false }: { n?: number; label: string; title: string; text?: string; action?: React.ReactNode; id?: string; center?: boolean }) {
  return (
    <div className={`flex flex-wrap items-end gap-x-8 gap-y-5 ${center ? "flex-col items-center text-center" : "justify-between"}`}>
      <div className={center ? "flex flex-col items-center" : ""}>
        <p className="eyebrow capitalize">{label.replace(/-/g, " ")}</p>
        <h2 id={id} className={`h-section mt-5 max-w-[20ch] ${center ? "mx-auto" : ""}`}>
          {title}
        </h2>
        {text && <p className={`lede mt-4 ${center ? "mx-auto" : ""}`}>{text}</p>}
      </div>
      {action}
    </div>
  );
}
