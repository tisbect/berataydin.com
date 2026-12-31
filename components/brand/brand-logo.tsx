export function brandLogoMarkup(className: string) {
  return `<span class="brand-logo ${className}" role="img" aria-label="Berat Aydın"></span>`;
}

export function BrandLogo({ className = "" }: { className?: string }) {
  return (
    <span
      className={`brand-logo ${className}`.trim()}
      role="img"
      aria-label="Berat Aydın"
    />
  );
}
