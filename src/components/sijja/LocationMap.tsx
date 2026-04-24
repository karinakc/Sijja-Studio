export const LocationMap = () => {
  return (
    <section aria-label="Studio location map" className="w-full bg-background reveal-scale">
      <div className="overflow-hidden border-y border-border/60 shadow-elegant">
        <iframe
          title="Sijja Studio Location"
          src="https://maps.google.com/maps?q=27.6780315,85.4369781&z=15&output=embed"
          className="block w-full h-[300px] md:h-[360px] lg:h-[420px] border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
    </section>
  );
};
