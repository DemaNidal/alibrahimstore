import { useState } from "react";

/**
 * العلبة وانعكاسها، مع حركة تبديل لما تتغيّر الصورة:
 * العلبة القديمة بتطلع لجهة وبتتغبّش، والجديدة بتدخل من الجهة التانية.
 * dir = 1 للمجال اللي بعده (الجديدة بتدخل من الشمال)، و -1 للي قبله.
 * كل الصور بتنحط بنفس الصندوق، فلما تتبدّل الصورة الصفحة ما بتتحرك.
 */
export default function BottleStage({ src, alt, reflect = 84, dir }) {
  const [layers, setLayers] = useState([{ id: 0, src, alt, reflect, state: "idle", dir }]);
  const [lastSrc, setLastSrc] = useState(src);

  // لما تتغيّر الصورة: القديمة بتطلع والجديدة بتدخل
  if (src !== lastSrc) {
    setLastSrc(src);
    setLayers((current) => [
      ...current.filter((l) => l.state !== "out").map((l) => ({ ...l, state: "out", dir })),
      { id: current[current.length - 1].id + 1, src, alt, reflect, state: "in", dir },
    ]);
  }

  const removeLayer = (id) => setLayers((current) => current.filter((l) => l.id !== id));

  return (
    <div className="relative aspect-[1984/2288] w-full">
      {layers.map((layer) => (
        <div
          key={layer.id}
          className={`absolute inset-0 ${layer.state === "in" ? "bottle-in" : ""} ${layer.state === "out" ? "bottle-out" : ""}`}
          style={{ "--dir": layer.dir }}
          onAnimationEnd={(e) => {
            if (e.target !== e.currentTarget) return;
            if (layer.state === "out") removeLayer(layer.id);
          }}
          aria-hidden={layer.state === "out"}
        >
          <img
            src={layer.src}
            alt={layer.state === "out" ? "" : layer.alt}
            className="float-slow h-full w-full object-contain"
            style={{ filter: "drop-shadow(0 12px 24px color-mix(in srgb, var(--tint-deep) 30%, transparent))" }}
          />

          {/* الانعكاس: نفس الصورة مقلوبة وباهتة، بتبلّش من آخر جزء ظاهر فيها (مكانه بيختلف من صورة لصورة، فبيجي من reflect) */}
          <div
            aria-hidden="true"
            // الانعكاس أقصر تحت 1024، لأن الكتابة بتيجي تحته
            className="absolute inset-x-0 h-full opacity-40 blur-[1px] [--fade:18%] lg:[--fade:40%]"
            style={{
              top: `${layer.reflect}%`,
              maskImage: "linear-gradient(to bottom, black, transparent var(--fade))",
              WebkitMaskImage: "linear-gradient(to bottom, black, transparent var(--fade))",
            }}
          >
            <div className="float-slow-reverse h-full">
              <img src={layer.src} alt="" className="h-full w-full -scale-y-100 object-contain" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
