import { useEffect, useMemo, useState } from "react";
import confetti from "canvas-confetti";
import {
  Gift,
  CheckCircle2,
  Sparkles,
  X,
  ExternalLink,
  MessageCircle,
  ChevronRight,
  CalendarHeart,
  MailOpen,
} from "lucide-react";
import {
  ADVENT_DAYS,
  type AdventDay,
  type StampVariant,
  WHATSAPP_NUMBER,
} from "./data/adventDays";

const STAMP_THEMES: Record<
  StampVariant,
  {
    surface: string;
    border: string;
    text: string;
    badge: string;
  }
> = {
  "cream-red": {
    surface: "bg-[#fffaf2]",
    border: "border-[#b91c2c]",
    text: "text-[#8f1422]",
    badge: "bg-[#fbe4e7] text-[#9e1928]",
  },
  berry: {
    surface: "bg-[#1b4332]",
    border: "border-[#e9c46a]",
    text: "text-[#fff8eb]",
    badge: "bg-white/15 text-[#f7dca0]",
  },
  rose: {
    surface: "bg-[#f3e5c8]",
    border: "border-[#1b4332]",
    text: "text-[#173b2c]",
    badge: "bg-[#1b4332]/12 text-[#173b2c]",
  },
  crimson: {
    surface: "bg-[#a41623]",
    border: "border-[#f7dca0]",
    text: "text-[#fff9f2]",
    badge: "bg-white/15 text-[#ffe8b3]",
  },
};

function formatDateKeyInMexico(dateInput: Date): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Mexico_City",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(dateInput);

  const year = parts.find((p) => p.type === "year")?.value ?? "2026";
  const month = parts.find((p) => p.type === "month")?.value ?? "12";
  const day = parts.find((p) => p.type === "day")?.value ?? "01";
  return `${year}-${month}-${day}`;
}

function formatHumanDate(dateKey: string): string {
  const [year, month, day] = dateKey.split("-").map(Number);
  const months = [
    "enero",
    "febrero",
    "marzo",
    "abril",
    "mayo",
    "junio",
    "julio",
    "agosto",
    "septiembre",
    "octubre",
    "noviembre",
    "diciembre",
  ];
  return `${day} de ${months[(month ?? 1) - 1]} de ${year}`;
}

function getSpotifyEmbedUrl(url?: string): string | null {
  if (!url) return null;
  try {
    const parsed = new URL(url);
    if (!parsed.hostname.includes("open.spotify.com")) return null;
    const cleanPath = parsed.pathname.replace(/^\/intl-[a-z-]+/, "");
    if (!cleanPath || cleanPath === "/") return null;
    return `https://open.spotify.com/embed${cleanPath}?utm_source=generator&theme=0`;
  } catch {
    return null;
  }
}

