import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Check, Copy, Download, Heart, Play } from "lucide-react";
import type { VideoIdea } from "../data/content";
import Dialog from "./Dialog";

interface VideoProps {
  video: VideoIdea;
  liked: boolean;
  onLike: () => void;
}

function FavoriteButton({ video, liked, onLike }: VideoProps) {
  return (
    <button
      className="favorite-button circle-button"
      aria-label={`Favoritar ${video.title}`}
      aria-pressed={liked}
      onClick={onLike}
    >
      <Heart size={18} fill={liked ? "currentColor" : "none"} />
    </button>
  );
}

interface CardProps extends VideoProps {
  onOpen: () => void;
  priority: boolean;
}

export default function VideoCard({ onOpen, priority, ...props }: CardProps) {
  const { video } = props;
  return (
    <article className="video-card">
      <button className="poster" onClick={onOpen} aria-haspopup="dialog">
        <span className="sr-only">Assistir à prévia: </span>
        <img
          src={`/images/${video.id}.webp`}
          alt={video.alt}
          width="660"
          height="880"
          loading={priority ? "eager" : "lazy"}
          draggable={false}
        />
        <span className="video-time" aria-label={`${video.duration} segundos`}>
          <Play size={12} fill="currentColor" />
          0:{String(video.duration).padStart(2, "0")}
        </span>
        <span className="poster-play"><Play size={21} fill="currentColor" /></span>
        <span className="poster-copy">
          <span className="style-tag">{video.style}</span>
          <span>{video.title}</span>
        </span>
      </button>
      <FavoriteButton {...props} />
    </article>
  );
}

function Prompt({ video }: { video: VideoIdea }) {
  const text = useRef<HTMLParagraphElement>(null);
  const [status, setStatus] = useState<"ready" | "copied" | "selected">("ready");

  useEffect(() => {
    if (status === "ready") return;
    const timeout = window.setTimeout(() => setStatus("ready"), 2500);
    return () => clearTimeout(timeout);
  }, [status]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(video.prompt);
      setStatus("copied");
    } catch {
      const selection = window.getSelection();
      if (!selection || !text.current) return;
      selection.selectAllChildren(text.current);
      if (document.execCommand("copy")) {
        selection.removeAllRanges();
        setStatus("copied");
      } else {
        setStatus("selected");
      }
    }
  }

  return (
    <div className="prompt-content">
      <p className="text-sm font-bold">Prompt para {video.tool}</p>
      <p className="mt-2 select-text text-[15px] leading-relaxed text-zinc-300" ref={text} lang="en">
        {video.prompt}
      </p>
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <button className="button-primary button-small" onClick={copy} aria-live="polite">
          {status === "copied" ? <Check size={17} /> : <Copy size={17} />}
          {status === "copied" ? "Copiado!" : status === "selected" ? "Texto selecionado" : "Copiar prompt"}
        </button>
        <a href={`/videos/${video.id}.mp4`} className="text-link" download={`ViralIA-${video.id}.mp4`}>
          <Download size={17} /> Baixar vídeo
        </a>
      </div>
    </div>
  );
}

interface PreviewProps extends VideoProps {
  onDismiss: () => void;
  onSelect: (video: VideoIdea) => void;
  playlist: VideoIdea[];
}

export function VideoPreview({ playlist, onDismiss, onSelect, ...props }: PreviewProps) {
  const { video } = props;
  const index = playlist.indexOf(video);
  const navigate = useCallback((step: number) => {
    if (!playlist.length) return;
    onSelect(playlist[(Math.max(index, 0) + playlist.length + step) % playlist.length]);
  }, [index, playlist, onSelect]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.target instanceof HTMLVideoElement || playlist.length <= 1) return;
      if (event.key === "ArrowLeft") navigate(-1);
      if (event.key === "ArrowRight") navigate(1);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [navigate, playlist.length]);

  return (
    <Dialog className="preview-dialog" labelledBy="preview-title" onDismiss={onDismiss}>
      <div className="preview-layout">
        <div className="preview-media">
          <video
            key={video.id}
            src={`/videos/${video.id}.mp4`}
            poster={`/images/${video.id}.webp`}
            aria-label={video.alt}
            autoPlay playsInline controls muted loop
            width="576" height="1024"
          />
        </div>
        <div className="preview-info">
          <div className="flex items-center gap-3">
            <span className="style-tag">{video.style}</span>
            <span className="text-sm text-zinc-400">{video.duration}s</span>
          </div>
          <h2 id="preview-title" className="headline mt-4 text-[clamp(1.6rem,4vw,2.6rem)]" aria-live="polite">
            {video.title}
          </h2>
          <Prompt key={video.id} video={video} />
          <div className="preview-footer flex items-center justify-between gap-3">
            {playlist.length > 1 && index >= 0 && (
              <div className="flex items-center gap-4">
                <button className="circle-button" onClick={() => navigate(-1)} aria-label="Vídeo anterior"><ArrowLeft size={18} /></button>
                <span className="text-sm tabular-nums text-zinc-400">{index + 1} de {playlist.length}</span>
                <button className="circle-button" onClick={() => navigate(1)} aria-label="Próximo vídeo"><ArrowRight size={18} /></button>
              </div>
            )}
            <FavoriteButton {...props} />
          </div>
        </div>
      </div>
    </Dialog>
  );
}