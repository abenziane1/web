import { Breadcrumbs, type Crumb } from "@/components/layout/Breadcrumbs";

export function PageHeader({
  title,
  intro,
  crumbs,
  children,
}: {
  title: string;
  intro?: string;
  crumbs: Crumb[];
  children?: React.ReactNode;
}) {
  return (
    <header className="border-b border-line">
      <div className="container-page py-10 sm:py-14">
        <Breadcrumbs items={crumbs} />
        <h1 className="display mt-5 max-w-[22ch] text-[2.25rem] leading-[1.05] text-ink sm:text-5xl">{title}</h1>
        {intro && <p className="mt-4 max-w-[60ch] text-lg leading-relaxed text-muted sm:text-xl">{intro}</p>}
        {children}
      </div>
    </header>
  );
}