function ChristmasIllustration({
  day,
  className = "w-7 h-7",
}: {
  day: number;
  className?: string;
}) {
  const variant = day % 6;

  if (variant === 1) {
    return (
      <svg viewBox="0 0 48 48" className={className} fill="none">
        <path
          d="M24 5L25.7 9.1L30.2 9.5L26.8 12.4L27.8 16.8L24 14.4L20.2 16.8L21.2 12.4L17.8 9.5L22.3 9.1L24 5Z"
          fill="#f4b942"
        />
        <path
          d="M24 16L13 28H35L24 16Z"
          fill="#2d6a4f"
          stroke="#1b4332"
          strokeWidth="1.5"
        />
        <path
          d="M24 23L10 38H38L24 23Z"
          fill="#40916c"
          stroke="#1b4332"
          strokeWidth="1.5"
        />
        <rect x="21" y="38" width="6" height="5" rx="1" fill="#7f4f24" />
        <circle cx="24" cy="26" r="1.8" fill="#e63946" />
        <circle cx="19" cy="34" r="1.8" fill="#ffd166" />
        <circle cx="29" cy="35" r="1.8" fill="#e63946" />
      </svg>
    );
  }

  if (variant === 2) {
    return (
      <svg viewBox="0 0 48 48" className={className} fill="none">
        <line
          x1="24"
          y1="5"
          x2="24"
          y2="11"
          stroke="#e9c46a"
          strokeWidth="2"
        />
        <rect x="20" y="10" width="8" height="4" rx="1" fill="#d4a038" />
        <circle
          cx="24"
          cy="28"
          r="13"
          fill="#c92a37"
          stroke="#8f1422"
          strokeWidth="1.5"
        />
        <path
          d="M19 16C21.5 14 26.5 14 29 16"
          stroke="#ffd6dc"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M24 20C21 17 17 18 18 21C19 23 24 21 24 21C24 21 29 23 30 21C31 18 27 17 24 20Z"
          fill="#ffd166"
        />
      </svg>
    );
  }

  if (variant === 3) {
    return (
      <svg viewBox="0 0 48 48" className={className} fill="none">
        <path
          d="M17 39V17C17 11.477 21.477 7 27 7C32.523 7 37 11.477 37 17V19"
          stroke="#fffaf2"
          strokeWidth="6.5"
          strokeLinecap="round"
        />
        <path
          d="M17 39V17C17 11.477 21.477 7 27 7C32.523 7 37 11.477 37 17V19"
          stroke="#d62839"
          strokeWidth="6.5"
          strokeLinecap="round"
          strokeDasharray="5 5"
        />
      </svg>
    );
  }

  if (variant === 4) {
    return (
      <svg viewBox="0 0 48 48" className={className} fill="none">
        <path
          d="M24 6L28.8 16.8L40.5 18.2L31.8 26.1L34.2 37.7L24 31.9L13.8 37.7L16.2 26.1L7.5 18.2L19.2 16.8L24 6Z"
          fill="#f4b942"
          stroke="#b57c16"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <circle cx="24" cy="23" r="3" fill="#fff8e7" />
      </svg>
    );
  }

  if (variant === 5) {
    return (
      <svg viewBox="0 0 48 48" className={className} fill="none">
        <path
          d="M23 26C17 20 9 21 7 27C11 28 13 31 12 34C17 34 21 31 23 26Z"
          fill="#2d6a4f"
          stroke="#1b4332"
          strokeWidth="1.4"
        />
        <path
          d="M25 26C31 20 39 21 41 27C37 28 35 31 36 34C31 34 27 31 25 26Z"
          fill="#40916c"
          stroke="#1b4332"
          strokeWidth="1.4"
        />
        <circle cx="21" cy="21" r="4" fill="#d62839" />
        <circle cx="27" cy="21" r="4" fill="#e63946" />
        <circle cx="24" cy="25" r="4" fill="#b51726" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 48 48" className={className} fill="none">
      <path
        d="M24 7V41M7 24H41M12 12L36 36M36 12L12 36"
        stroke="#90e0ef"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M20 11L24 15L28 11M20 37L24 33L28 37M11 20L15 24L11 28M37 20L33 24L37 28"
        stroke="#caf0f8"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="24" cy="24" r="3.5" fill="#ffd166" />
    </svg>
  );
}

export default function App() {
  const [todayKey, setTodayKey] = useState<string>(() =>
    formatDateKeyInMexico(new Date())
  );
  const [openedIds, setOpenedIds] = useState<number[]>(() => {
    const saved = localStorage.getItem("emi_advent_opened_ids");
    return saved ? JSON.parse(saved) : [];
  });
  const [selectedDay, setSelectedDay] = useState<AdventDay | null>(null);
  const [isLetterOpen, setIsLetterOpen] = useState(false);
  const [letterImageError, setLetterImageError] = useState(false);

  useEffect(() => {
    const fetchRealDate = async () => {
      try {
        const res = await fetch(
          "https://worldtimeapi.org/api/timezone/America/Mexico_City"
        );
        const data = await res.json();
        setTodayKey(formatDateKeyInMexico(new Date(data.datetime)));
      } catch {
        setTodayKey(formatDateKeyInMexico(new Date()));
      }
    };
    fetchRealDate();
  }, []);

  // Solo las cards cuya fecha ya llegó (hoy: solo hoy; mañana: hoy y mañana; etc.)
  const activeCards = useMemo(() => {
    const reached = ADVENT_DAYS.filter((item) => item.date <= todayKey);
    return reached.length > 0 ? reached : ADVENT_DAYS.slice(0, 1);
  }, [todayKey]);

  const nextUpcomingDay = useMemo(() => {
    return ADVENT_DAYS.find((item) => item.date > todayKey) ?? null;
  }, [todayKey]);

  const todayItem = useMemo(() => {
    return (
      ADVENT_DAYS.find((item) => item.date === todayKey) ??
      activeCards[activeCards.length - 1]
    );
  }, [todayKey, activeCards]);

  const handleOpenDay = (item: AdventDay) => {
    if (!openedIds.includes(item.id)) {
      const updated = [...openedIds, item.id];
      setOpenedIds(updated);
      localStorage.setItem("emi_advent_opened_ids", JSON.stringify(updated));
      confetti({
        particleCount: 80,
        spread: 65,
        colors: ["#d62839", "#40916c", "#f4b942", "#fffaf2"],
        origin: { y: 0.65 },
      });
    }

    setIsLetterOpen(false);
    setLetterImageError(false);
    setSelectedDay(item);
  };

  const handleCloseDayModal = () => {
    setIsLetterOpen(false);
    setLetterImageError(false);
    setSelectedDay(null);
  };

  const getWhatsAppUrl = (item: AdventDay) => {
    const text = encodeURIComponent(
      `Hola Zabdi, acabo de abrir el ${formatHumanDate(item.date)} (${item.title}) del calendario.`
    );
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
  };

  const spotifyEmbedUrl = getSpotifyEmbedUrl(selectedDay?.linkUrl);
  const hasLetter = Boolean(
    selectedDay?.letterBody ||
      selectedDay?.letterImageUrl ||
      selectedDay?.letterButtonLabel
  );

  return (
    <div className="christmas-green-bg min-h-screen text-[#fff9f2] py-6 md:py-10 px-4 md:px-8">
      <div className="max-w-md md:max-w-3xl lg:max-w-5xl mx-auto">
        <header className="relative overflow-hidden rounded-3xl bg-[#fffaf2]/10 border border-[#f7dca0]/35 backdrop-blur-xs p-5 md:p-7 text-center mb-6 md:mb-8 shadow-lg">
          <ChristmasIllustration
            day={1}
            className="w-12 h-12 opacity-20 absolute -top-1 -left-1 -rotate-12 pointer-events-none"
          />
          <ChristmasIllustration
            day={2}
            className="w-12 h-12 opacity-20 absolute -bottom-1 -right-1 rotate-12 pointer-events-none"
          />

          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#fffaf2]/12 border border-[#e9c46a]/40 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#f7dca0]">
            <ChristmasIllustration day={1} className="w-4 h-4" />
            <span>Diciembre · Año Nuevo</span>
            <ChristmasIllustration day={5} className="w-4 h-4" />
          </div>

          <h1 className="font-editorial text-4xl md:text-5xl font-bold text-[#fffaf2] mt-2.5 leading-none">
            {ADVENT_DAYS.length} sorpresas
          </h1>
          <p className="font-script text-3xl md:text-4xl text-[#f4b942] mt-1">
            para ti Emi
          </p>

          <p className="text-xs md:text-sm text-[#e7f3ec]/90 mt-2 max-w-md mx-auto">
            Todos los días habrá algo diferente y especial para ti. Espero que disfrutes cada sorpresa y que este tiempo de Adviento te acerque más a Jesús.
          </p>

          <div className="mt-3.5 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#a41623] border border-[#f7dca0]/45 text-[#fff9f2] text-xs font-medium shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#f4b942]" />
            <span>
              {activeCards.length} de {ADVENT_DAYS.length} disponibles
            </span>
          </div>
        </header>

        {todayItem && (
          <section className="mb-6">
            <button
              type="button"
              onClick={() => handleOpenDay(todayItem)}
              className="stamp-border relative overflow-hidden w-full text-left rounded-3xl bg-gradient-to-br from-[#b51726] to-[#7c0f1a] border-[#f7dca0] text-white p-5 md:p-6 shadow-xl hover:brightness-105 transition flex items-center justify-between gap-4 cursor-pointer"
            >
              <ChristmasIllustration
                day={4}
                className="w-16 h-16 opacity-15 absolute -right-2 -bottom-2 pointer-events-none"
              />

              <div className="space-y-1.5 relative z-10">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#f4b942] text-[#2b070c] text-[10px] font-bold uppercase tracking-wider">
                  <ChristmasIllustration day={4} className="w-3.5 h-3.5" />
                  <span>Hoy · {formatHumanDate(todayItem.date)}</span>
                </div>
                <h2 className="font-editorial text-xl md:text-2xl font-bold leading-snug">
                  {todayItem.title || "Sorpresa de hoy"}
                </h2>
                <p className="text-xs md:text-sm text-[#ffe8ec]/90">
                  {openedIds.includes(todayItem.id)
                    ? "Ya la abriste hoy · Toca para volver a leerla"
                    : "Lista para abrir · Toca aquí para descubrirla"}
                </p>
              </div>

              <div className="relative z-10 shrink-0 w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-[#fffaf2]/15 border border-[#f7dca0]/35 flex items-center justify-center">
                <ChristmasIllustration
                  day={todayItem.id}
                  className="w-9 h-9 md:w-10 md:h-10"
                />
              </div>
            </button>
          </section>
        )}

        {/* Mismo tamaño de card en la cuadrícula, mostrando solo las de hoy y anteriores */}
        <main className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3.5 md:gap-4">
          {activeCards.map((item, index) => {
            const isToday = item.date === todayKey;
            const isOpened = openedIds.includes(item.id);
            const theme = STAMP_THEMES[item.stamp];

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleOpenDay(item)}
                style={{ animationDelay: `${index * 110}ms` }}
                className={`animate-card-reveal stamp-border ${theme.surface} ${theme.border} ${
                  theme.text
                } relative overflow-hidden rounded-2xl p-4 md:p-3.5 text-left transition-all duration-150 flex flex-col justify-between min-h-[124px] md:min-h-[140px] hover:-translate-y-1 shadow-md cursor-pointer ${
                  isToday ? "ring-2 ring-[#f4b942]" : ""
                }`}
              >
                <ChristmasIllustration
                  day={item.id}
                  className="w-11 h-11 opacity-12 absolute -bottom-1 -right-1 pointer-events-none"
                />

                <div className="relative z-10 flex items-center justify-between w-full gap-2">
                  <div className="flex flex-col">
                    <span className="font-editorial text-2xl md:text-xl font-bold leading-none">
                      {item.day}
                    </span>
                    <span className="text-[10px] opacity-75 mt-0.5">
                      {item.date.startsWith("2027-") ? "Ene 2027" : "Dic 2026"}
                    </span>
                  </div>

                  {isOpened ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                  ) : (
                    <ChristmasIllustration
                      day={item.id}
                      className="w-6 h-6 shrink-0"
                    />
                  )}
                </div>

                <div className="relative z-10 mt-3">
                  <span
                    className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-semibold ${theme.badge}`}
                  >
                    {item.tag || "Detalle"}
                  </span>

                  <p className="text-xs font-semibold mt-1.5 line-clamp-2 leading-snug">
                    {item.title || "Sorpresa del día"}
                  </p>
                </div>

                <ChevronRight className="w-4 h-4 opacity-45 absolute bottom-3.5 right-3 hidden sm:block z-10" />
              </button>
            );
          })}
        </main>

        {nextUpcomingDay && (
          <div className="mt-7 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#fffaf2]/10 border border-[#f7dca0]/30 text-xs text-[#f7dca0]">
              <CalendarHeart className="w-4 h-4 text-[#f4b942]" />
              <span>
                La siguiente card aparecerá el{" "}
                {formatHumanDate(nextUpcomingDay.date)}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Modal de sorpresa */}
      {selectedDay && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/65 backdrop-blur-xs p-0 sm:p-4"
          onClick={handleCloseDayModal}
        >
          <div
            className="bg-[#fffaf2] text-[#1b3b2c] border-t-2 sm:border-2 border-[#e9c46a] rounded-t-3xl sm:rounded-3xl max-w-md w-full p-6 shadow-2xl relative max-h-[88vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={handleCloseDayModal}
              aria-label="Cerrar"
              className="absolute top-4 right-4 p-2 rounded-full text-[#1b4332]/70 hover:text-[#1b4332] hover:bg-[#1b4332]/10 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 mb-2">
              <ChristmasIllustration
                day={selectedDay.id}
                className="w-7 h-7"
              />
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#1b4332]/12 text-[#1b4332]">
                <Gift className="w-3.5 h-3.5 text-[#b51726]" />
                {formatHumanDate(selectedDay.date)} ·{" "}
                {selectedDay.tag || "Detalle"}
              </span>
            </div>

            <h3 className="font-editorial text-2xl font-bold text-[#8f1422] mb-3">
              {selectedDay.title || "Sorpresa del día"}
            </h3>

            {selectedDay.imageUrl && (
              <img
                src={selectedDay.imageUrl}
                alt={selectedDay.title}
                className="w-full h-48 object-cover rounded-2xl mb-4 border border-[#e9c46a]/60"
              />
            )}

            <p className="text-[#1b3b2c] leading-relaxed text-sm md:text-base whitespace-pre-line">
              {selectedDay.message}
            </p>

            {selectedDay.quote && (
              <blockquote className="mt-4 p-3.5 rounded-2xl bg-[#f3e5c8]/70 border-l-4 border-[#b51726] text-xs md:text-sm italic text-[#1b3b2c]">
                {selectedDay.quote}
              </blockquote>
            )}

            {spotifyEmbedUrl && (
              <div className="mt-4 overflow-hidden rounded-2xl border border-[#e9c46a]/70 shadow-xs">
                <iframe
                  src={spotifyEmbedUrl}
                  width="100%"
                  height="80"
                  allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                  loading="lazy"
                  title={`Reproductor de ${selectedDay.title}`}
                  className="block"
                />
              </div>
            )}

            <div className="mt-6 flex flex-col gap-2.5">
              {hasLetter && (
                <button
                  type="button"
                  onClick={() => {
                    setLetterImageError(false);
                    setIsLetterOpen(true);
                  }}
                  className="w-full py-2.5 px-4 rounded-xl bg-[#f4b942] hover:bg-[#e5aa32] text-[#2b070c] text-sm font-bold flex items-center justify-center gap-2 transition cursor-pointer"
                >
                  <MailOpen className="w-4 h-4" />
                  {selectedDay.letterButtonLabel || "Abrir"}
                </button>
              )}

              {selectedDay.linkUrl && (
                <a
                  href={selectedDay.linkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-4 rounded-xl bg-[#1b4332] hover:bg-[#143326] text-[#fffaf2] text-sm font-semibold flex items-center justify-center gap-2 transition"
                >
                  <ExternalLink className="w-4 h-4" />
                  {selectedDay.linkLabel || "Abrir en Spotify"}
                </a>
              )}

              <a
                href={getWhatsAppUrl(selectedDay)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-4 rounded-xl bg-[#b51726] hover:bg-[#94111d] text-white text-sm font-semibold flex items-center justify-center gap-2 transition"
              >
                <MessageCircle className="w-4 h-4" />
                Responder
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Modal de carta y foto (Día 25) */}
      {selectedDay && isLetterOpen && hasLetter && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/75 backdrop-blur-xs p-4"
          onClick={() => setIsLetterOpen(false)}
        >
          <div
            className="bg-[#fffaf2] text-[#1b3b2c] border-2 border-[#e9c46a] rounded-3xl max-w-md w-full p-6 shadow-2xl relative max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setIsLetterOpen(false)}
              aria-label="Cerrar carta"
              className="absolute top-4 right-4 p-2 rounded-full text-[#1b4332]/70 hover:text-[#1b4332] hover:bg-[#1b4332]/10 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="font-editorial text-2xl font-bold text-[#8f1422] mb-3 pr-8">
              {selectedDay.letterTitle || "Para ti, Emi"}
            </h3>

            {selectedDay.letterImageUrl && !letterImageError && (
              <img
                src={selectedDay.letterImageUrl}
                alt={selectedDay.letterTitle || "Foto de Navidad"}
                onError={() => setLetterImageError(true)}
                className="w-full max-h-[55vh] object-contain rounded-2xl mb-4 border border-[#e9c46a]/60"
              />
            )}

            {selectedDay.letterImageUrl && letterImageError && (
              <div className="mb-4 p-3 rounded-2xl bg-[#f3e5c8]/80 border border-[#e9c46a]/70 text-xs text-[#8f1422]">
                No se encontró la imagen en <code>public{selectedDay.letterImageUrl}</code>. Verifica el nombre o extensión del archivo.
              </div>
            )}

            <p className="text-[#1b3b2c] leading-relaxed text-sm md:text-base whitespace-pre-line">
              {selectedDay.letterBody || ""}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}