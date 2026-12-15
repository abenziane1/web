import { Breadcrumbs, type Crumb } from "@/components/layout/Breadcrumbs";

export function PageHeader({
  title,
  intro,
  crumbs,
  children,
  tone = "plain",
}: {
  title: string;
  intro?: string;
  crumbs: Crumb[];
  children?: React.ReactNode;
  tone?: "plain" | "spot";
}) {
  const spot = tone === "spot";
  return (
    <header className={spot ? "bg-spot text-white" : "border-b border-line"}>
      <div className={`container-page ${spot ? "py-12 sm:py-16" : "py-10 sm:py-14"}`}>
        <Breadcrumbs items={crumbs} inverse={spot} />
        <h1 className={`display mt-5 max-w-[20ch] leading-[1.02] ${spot ? "text-[2.6rem] text-white sm:text-[3.75rem]" : "text-[2.25rem] text-ink sm:text-5xl"}`}>{title}</h1>
        {intro && <p className={`mt-4 max-w-[60ch] text-lg leading-relaxed sm:text-xl ${spot ? "text-[#DCE9F8]" : "text-muted"}`}>{intro}</p>}
        {children}
      </div>
    </header>
  );
}
