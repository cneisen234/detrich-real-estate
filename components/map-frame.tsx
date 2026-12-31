/** Google's map in the site's own frame. `wide`: across the whole page. */
export const MapFrame = ({ title, src, wide }: { title: string; src: string; wide?: boolean }) => (
  <div className="card p-2.5">
    <iframe title={title} src={src} className={`block w-full rounded-field ${wide ? "aspect-4/3 md:aspect-21/9" : "aspect-4/3"}`} loading="lazy" />
  </div>
);
