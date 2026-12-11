import WorkContent from "@/app/next-mdx/work.mdx";

export const metadata = { title: "Work · Tanishq Kaushal" };

export default function Work() {
  return (
    <article>
      <h1 className="mt-3 text-[22px] font-semibold tracking-tight text-ink">
        Work
      </h1>
      <div className="prose mt-3">
        <WorkContent />
      </div>
    </article>
  );
}
