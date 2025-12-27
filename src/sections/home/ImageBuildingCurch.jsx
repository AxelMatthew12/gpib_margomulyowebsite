import React from "react";
import {
  Typography,
  Button,
  Dialog,
  DialogBody,
  DialogHeader,
  IconButton,
} from "@material-tailwind/react";
import { XMarkIcon } from "@heroicons/react/24/outline";
import useRevealOnScroll from "@/widgets/layout/useRevealonScroll";
import { galleryData, GALLERY_CATEGORIES } from "@/data/image-data";

function getSizeClass(item, idx) {
  // Kalau nanti kamu mau set manual, cukup tambahin field: size: "wide"|"tall"|"big"|"normal" di image-data.js
  const s = item?.size;
  if (s === "big") return "md:col-span-2 md:row-span-2";
  if (s === "wide") return "md:col-span-2 md:row-span-1";
  if (s === "tall") return "md:col-span-1 md:row-span-2";
  if (s === "normal") return "md:col-span-1 md:row-span-1";

  // Auto pattern biar “photo booth” walau data belum punya size
  // (bisa kamu ubah sesuai selera)
  if (idx % 11 === 0) return "md:col-span-2 md:row-span-2"; // big
  if (idx % 7 === 0) return "md:col-span-2 md:row-span-1"; // wide
  if (idx % 5 === 0) return "md:col-span-1 md:row-span-2"; // tall
  return "md:col-span-1 md:row-span-1";
}

export default function ImageBuildingCurch() {
  const titleRef = useRevealOnScroll({ threshold: 0.2, repeat: false });

  const [activeCategory, setActiveCategory] = React.useState("Semua");
  const [query, setQuery] = React.useState("");
  const [open, setOpen] = React.useState(false);
  const [activeItem, setActiveItem] = React.useState(null);

  const filtered = React.useMemo(() => {
    const byCategory =
      activeCategory === "Semua"
        ? galleryData
        : galleryData.filter((x) => x.category === activeCategory);

    const q = query.trim().toLowerCase();
    if (!q) return byCategory;

    return byCategory.filter((x) => {
      const title = (x.title || "").toLowerCase();
      const cat = (x.category || "").toLowerCase();
      const subtitle = (x.subtitle || "").toLowerCase();
      return title.includes(q) || cat.includes(q) || subtitle.includes(q);
    });
  }, [activeCategory, query]);

  const openLightbox = (item) => {
    setActiveItem(item);
    setOpen(true);
  };

  const closeLightbox = () => {
    setOpen(false);
    setTimeout(() => setActiveItem(null), 150);
  };

  return (
    <section className="relative px-4 py-16">
      {/* dark backdrop */}
      <div className="absolute inset-0 bg-[#0b0f14]" />
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/40 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black/40 to-transparent" />

      <div className="container mx-auto relative">
        {/* Header row */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <Typography
              ref={titleRef}
              variant="h3"
              className="reveal text-white font-black tracking-tight"
            >
              Photos
            </Typography>
            <Typography className="mt-1 text-sm text-white/60">
              Dokumentasi bangunan & kegiatan gereja.
            </Typography>
          </div>

          <div className="w-full max-w-md">
            <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 backdrop-blur">
              <span className="text-xs font-semibold text-white/60 shrink-0">
                Cari:
              </span>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="mis. ibadah, pelkat, diakonia..."
                className="w-full bg-transparent text-sm text-white/90 outline-none placeholder:text-white/30"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="text-xs font-semibold text-white/60 hover:text-white"
                >
                  reset
                </button>
              ) : null}
            </div>
          </div>
        </div>

        {/* Categories */}
        <div className="mt-6 flex flex-wrap gap-2">
          {GALLERY_CATEGORIES.map((c) => {
            const active = activeCategory === c;
            return (
              <Button
                key={c}
                size="sm"
                variant={active ? "filled" : "text"}
                onClick={() => setActiveCategory(c)}
                className={[
                  "rounded-full px-4 py-2 text-xs md:text-sm",
                  active
                    ? "bg-white text-black shadow"
                    : "text-white/80 hover:text-white hover:bg-white/10",
                ].join(" ")}
              >
                {c}
              </Button>
            );
          })}
        </div>

        {/* ✅ Photo-booth grid (beda ukuran) */}
        <div className="mt-10">
          {filtered.length === 0 ? (
            <div className="rounded-2xl border border-white/10 bg-white/5 p-10 text-center">
              <Typography className="font-semibold text-white">
                Tidak ada foto yang cocok.
              </Typography>
              <Typography className="mt-1 text-sm text-white/60">
                Coba ganti kategori atau kata kunci.
              </Typography>
            </div>
          ) : (
            <>
              {/* CSS helper: grid-auto-flow dense */}
              <style>{`
                .photo-booth {
                  grid-auto-flow: dense;
                }
              `}</style>

              <div
                className="
                  photo-booth
                  grid gap-6
                  grid-cols-1
                  sm:grid-cols-2
                  md:grid-cols-4
                  auto-rows-[180px]
                  md:auto-rows-[190px]
                "
              >
                {filtered.map((item, idx) => (
                  <button
                    key={item.id}
                    onClick={() => openLightbox(item)}
                    className={[
                      "group relative overflow-hidden rounded-2xl",
                      "border border-white/10 bg-white/5",
                      "shadow-[0_18px_50px_rgba(0,0,0,0.35)]",
                      "transition hover:-translate-y-1 hover:border-white/20 focus:outline-none",
                      getSizeClass(item, idx),
                    ].join(" ")}
                  >
                    <img
                      src={item.src}
                      alt={item.title}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.src = "/img/placeholder.jpg";
                      }}
                    />

                    {/* overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-90" />

                    {/* category badge */}
                    <div className="absolute left-4 top-4">
                      <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
                        {item.category || "Umum"}
                      </span>
                    </div>

                    {/* title bottom */}
                    <div className="absolute inset-x-0 bottom-0 p-4 text-left">
                      <Typography className="text-sm font-bold text-white line-clamp-2">
                        {item.title || "Dokumentasi"}
                      </Typography>
                      <Typography className="mt-1 text-xs text-white/70">
                        {item.date || ""}
                      </Typography>
                    </div>
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Lightbox */}
      <Dialog open={open} handler={closeLightbox} size="lg">
        <DialogHeader className="flex items-center justify-between">
          <div className="min-w-0">
            <Typography variant="h6" className="text-blue-gray-900 line-clamp-1">
              {activeItem?.title || "Foto"}
            </Typography>
            <Typography className="text-xs text-blue-gray-500">
              {activeItem?.category ? `${activeItem.category} • ` : ""}
              {activeItem?.date || ""}
            </Typography>
          </div>
          <IconButton variant="text" onClick={closeLightbox}>
            <XMarkIcon className="h-6 w-6" />
          </IconButton>
        </DialogHeader>

        <DialogBody className="pt-0">
          <div className="overflow-hidden rounded-2xl border border-blue-gray-50 bg-black/5">
            {activeItem?.src ? (
              <img
                src={activeItem.src}
                alt={activeItem.title}
                className="max-h-[70vh] w-full object-contain"
                onError={(e) => {
                  e.currentTarget.src = "/img/placeholder.jpg";
                }}
              />
            ) : (
              <div className="grid min-h-[40vh] place-items-center">
                <Typography className="text-blue-gray-500">
                  Foto tidak tersedia.
                </Typography>
              </div>
            )}
          </div>

          <div className="mt-4 flex items-center justify-end">
            <Button variant="text" onClick={closeLightbox}>
              Tutup
            </Button>
          </div>
        </DialogBody>
      </Dialog>
    </section>
  );
}
