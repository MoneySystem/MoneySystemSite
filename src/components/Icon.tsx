import type icons from "@/lib/icons.json";

export type IconName = Extract<keyof typeof icons, string>;

type IconProps = {
  name: IconName;
  size?: number;
  className?: string;
  /** Texto para leitor de tela. Sem ele, o ícone é decorativo. */
  label?: string;
};

/** Ícone do sprite `public/icons.svg` (Lucide, ISC). Zero JS no navegador. */
export function Icon({ name, size = 20, className = "icon", label }: IconProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden={label ? undefined : true}
      role={label ? "img" : undefined}
      aria-label={label}
      focusable="false"
    >
      <use href={`/icons.svg#${name}`} />
    </svg>
  );
}
