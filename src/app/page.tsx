import { SITE } from "@/data/content";

export default function Home() {
  return (
    <main className="flex-1 flex items-center justify-center px-6">
      <div className="text-center max-w-2xl">
        <h1 className="font-heading text-5xl md:text-6xl font-extrabold tracking-tight">
          {SITE.name}
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">{SITE.tagline}</p>
      </div>
    </main>
  );
}
