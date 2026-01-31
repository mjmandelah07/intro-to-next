export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-black text-white">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 text-sm text-white/80">
        <div>© {new Date().getFullYear()} Swan</div>
        <div>Coming soon</div>
      </div>
    </footer>
  );
}

