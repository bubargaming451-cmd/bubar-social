import { Skeleton } from "@/components/ui/skeleton";
import { useGetAllVlogs } from "@/hooks/useQueries";
import { motion } from "motion/react";

function extractVideoId(url: string): string | null {
  const match = url.match(
    /(?:youtu\.be\/|youtube\.com\/(?:.*v=|.*\/embed\/|.*\/v\/))([^&?/\s]{11})/,
  );
  return match ? match[1] : null;
}

function formatDate(ts: bigint): string {
  return new Date(Number(ts)).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

const SKELETON_IDS = [1, 2, 3, 4, 5, 6];

export function VlogsPage() {
  const { data: vlogs, isLoading } = useGetAllVlogs();

  const sorted = vlogs
    ? [...vlogs].sort((a, b) => Number(b.createdAt - a.createdAt))
    : [];

  return (
    <main className="container mx-auto px-4 py-32">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-12 text-center"
      >
        <p className="text-primary text-sm uppercase tracking-[0.3em] mb-3 font-body">
          YouTube
        </p>
        <h1 className="font-display text-5xl md:text-6xl font-bold text-foreground mb-4">
          Vlogs
        </h1>
        <p className="text-muted-foreground font-body max-w-md mx-auto">
          Stories from the journey, captured in motion.
        </p>
        <div className="w-16 h-px bg-primary/60 mx-auto mt-6" />
      </motion.div>

      {isLoading && (
        <div
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          data-ocid="vlogs.loading_state"
        >
          {SKELETON_IDS.map((n) => (
            <div key={n} className="space-y-3">
              <Skeleton className="aspect-video w-full rounded-lg" />
              <Skeleton className="h-5 w-3/4" />
              <Skeleton className="h-4 w-full" />
            </div>
          ))}
        </div>
      )}

      {!isLoading && sorted.length === 0 && (
        <div
          className="text-center py-24 text-muted-foreground font-body"
          data-ocid="vlogs.empty_state"
        >
          <p className="text-lg">No vlogs yet. Check back soon!</p>
        </div>
      )}

      {!isLoading && sorted.length > 0 && (
        <div
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          data-ocid="vlogs.list"
        >
          {sorted.map((vlog, i) => {
            const videoId = extractVideoId(vlog.youtubeUrl);
            return (
              <motion.article
                key={String(vlog.id)}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
                className="bg-card border border-border rounded-lg overflow-hidden hover:border-primary/40 transition-colors group"
                data-ocid={`vlogs.item.${i + 1}`}
              >
                {videoId ? (
                  <div className="aspect-video">
                    <iframe
                      src={`https://www.youtube.com/embed/${videoId}`}
                      title={vlog.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full"
                      loading="lazy"
                    />
                  </div>
                ) : (
                  <div className="aspect-video bg-muted flex items-center justify-center">
                    <span className="text-muted-foreground text-sm font-body">
                      No preview
                    </span>
                  </div>
                )}
                <div className="p-5">
                  <p className="text-xs text-muted-foreground font-body mb-2">
                    {formatDate(vlog.createdAt)}
                  </p>
                  <h2 className="font-display text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {vlog.title}
                  </h2>
                  {vlog.description && (
                    <p className="text-muted-foreground text-sm font-body line-clamp-2 leading-relaxed">
                      {vlog.description}
                    </p>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      )}
    </main>
  );
}
