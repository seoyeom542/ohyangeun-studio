import Link from "next/link";
import { BrandHeader } from "@/components/BrandHeader";

const palette = [
  { name: "Peach", hex: "#FAD4C0", className: "bg-peach" },
  { name: "Lavender", hex: "#D9D4F0", className: "bg-lavender" },
  { name: "Sky", hex: "#BFE3F5", className: "bg-sky" },
  { name: "Mint", hex: "#C2EDDF", className: "bg-mint" },
];

export default function Home() {
  return (
    <>
      <BrandHeader />

      <main className="flex-1">
        <section className="mx-auto max-w-6xl px-6 py-20">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:items-center">
            <div className="space-y-6">
              <span className="inline-block rounded-full bg-peach px-3 py-1 text-xs font-medium text-charcoal">
                Phase 1 · MVP
              </span>
              <h1 className="text-4xl font-bold leading-tight text-charcoal md:text-5xl">
                따뜻하고 귀여운
                <br />
                일상을 한 컷씩.
              </h1>
              <p className="max-w-md text-silver-deep">
                경증 시각장애인 크리에이터 오양은의 인스타툰 & 쇼츠 제작 툴.
                Leonardo AI로 캐릭터를 그리고, 말풍선을 얹어 한 번에 인스타
                사이즈로 내보내세요.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/editor"
                  className="rounded-full bg-charcoal px-5 py-3 text-sm font-medium text-white hover:bg-silver-deep transition-colors"
                >
                  에디터 열기
                </Link>
                <Link
                  href="/episodes"
                  className="rounded-full border border-silver-mid bg-white px-5 py-3 text-sm font-medium text-charcoal hover:bg-silver-light transition-colors"
                >
                  내 에피소드
                </Link>
              </div>
            </div>

            <div className="relative aspect-square overflow-hidden rounded-3xl border border-silver-mid bg-white shadow-sm">
              <div className="absolute inset-0 grid grid-cols-2 grid-rows-2">
                <div className="bg-peach" />
                <div className="bg-lavender" />
                <div className="bg-sky" />
                <div className="bg-mint" />
              </div>
              <div className="absolute inset-6 flex items-center justify-center rounded-2xl bg-white/80 backdrop-blur">
                <div className="text-center">
                  <p className="text-sm text-silver-deep">캐릭터 미리보기</p>
                  <p className="mt-2 text-xs text-silver-deep">
                    Leonardo AI 연동 후 표시됩니다
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-10">
          <h2 className="mb-6 text-sm font-medium uppercase tracking-wider text-silver-deep">
            브랜드 팔레트
          </h2>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {palette.map((c) => (
              <div
                key={c.name}
                className="overflow-hidden rounded-2xl border border-silver-mid bg-white"
              >
                <div className={`h-24 ${c.className}`} aria-hidden />
                <div className="p-3">
                  <p className="text-sm font-medium text-charcoal">{c.name}</p>
                  <p className="text-xs text-silver-deep">{c.hex}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-silver-mid bg-white py-6">
        <div className="mx-auto max-w-6xl px-6 text-xs text-silver-deep">
          ohyangeun studio · MVP Phase 1
        </div>
      </footer>
    </>
  );
}
