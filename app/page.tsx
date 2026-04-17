import HeroVideo from "@/components/home/HeroVideo";
import PageHeader from "@/components/ui/PageHeader";
import VideoGrid from "@/components/video/VideoGrid";
import FullSetList from "@/components/video/FullSetList";
import AlbumGrid from "@/components/photo/AlbumGrid";
import Identity from "@/components/presskit/Identity";
import Stats from "@/components/presskit/Stats";
import ClientLogos from "@/components/presskit/ClientLogos";
import Testimonials from "@/components/presskit/Testimonials";
import Services from "@/components/presskit/Services";
import FinalCTA from "@/components/presskit/FinalCTA";
import ContactForm from "@/components/contact/ContactForm";
import {
  RECAP_VIDEOS,
  FULL_SETS,
  CLIP_VIDEOS,
  ALBUMS,
} from "@/lib/data";

export default function Home() {
  return (
    <main className="relative">
      {/* HERO */}
      <section id="accueil">
        <HeroVideo />
      </section>

      {/* REALISATIONS — RECAP */}
      <section id="recap" className="container-bertrand scroll-mt-24 pt-32 pb-16">
        <PageHeader
          title="Recap"
          subtitle="Récapitulatifs événementiels"
          counter={`0${RECAP_VIDEOS.length} vidéos`}
        />
        <div className="mt-16">
          <VideoGrid videos={RECAP_VIDEOS} />
        </div>
      </section>

      {/* REALISATIONS — FULL SET */}
      <section
        id="full-set"
        className="container-bertrand scroll-mt-24 pt-24 pb-16"
      >
        <PageHeader
          title="Full Set"
          subtitle="Captations longues"
          counter={`0${FULL_SETS.length} captations`}
        />
        <div className="mt-10">
          <FullSetList items={FULL_SETS} />
        </div>
      </section>

      {/* REALISATIONS — CLIP */}
      <section
        id="clip"
        className="container-bertrand scroll-mt-24 pt-24 pb-32"
      >
        <PageHeader
          title="Clip"
          subtitle="Clips musicaux & visualizers"
          counter={`0${CLIP_VIDEOS.length} clips`}
        />
        <div className="mt-16">
          <VideoGrid videos={CLIP_VIDEOS} showSocial />
        </div>
      </section>

      {/* PHOTOS */}
      <section
        id="photos"
        className="container-bertrand scroll-mt-24 pt-24 pb-32"
      >
        <PageHeader
          title="Photos"
          subtitle="Reportages & portraits"
          counter={`0${ALBUMS.length} albums`}
        />
        <div className="mt-16">
          <AlbumGrid albums={ALBUMS} />
        </div>
      </section>

      {/* PRESSKIT */}
      <section id="presskit" className="scroll-mt-24">
        <Identity />
        <Stats />
        <ClientLogos />
        <Testimonials />
        <Services />
        <FinalCTA />
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        className="container-bertrand scroll-mt-24 pt-24 pb-32"
      >
        <div className="max-w-4xl">
          <h2
            className="uppercase leading-[1.05]"
            style={{
              fontSize: "clamp(36px, 6vw, 56px)",
              fontWeight: 700,
              letterSpacing: "0.04em",
              color: "var(--text-primary)",
            }}
          >
            Discutons de
            <br />
            votre projet<span style={{ color: "var(--accent)" }}>.</span>
          </h2>
          <p
            className="mt-6 max-w-xl"
            style={{
              fontSize: 16,
              fontWeight: 300,
              lineHeight: 1.7,
              color: "var(--text-secondary)",
            }}
          >
            Un événement, un clip, une captation ? Décrivez votre projet, je reviens vers
            vous sous 24h.
          </p>

          <ContactForm />

          <hr className="my-20 border-0 border-t border-[var(--border)]" />

          <div>
            <p
              className="mb-8 uppercase"
              style={{
                fontSize: 12,
                letterSpacing: "0.2em",
                fontWeight: 300,
                color: "var(--text-tertiary)",
              }}
            >
              Ou directement
            </p>
            <div className="space-y-4">
              <a
                href="https://instagram.com/brfilmmaker"
                target="_blank"
                rel="noreferrer noopener"
                className="group flex items-baseline gap-4"
              >
                <span
                  className="w-28 uppercase"
                  style={{
                    fontSize: 12,
                    letterSpacing: "0.15em",
                    fontWeight: 300,
                    color: "var(--text-tertiary)",
                  }}
                >
                  Instagram
                </span>
                <span
                  className="transition-colors group-hover:text-[var(--accent)]"
                  style={{
                    fontSize: 16,
                    fontWeight: 300,
                    color: "var(--text-primary)",
                  }}
                >
                  @brfilmmaker <span className="text-sm">↗</span>
                </span>
              </a>
              <a
                href="mailto:contact@bertrandrose.fr"
                className="group flex items-baseline gap-4"
              >
                <span
                  className="w-28 uppercase"
                  style={{
                    fontSize: 12,
                    letterSpacing: "0.15em",
                    fontWeight: 300,
                    color: "var(--text-tertiary)",
                  }}
                >
                  Email
                </span>
                <span
                  className="transition-colors group-hover:text-[var(--accent)]"
                  style={{
                    fontSize: 16,
                    fontWeight: 300,
                    color: "var(--text-primary)",
                  }}
                >
                  contact@bertrandrose.fr <span className="text-sm">↗</span>
                </span>
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer noopener"
                className="group flex items-baseline gap-4"
              >
                <span
                  className="w-28 uppercase"
                  style={{
                    fontSize: 12,
                    letterSpacing: "0.15em",
                    fontWeight: 300,
                    color: "var(--text-tertiary)",
                  }}
                >
                  Youtube
                </span>
                <span
                  className="transition-colors group-hover:text-[var(--accent)]"
                  style={{
                    fontSize: 16,
                    fontWeight: 300,
                    color: "var(--text-primary)",
                  }}
                >
                  Bertrand Rose <span className="text-sm">↗</span>
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
