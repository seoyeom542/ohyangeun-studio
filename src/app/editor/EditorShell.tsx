"use client";

import { useState } from "react";
import type { AspectRatio } from "@/lib/types";

const ASPECTS: { value: AspectRatio; label: string; ratio: string }[] = [
  { value: "1:1", label: "1:1 (피드)", ratio: "aspect-square" },
  { value: "4:5", label: "4:5 (세로)", ratio: "aspect-[4/5]" },
];

export function EditorShell() {
  const [aspect, setAspect] = useState<AspectRatio>("1:1");
  const [prompt, setPrompt] = useState("");

  const ratioClass =
    ASPECTS.find((a) => a.value === aspect)?.ratio ?? "aspect-square";

  return (
    <main className="flex-1">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-6 py-8 lg:grid-cols-[280px_1fr_320px]">
        {/* Left: cut list */}
        <aside className="space-y-4">
          <div className="rounded-2xl border border-silver-mid bg-white p-4">
            <h2 className="mb-3 text-sm font-semibold text-charcoal">컷</h2>
            <div className="space-y-2">
              <button
                type="button"
                className="flex w-full items-center gap-3 rounded-xl border border-peach bg-peach/30 p-3 text-left"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white text-xs text-silver-deep">
                  1
                </span>
                <span className="text-sm text-charcoal">컷 1</span>
              </button>
              <button
                type="button"
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-silver-mid p-3 text-sm text-silver-deep hover:bg-silver-light"
              >
                + 컷 추가
              </button>
            </div>
          </div>
        </aside>

        {/* Center: canvas preview */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex gap-2">
              {ASPECTS.map((a) => (
                <button
                  key={a.value}
                  type="button"
                  onClick={() => setAspect(a.value)}
                  className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${
                    aspect === a.value
                      ? "border-charcoal bg-charcoal text-white"
                      : "border-silver-mid bg-white text-charcoal hover:bg-silver-light"
                  }`}
                >
                  {a.label}
                </button>
              ))}
            </div>
            <button
              type="button"
              disabled
              className="cursor-not-allowed rounded-full border border-silver-mid bg-white px-4 py-1.5 text-sm text-silver-deep"
              title="다음 단계에서 구현됩니다"
            >
              내보내기
            </button>
          </div>

          <div className="rounded-3xl border border-silver-mid bg-white p-6">
            <div
              className={`mx-auto w-full max-w-xl ${ratioClass} flex items-center justify-center rounded-2xl bg-silver-light text-silver-deep`}
            >
              <div className="text-center">
                <p className="text-sm">캔버스 영역</p>
                <p className="mt-1 text-xs">
                  Fabric.js / Konva.js 통합 예정
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Right: AI panel */}
        <aside className="space-y-4">
          <div className="rounded-2xl border border-silver-mid bg-white p-4">
            <h2 className="mb-3 text-sm font-semibold text-charcoal">
              Leonardo AI
            </h2>
            <label
              htmlFor="prompt"
              className="mb-1 block text-xs text-silver-deep"
            >
              프롬프트
            </label>
            <textarea
              id="prompt"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              rows={5}
              placeholder="cute chibi character, glasses with spiral lens, peach tone..."
              className="w-full resize-none rounded-xl border border-silver-mid bg-silver-light/40 p-3 text-sm text-charcoal placeholder:text-silver-deep focus:border-charcoal focus:outline-none"
            />
            <button
              type="button"
              disabled
              className="mt-3 w-full cursor-not-allowed rounded-full bg-silver-mid px-4 py-2 text-sm text-white"
              title="API 키 연동 후 활성화됩니다"
            >
              이미지 생성 (준비 중)
            </button>
            <p className="mt-2 text-[11px] leading-relaxed text-silver-deep">
              LEONARDO_API_KEY 등록 후 사용할 수 있습니다.
            </p>
          </div>

          <div className="rounded-2xl border border-silver-mid bg-white p-4">
            <h2 className="mb-3 text-sm font-semibold text-charcoal">
              말풍선 · 텍스트
            </h2>
            <div className="space-y-2">
              <button
                type="button"
                disabled
                className="w-full cursor-not-allowed rounded-xl border border-silver-mid bg-silver-light/40 p-2 text-sm text-silver-deep"
              >
                + 말풍선
              </button>
              <button
                type="button"
                disabled
                className="w-full cursor-not-allowed rounded-xl border border-silver-mid bg-silver-light/40 p-2 text-sm text-silver-deep"
              >
                + 텍스트
              </button>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
