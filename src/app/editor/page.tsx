import { BrandHeader } from "@/components/BrandHeader";
import { EditorShell } from "./EditorShell";

export const metadata = {
  title: "에디터 · 오양은 스튜디오",
};

export default function EditorPage() {
  return (
    <>
      <BrandHeader />
      <EditorShell />
    </>
  );
}
