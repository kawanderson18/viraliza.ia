import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ChevronDown, Heart, SlidersHorizontal } from "lucide-react";
import { categories, videos, type Category, type VideoIdea } from "../data/content";
import VideoCard, { VideoPreview } from "./VideoCard";

const favoritesKey = "viralia-favorites";
type Filter = Category | "Favoritos";

function getFavorites(): string[] {
  try {
    const saved = JSON.parse(localStorage.getItem(favoritesKey) ?? "[]");
    return videos.filter((video) => saved.includes(video.id)).map((video) => video.id);
  } catch {
    return [];
  }
}

export default function Gallery() {
  const track = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState<Filter>("Todos");
  const [favorites, setFavorites] = useState(getFavorites);
  const [preview, setPreview] = useState<{ video: VideoIdea; playlist: VideoIdea[] } | null>(null);
  const [expanded, setExpanded] = useState(false);
  const [position, setPosition] = useState({ start: true, end: false });
  const gridView = expanded || filter !== "Todos";

  const filtered = videos.filter((video) => {
    if (filter === "Favoritos") return favorites.includes(video.id);
    return filter === "Todos" || video.category === filter;
  });

  function toggleFavorite(id: string) {
    const next = favorites.includes(id)
      ? favorites.filter((key) => key !== id)
      : [...favorites, id];
    setFavorites(next);
    try {
      localStorage.setItem(favoritesKey, JSON.stringify(next));
    } catch {
      // Favorites are still usable for this visit if storage is disabled.
    }
  }

  useEffect(() => {
    const node = track.current!;
    const update = () => {
      const start = node.scrollLeft < 2;
      const end = node.scrollLeft + node.clientWidth >= node.scrollWidth - 2;
      setPosition((prev) => prev.start === start && prev.end === end ? prev : { start, end });
    };
    const observer = new ResizeObserver(update);
    observer.observe(node);
    node.addEventListener("scroll", update, { passive: true });
    update();
    return () => {
      node.removeEventListener("scroll", update);
      observer.disconnect();
    };
  }, [filtered.length, gridView]);

  function move(direction: number) {
    const node = track.current!;
    const card = node.children[0];
    const gap = parseFloat(getComputedStyle(node).columnGap);
    const step = card.getBoundingClientRect().width + gap;
    const amount = step * Math.max(1, Math.floor((node.clientWidth + gap + 1) / step));
    node.scrollBy({
      left: direction * amount,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }

  const canScroll = !gridView && !(position.start && position.end);

  return (
    <section id="videos" className="gallery page-width" aria-labelledby="gallery-title">
      <div className="gallery-header flex items-center justify-between gap-3">
        <h2 id="gallery-title" className="gallery-title headline">
          Prévias do <span className="text-lime">pack</span>
        </h2>
        <div className="gallery-tools flex items-center">
          <label className="filter-label" data-active={filter !== "Todos"}>
            <SlidersHorizontal size={17} aria-hidden="true" />
            <span>{filter === "Todos" ? "Categorias" : filter}</span>
            <ChevronDown className="filter-chevron" size={16} aria-hidden="true" />
            <select
              value={filter}
              aria-label="Filtrar por categoria"
              onChange={(e) => {
                setFilter(e.target.value as Filter);
                setExpanded(false);
                track.current!.scrollLeft = 0;
              }}
            >
              {categories.map((category) => (
                <option key={category} value={category}>{category === "Todos" ? "Todas as categorias" : category}</option>
              ))}
              <option value="Favoritos">Favoritos ({favorites.length})</option>
            </select>
          </label>
          {canScroll && (
            <div className="gallery-navigation flex gap-2.5">
              <button className="circle-button" aria-label="Prévias anteriores" disabled={position.start} onClick={() => move(-1)}>
                <ArrowLeft size={19} />
              </button>
              <button className="circle-button" aria-label="Próximas prévias" disabled={position.end} onClick={() => move(1)}>
                <ArrowRight size={19} />
              </button>
            </div>
          )}
        </div>
      </div>
      <div className={`gallery-track ${gridView ? "expanded" : ""}`} ref={track} id="previews">
        {filtered.map((video, index) => (
          <VideoCard
            key={video.id}
            video={video}
            priority={index < 5}
            liked={favorites.includes(video.id)}
            onLike={() => toggleFavorite(video.id)}
            onOpen={() => setPreview({ video, playlist: filtered })}
          />
        ))}
      </div>
      {!filtered.length && (
        <div className="flex flex-col items-center gap-4 py-12 text-center text-zinc-400">
          <Heart className="text-lime" />
          <p>Toque no coração das prévias para salvá-las aqui.</p>
          <button onClick={() => setFilter("Todos")} className="text-link">Ver todas as categorias</button>
        </div>
      )}
      {(canScroll || expanded) && (
        <div className="mt-7 flex justify-center">
          <button
            className="text-link"
            aria-expanded={expanded}
            aria-controls="previews"
            onClick={() => {
              setExpanded(!expanded);
              if (expanded) document.getElementById("videos")?.scrollIntoView();
            }}
          >
            {expanded ? "Mostrar menos" : `Ver todas as prévias (${filtered.length})`}
            <ChevronDown className={expanded ? "rotate-180" : ""} size={17} />
          </button>
        </div>
      )}
      {preview && (
        <VideoPreview
          {...preview}
          onSelect={(video) => setPreview({ ...preview, video })}
          onDismiss={() => setPreview(null)}
          liked={favorites.includes(preview.video.id)}
          onLike={() => toggleFavorite(preview.video.id)}
        />
      )}
    </section>
  );
}