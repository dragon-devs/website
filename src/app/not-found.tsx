import MagnetButton from "@/components/custom/MagnetButton";

export default function NotFound() {
  return (
    <main className="wrap flex min-h-[80svh] flex-col items-start justify-center py-32">
      <h1 className="title-xl">This page doesn&rsquo;t exist.</h1>
      <p className="mt-5 text-lg text-muted-foreground md:text-xl">
        It may have moved, or the link has a typo.
      </p>
      <div className="mt-9">
        <MagnetButton label="Go to the home page" href="/" />
      </div>
    </main>
  );
}
