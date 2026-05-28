import Link from "next/link";

export function BrandHeader() {
  return (
    <header className="w-full border-b border-silver-mid bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-3">
          <span
            aria-hidden
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-peach text-charcoal font-semibold"
          >
            오
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-semibold text-charcoal">오양은 스튜디오</span>
            <span className="text-xs text-silver-deep">@ohyangeun</span>
          </span>
        </Link>

        <nav className="flex items-center gap-6 text-sm">
          <Link
            href="/episodes"
            className="text-silver-deep hover:text-charcoal transition-colors"
          >
            에피소드
          </Link>
          <Link
            href="/editor"
            className="rounded-full bg-charcoal px-4 py-2 text-white hover:bg-silver-deep transition-colors"
          >
            새 컷 만들기
          </Link>
        </nav>
      </div>
    </header>
  );
}
