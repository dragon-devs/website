/**
 * The site's own icons, cut from the same metal as the mark and the buttons:
 * solid plates on a 24 grid, a clipped top-left corner, and the mark's slash
 * taken out of each one. No strokes and no curves, so they stay crisp at 20px.
 *
 * Each icon is one path. Holes work through `evenodd`: anything drawn inside a
 * plate is cut out of it. Colour comes from the text colour around it.
 */
interface IconProps {
  size?: number;
  className?: string;
}

const icon = (name: string, d: string) => {
  const Icon = ({ size = 20, className }: IconProps) => (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      fillRule="evenodd"
      className={className}
      aria-hidden="true"
    >
      <path d={d} />
    </svg>
  );
  Icon.displayName = name;
  return Icon;
};

/** A house; the slash is its door. */
export const HomeIcon = icon(
  "HomeIcon",
  "M12 1.5 22.5 11v11h-21V11ZM8.5 13h3.6l3.4 9h-3.6Z",
);

/** A person; the slash is the tie. */
export const AboutIcon = icon(
  "AboutIcon",
  "M10 1.5h6.5v8.5h-9V4ZM6.5 12.5h11l5 5V22h-21v-4.5ZM9.4 12.5h3l3.6 9.5h-3Z",
);

/** A project folder. */
export const WorkIcon = icon(
  "WorkIcon",
  "M4.5 2.5h6L13 6h9.5v3h-21V5.5ZM1.5 11h21v10.5h-21ZM8.6 11h3.6l4 10.5h-3.6Z",
);

/** A closing tag. This slash leans the other way, because code does. */
export const ServicesIcon = icon(
  "ServicesIcon",
  "M7.5 5v4.2L4.7 12l2.8 2.8V19l-7-7ZM16.5 5v4.2l2.8 2.8-2.8 2.8V19l7-7ZM12.4 3h3L11.6 21h-3Z",
);

/** An envelope, its flap sliced open. */
export const ContactIcon = icon(
  "ContactIcon",
  "M6 3.5h16.5v1.8L12 13 3.2 6.3ZM1.5 8 12 16l10.5-7.8v12.3h-21Z",
);

export const SunIcon = icon(
  "SunIcon",
  "M9.5 7h5L17 9.5v5L14.5 17h-5L7 14.5v-5ZM10.8 1h2.4v3.6h-2.4ZM10.8 19.4h2.4V23h-2.4ZM1 10.8h3.6v2.4H1ZM19.4 10.8H23v2.4h-3.6ZM3.4 5.1l1.7-1.7 2.4 2.4-1.7 1.7ZM16.5 18.2l1.7-1.7 2.4 2.4-1.7 1.7ZM18.9 3.4l1.7 1.7-2.4 2.4-1.7-1.7ZM5.8 16.5l1.7 1.7-2.4 2.4-1.7-1.7Z",
);

export const MoonIcon = icon(
  "MoonIcon",
  "M10.5 2 8.5 6.5v4.5l4.5 4.5h4.5l4.5-2-2 5L16 22H8.5L2 15.5V8l3.5-4Z",
);

export const MenuIcon = icon(
  "MenuIcon",
  "M2 4h18.8l1.2 3.2H3.2ZM2 10.4h12.8l1.2 3.2H3.2ZM2 16.8h18.8L22 20H3.2Z",
);

export const CloseIcon = icon(
  "CloseIcon",
  "M5 2.6l7 7 7-7L21.4 5l-7 7 7 7-2.4 2.4-7-7-7 7L2.6 19l7-7-7-7Z",
);

export const UpIcon = icon(
  "UpIcon",
  "M12 2l9.5 9.5v4.6L13.8 8.4V22h-3.6V8.4l-7.7 7.7v-4.6Z",
);
