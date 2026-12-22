export function SkipLink() {
  return (
    <a
      href="#content"
      className="sr-only z-[60] rounded-control bg-primary px-4 py-2 text-sm text-primary-contrast focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
    >
      Skip to content
    </a>
  );
}
