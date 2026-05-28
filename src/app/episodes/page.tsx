import Link from "next/link";
import { BrandHeader } from "@/components/BrandHeader";

export const metadata = {
  title: "에피소드 · 오양은 스튜디오",
};

export default function EpisodesPage() {
  return (
    <>
      <BrandHeader />
      <main className="flex-1">
        <section className="mx-auto max-w-6xl px-6 py-12">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-charcoal">내 에피소드</h1>
              <p className="mt-1 text-sm text-silver-deep">
                Supabase 연동 후 저장된 에피소드가 여기 표시됩니다.
              </p>
            </div>
            <Link
              href="/editor"
              className="rounded-full bg-charcoal px-4 py-2 text-sm text-white hover:bg-silver-deep transition-colors"
            >
              새 에피소드
            </Link>
          </div>

          <div className="mt-8 rounded-3xl border border-dashed border-silver-mid bg-white/60 p-12 text-center">
            <p className="text-sm text-silver-deep">
              아직 저장된 에피소드가 없어요.
            </p>
            <p className="mt-1 text-xs text-silver-deep">
              에디터에서 첫 컷을 만들어보세요.
            </p>
          </div>
        </section>
      </main>
    </>
  );
}
