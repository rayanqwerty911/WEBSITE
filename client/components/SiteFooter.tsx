export default function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <a href="#home" className="inline-flex items-center gap-2">
            <span className="relative grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-sky-500 to-violet-600 text-white">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 7H4" />
                <path d="M20 12H8" />
                <path d="M20 17H12" />
              </svg>
            </span>
            <span className="text-lg font-extrabold tracking-tight">
              <span className="bg-gradient-to-br from-sky-600 to-violet-700 bg-clip-text text-transparent">Eat</span>
              <span className="text-foreground">Plug</span>
            </span>
          </a>

          <nav className="flex items-center gap-6 text-sm text-muted-foreground">
            <a href="#features" className="hover:text-foreground">Features</a>
            <a href="#how-it-works" className="hover:text-foreground">How it works</a>
            <a href="#faq" className="hover:text-foreground">FAQ</a>
            <a href="#download" className="hover:text-foreground">Download</a>
          </nav>
        </div>
        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t pt-6 text-sm text-muted-foreground md:flex-row">
          <p>© {new Date().getFullYear()} EatPlug. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-foreground">Privacy</a>
            <a href="#" className="hover:text-foreground">Terms</a>
            <a href="#" className="hover:text-foreground">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
