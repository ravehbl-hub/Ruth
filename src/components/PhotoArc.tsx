// "The Confidence Arc" — signature brand gesture.
// Real Ruth photo in a rounded frame with a soft gold organic blob offset behind it.
// Hero mirrors bottom-right; About mirrors bottom-left.
export function PhotoArc({
  src,
  alt,
  chipLabel,
  offset = 'right',
  focus = 'center',
  ratio = 'aspect-[4/5]',
  cutout = false,
}: {
  src: string;
  alt: string;
  chipLabel?: string;
  offset?: 'right' | 'left';
  // Sources taller than the frame get cropped top and bottom; `focus="top"` keeps the subject's
  // head in frame and takes the crop out of the legs instead.
  focus?: 'center' | 'top';
  // Pass the source's own aspect ratio to show the whole photo with no crop and no letterboxing.
  ratio?: string;
  // For alpha-channel cutouts: drops the card frame (a rounded ring around transparent pixels
  // reads as a broken image) and shadows the silhouette instead of a rectangle.
  cutout?: boolean;
}) {
  const blobPosition =
    offset === 'right' ? 'right-[-16px] bottom-[-16px]' : 'left-[-16px] bottom-[-16px]';
  const chipPosition = offset === 'right' ? 'left-4 bottom-4' : 'right-4 bottom-4';

  return (
    <div className="relative mx-auto w-full max-w-sm">
      {/* gold organic arc behind the photo */}
      <div
        aria-hidden
        className={`absolute -z-10 h-[88%] w-[88%] rounded-[42%_58%_60%_40%/45%_45%_55%_55%] bg-gold-200 ${blobPosition}`}
      />
      {cutout ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className="mx-auto max-h-[34rem] w-auto object-contain drop-shadow-2xl"
        />
      ) : (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className={`${ratio} w-full rounded-2xl object-cover shadow-lg ring-1 ring-white/60 ${
            focus === 'top' ? 'object-top' : 'object-center'
          }`}
        />
      )}
      {chipLabel ? (
        <span
          className={`absolute ${chipPosition} inline-flex items-center gap-1.5 rounded-pill bg-white px-4 py-2 text-sm font-semibold text-teal-700 shadow-md`}
        >
          <span aria-hidden className="h-2 w-2 rounded-full bg-gold-400" />
          {chipLabel}
        </span>
      ) : null}
    </div>
  );
}
