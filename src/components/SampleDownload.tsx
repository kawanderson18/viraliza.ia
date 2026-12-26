import { useEffect, useRef, useState } from "react";
import { Check, Download } from "lucide-react";
import { strToU8, zipSync } from "fflate";
import { videos } from "../data/content";
import Dialog from "./Dialog";

async function asset(url: string, signal: AbortSignal) {
  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error(url);
  return new Uint8Array(await response.arrayBuffer());
}

// Build the free pack only on request; the images and videos are already compressed.
async function downloadArchive(signal: AbortSignal) {
  const files: Record<string, Uint8Array> = {};
  const prompts = videos.map((item) => `${item.id}.mp4 | ${item.title} | ${item.tool}\r\n${item.prompt}`);
  files["Prompts.txt"] = strToU8(prompts.join("\r\n\r\n"));
  for (const { id } of videos) {
    const [clip, cover] = await Promise.all([
      asset(`/videos/${id}.mp4`, signal),
      asset(`/images/${id}.webp`, signal),
    ]);
    files[`${id}.mp4`] = clip;
    files[`Capas/${id}.webp`] = cover;
  }
  const blob = new Blob([zipSync(files, { level: 0 }).slice()], { type: "application/zip" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "ViralIA-previas.zip";
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(link.href), 30000);
}

export default function SampleDownload({ onDismiss }: { onDismiss: () => void }) {
  const controller = useRef<AbortController | null>(null);
  const [state, setState] = useState<"idle" | "loading" | "done" | "error">("idle");

  useEffect(() => () => controller.current?.abort(), []);

  async function download() {
    const request = new AbortController();
    controller.current = request;
    setState("loading");
    try {
      await downloadArchive(request.signal);
      setState("done");
    } catch {
      if (!request.signal.aborted) setState("error");
    }
  }

  return (
    <Dialog onDismiss={onDismiss} labelledBy="sample-title">
      <div className="dialog-copy">
        <h2 className="headline" id="sample-title">Pack <span className="text-lime">ViralIA</span></h2>
        <p>A compra do pack completo ainda não está disponível. Enquanto isso, baixe gratuitamente as {videos.length} prévias em MP4 com as capas e os prompts.</p>
        <button disabled={state === "loading"} onClick={download} className="button-primary button-small mt-6" aria-live="polite">
          {state === "done" ? <Check size={18} /> : <Download size={18} />}
          {state === "loading" ? "Preparando arquivo..." : state === "done" ? "Baixar novamente" : "Baixar prévias em ZIP"}
        </button>
        {state === "error" && <p role="alert">Não foi possível baixar. Confira a conexão e tente novamente.</p>}
      </div>
    </Dialog>
  );
}