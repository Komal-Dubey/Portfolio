type Props = { path: string; className?: string };

export function BrandIcon({ path, className = "size-5" }: Props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d={path} />
    </svg>
  );
}

export const LINKEDIN =
  "M4.980 3.500a2.500 2.500 0 1 1 0 5 2.500 2.500 0 0 1 0-5zM3 9.750h4V21.500H3zM9.500 9.750h3.800v1.600c.6-1 1.900-1.900 3.900-1.900 3.700 0 4.300 2.400 4.300 5.500v6.550h-4v-5.800c0-1.400 0-3.200-1.950-3.200s-2.050 1.500-2.050 3.100v5.900h-4z";
