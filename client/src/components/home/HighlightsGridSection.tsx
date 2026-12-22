import { HIGHLIGHT_TILES, type HighlightTile } from '../../data/homeContent';
import { SectionHeading } from '../ui/SectionHeading';

const toneClasses: Record<HighlightTile['tone'], string> = {
  cream: 'bg-cream text-ink border border-divider/60',
  ink: 'bg-ink text-cream border border-ink',
  white: 'bg-white text-ink border border-border',
  sand: 'bg-cream-dark text-ink border border-divider',
};

const eyebrowTone: Record<HighlightTile['tone'], string> = {
  cream: 'text-body',
  ink: 'text-cream/70',
  white: 'text-body',
  sand: 'text-body',
};

const captionTone: Record<HighlightTile['tone'], string> = {
  cream: 'text-body',
  ink: 'text-cream/80',
  white: 'text-body',
  sand: 'text-body',
};

export function HighlightsGridSection() {
  return (
    <section
      id="highlights"
      className="w-full bg-white px-6 md:px-[50px] py-[75px]"
    >
      <div className="mx-auto flex max-w-[1280px] flex-col gap-[50px]">
        <SectionHeading title="Inside CareClock" />

        {/* 4x2 square editorial grid — exact Paper geometry */}
        <div className="grid grid-cols-1 gap-[10px] sm:grid-cols-2 lg:grid-cols-4">
          {HIGHLIGHT_TILES.map((tile) => (
            <div
              key={tile.eyebrow}
              className={`flex aspect-square flex-col justify-between p-7 transition-transform duration-300 hover:-translate-y-0.5 ${toneClasses[tile.tone]}`}
            >
              <span
                className={`font-sans text-[10px] font-medium uppercase tracking-[2px] ${eyebrowTone[tile.tone]}`}
              >
                {tile.eyebrow}
              </span>
              <div className="flex flex-col gap-3">
                <p className="font-serif text-[42px] font-light leading-none">
                  {tile.value}
                </p>
                <p
                  className={`font-sans text-[14px] font-light leading-[21px] ${captionTone[tile.tone]}`}
                >
                  {tile.caption}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
