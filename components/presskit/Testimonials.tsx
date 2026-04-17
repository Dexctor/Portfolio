"use client";

import AnimatedTestimonials from "@/components/ui/AnimatedTestimonials";
import { TESTIMONIALS } from "@/lib/data";

export default function Testimonials() {
  return (
    <section className="border-t border-[var(--border)] py-24">
      <div className="container-bertrand">
        <h2
          className="mb-16 text-center uppercase"
          style={{
            fontSize: 13,
            letterSpacing: "0.2em",
            fontWeight: 300,
            color: "var(--text-secondary)",
          }}
        >
          Ils en parlent
        </h2>
        <AnimatedTestimonials items={TESTIMONIALS} />
      </div>
    </section>
  );
}
