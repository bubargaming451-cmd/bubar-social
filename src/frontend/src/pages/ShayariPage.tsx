import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useGetAllPoems } from "@/hooks/useQueries";
import { motion } from "motion/react";

function formatDate(ts: bigint): string {
  return new Date(Number(ts)).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

const SKELETON_IDS = [1, 2, 3, 4, 5, 6];

export function ShayariPage() {
  const { data: poems, isLoading } = useGetAllPoems();

  const sorted = poems
    ? [...poems].sort((a, b) => Number(b.createdAt - a.createdAt))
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
          Poetry
        </p>
        <h1 className="font-display text-5xl md:text-6xl font-bold text-foreground mb-4">
          Shayari
        </h1>
        <p className="text-muted-foreground font-body max-w-md mx-auto">
          Words woven in emotion — ghazals, nazms, and verses from the heart.
        </p>
        <div className="w-16 h-px bg-primary/60 mx-auto mt-6" />
      </motion.div>

      {isLoading && (
        <div
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          data-ocid="shayari.loading_state"
        >
          {SKELETON_IDS.map((n) => (
            <div
              key={n}
              className="space-y-3 p-6 border border-border rounded-lg"
            >
              <Skeleton className="h-5 w-2/3" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
            </div>
          ))}
        </div>
      )}

      {!isLoading && sorted.length === 0 && (
        <div
          className="text-center py-24 text-muted-foreground font-body"
          data-ocid="shayari.empty_state"
        >
          <p className="text-lg">No poems yet. Come back soon!</p>
        </div>
      )}

      {!isLoading && sorted.length > 0 && (
        <div
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          data-ocid="shayari.list"
        >
          {sorted.map((poem, i) => (
            <motion.article
              key={String(poem.id)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
              className="relative bg-card border border-border rounded-lg p-7 hover:border-primary/40 transition-colors group"
              data-ocid={`shayari.item.${i + 1}`}
            >
              {/* Decorative quote mark */}
              <span className="absolute top-3 right-5 font-display text-6xl text-primary/10 select-none leading-none">
                “
              </span>
              <div className="mb-4">
                {poem.category && (
                  <Badge
                    variant="outline"
                    className="text-xs border-primary/40 text-primary mb-3 font-body"
                  >
                    {poem.category}
                  </Badge>
                )}
                <h2 className="font-display text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                  {poem.title}
                </h2>
              </div>
              <p className="whitespace-pre-line text-sm text-muted-foreground font-body leading-loose line-clamp-6">
                {poem.content}
              </p>
              <p className="text-xs text-muted-foreground/60 font-body mt-5">
                {formatDate(poem.createdAt)}
              </p>
            </motion.article>
          ))}
        </div>
      )}
    </main>
  );
}
