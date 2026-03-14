import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { Instagram } from "lucide-react";
import { motion } from "motion/react";

export function HomePage() {
  return (
    <main>
      {/* Hero */}
      <section
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: "url('/assets/generated/hero-bg.dim_1920x1080.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-background/75" />
        {/* Decorative lines */}
        <div className="absolute inset-0 flex flex-col justify-center items-start px-[10%] pointer-events-none">
          <div className="w-px h-48 bg-primary/30 ml-1" />
        </div>

        <div className="relative z-10 container mx-auto px-4 py-32 text-center">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <p className="text-primary text-sm font-body uppercase tracking-[0.3em] mb-4">
              Creator · Poet · Storyteller
            </p>
            <h1 className="font-display text-6xl md:text-8xl font-bold text-foreground mb-2 leading-tight">
              Bubar
            </h1>
            <p className="font-accent italic text-2xl md:text-3xl text-primary/90 mb-8">
              Words that feel, stories that heal
            </p>
            <p className="font-body text-muted-foreground text-lg max-w-xl mx-auto mb-12 leading-relaxed">
              Welcome to my creative space — where I share vlogs from life's
              journey and Shayari born from the depths of the heart.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="https://instagram.com/bubar"
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="hero.primary_button"
              >
                <Button
                  size="lg"
                  className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90 font-body"
                >
                  <Instagram className="h-5 w-5" />
                  Follow on Instagram
                </Button>
              </a>
              <Link to="/shayari" data-ocid="hero.secondary_button">
                <Button
                  size="lg"
                  variant="outline"
                  className="font-body border-primary/40 text-foreground hover:bg-primary/10"
                >
                  Read Shayari
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Scroll hint */}
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
        >
          <span className="text-xs text-muted-foreground uppercase tracking-widest font-body">
            Scroll
          </span>
          <motion.div
            className="w-px h-12 bg-primary/50"
            animate={{ scaleY: [0, 1, 0], originY: 0 }}
            transition={{
              repeat: Number.POSITIVE_INFINITY,
              duration: 1.5,
              ease: "easeInOut",
            }}
          />
        </motion.div>
      </section>

      {/* Quick links section */}
      <section className="container mx-auto px-4 py-24">
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <motion.div
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="group relative p-8 border border-border rounded-lg bg-card hover:border-primary/50 transition-colors"
          >
            <div className="text-4xl mb-4">🎬</div>
            <h2 className="font-display text-2xl font-semibold text-foreground mb-3">
              Vlogs
            </h2>
            <p className="text-muted-foreground font-body text-sm leading-relaxed mb-6">
              Behind-the-scenes of my life, travels, and creative process —
              captured on YouTube.
            </p>
            <Link to="/vlogs" data-ocid="home.vlogs.link">
              <Button
                variant="ghost"
                className="text-primary hover:text-primary hover:bg-primary/10 font-body p-0"
              >
                Watch vlogs →
              </Button>
            </Link>
          </motion.div>

          <motion.div
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            viewport={{ once: true }}
            className="group relative p-8 border border-border rounded-lg bg-card hover:border-primary/50 transition-colors"
          >
            <div className="text-4xl mb-4">✍️</div>
            <h2 className="font-display text-2xl font-semibold text-foreground mb-3">
              Shayari
            </h2>
            <p className="text-muted-foreground font-body text-sm leading-relaxed mb-6">
              Poetry in Urdu and Hindi — ghazals, nazms, and free verse from the
              soul.
            </p>
            <Link to="/shayari" data-ocid="home.shayari.link">
              <Button
                variant="ghost"
                className="text-primary hover:text-primary hover:bg-primary/10 font-body p-0"
              >
                Read poetry →
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
