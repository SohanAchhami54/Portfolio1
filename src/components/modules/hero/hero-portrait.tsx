import Image from "next/image";

import sohan from "@/assets/images/sohan.jpg";
import { HERO } from "@/content/hero";
import { STACK_ITEMS } from "@/content/tech-stack";

const ORBIT_SECONDS = 36;

/** Position of item `index` of `count` on a ring, as percentages of the square, starting at the top. */
function ringPosition(index: number, count: number) {
  const angle = (index / count) * 2 * Math.PI - Math.PI / 2;
  return {
    left: `${(50 + 46 * Math.cos(angle)).toFixed(2)}%`,
    top: `${(50 + 46 * Math.sin(angle)).toFixed(2)}%`,
  };
}

/**
 * The hero visual: a circular photo, ringed by the tech stack icons. The ring turns
 * slowly forever and each icon turns the other way, so the icons stay upright. Static under
 * reduced motion. The turn is a CSS animation, not a `motion` one: the browser runs it off the
 * main thread, where a dozen JavaScript-driven rotations made older phones stutter. The glow is a
 * gradient, since a large blur filter is slow to repaint there.
 */
export default function HeroPortrait() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-56 sm:max-w-sm lg:max-w-md">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-radial-[ellipse_farthest-corner] from-accent/10 to-transparent to-70%"
      />

      <div className="absolute inset-[9%] overflow-hidden rounded-full border-2 border-accent/40 bg-surface">
        <Image
          src={sohan}
          alt={HERO.portraitAlt}
          fill
          priority
          sizes="(min-width: 1024px) 400px, 80vw"
          className="object-cover"
        />
      </div>

      <div
        aria-hidden="true"
        className="absolute inset-0 motion-safe:animate-spin"
        style={{ animationDuration: `${ORBIT_SECONDS}s` }}
      >
        {STACK_ITEMS.map(({ name, icon: Icon }, index) => (
          <div
            key={name}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={ringPosition(index, STACK_ITEMS.length)}
          >
            <div
              style={{ animationDuration: `${ORBIT_SECONDS}s`, animationDirection: "reverse" }}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-border bg-bg text-accent shadow-lg shadow-black/40 motion-safe:animate-spin sm:h-11 sm:w-11 lg:h-12 lg:w-12"
            >
              <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
