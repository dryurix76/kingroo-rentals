import { useState, useEffect, useRef, useCallback } from "react";

/* ─── REAL SVG LOGO ─────────────────────────────────────────── */
const KingRooLogo = ({ height = 44, forDarkBg = true }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    xmlnsXlink="http://www.w3.org/1999/xlink"
    viewBox="0 0 141 38"
    height={height}
    style={{ display: "block" }}
  >
    <g id="Layer_2">
      <g>
        <path fill="#009A9E" d="M92.858,5.232c0.288,0,0.533,0.105,0.731,0.314c0.202,0.208,0.301,0.459,0.301,0.75v5.756c0,0.291-0.099,0.536-0.301,0.736c-0.198,0.2-0.443,0.299-0.731,0.299v2.238c0.905,0,1.676-0.323,2.31-0.969c0.633-0.645,0.95-1.414,0.95-2.304V6.296c0-0.89-0.317-1.659-0.95-2.305c-0.634-0.646-1.404-0.968-2.31-0.968H80.127v0l-0.049,0h-0.723v0.008l-2.066,0.023l7.643,9.17h-2.612h-2.219H80.08v10.419h2.239v-8.173h4.484l6.992,8.391l2.84-0.031L81.929,5.186L92.858,5.232z"/>
        <path fill="#009A9E" d="M115.25,2.996h-13.045c-0.907,0-1.676,0.318-2.31,0.955c-0.633,0.637-0.949,1.409-0.949,2.318v13.093c0,0.909,0.316,1.682,0.949,2.319c0.634,0.637,1.402,0.954,2.31,0.954h13.045c0.906,0,1.678-0.317,2.311-0.954c0.634-0.638,0.951-1.41,0.951-2.319V6.269c0-0.909-0.317-1.681-0.951-2.318C116.928,3.314,116.156,2.996,115.25,2.996 M116.31,19.362c0,0.291-0.103,0.542-0.311,0.75c-0.209,0.209-0.459,0.314-0.749,0.314h-13.045c-0.289,0-0.538-0.105-0.746-0.314c-0.209-0.208-0.313-0.459-0.313-0.75V6.269c0-0.291,0.104-0.541,0.313-0.75c0.208-0.208,0.457-0.313,0.746-0.313h13.045c0.29,0,0.54,0.105,0.749,0.313c0.208,0.209,0.311,0.459,0.311,0.75V19.362z"/>
        <path fill="#009A9E" d="M140.063,3.951c-0.637-0.637-1.407-0.955-2.312-0.955h-13.045c-0.905,0-1.676,0.318-2.309,0.955c-0.637,0.637-0.952,1.409-0.952,2.318v13.093c0,0.909,0.315,1.682,0.952,2.319c0.633,0.637,1.403,0.954,2.309,0.954h13.045c0.904,0,1.675-0.317,2.312-0.954c0.633-0.638,0.949-1.41,0.949-2.319V6.269C141.013,5.36,140.696,4.588,140.063,3.951 M138.812,19.362c0,0.291-0.104,0.542-0.313,0.75c-0.209,0.209-0.457,0.314-0.747,0.314h-13.045c-0.289,0-0.539-0.105-0.748-0.314c-0.208-0.208-0.312-0.459-0.312-0.75V6.269c0-0.291,0.104-0.541,0.312-0.75c0.209-0.208,0.459-0.313,0.748-0.313h13.045c0.29,0,0.538,0.105,0.747,0.313c0.209,0.209,0.313,0.459,0.313,0.75V19.362z"/>
        <path fill={forDarkBg ? "#e0e0e0" : "#606060"} d="M22.558,35.05v-6.335h5.268c0.293,0,0.542,0.103,0.746,0.311s0.308,0.457,0.308,0.746v1.86c0,0.287-0.104,0.534-0.308,0.743s-0.453,0.314-0.746,0.314h-0.966l1.985,2.352v0.009h-0.94l-1.975-2.36l-2.661-0.01v2.37H22.558z M23.611,31.965h4.215c0.094,0,0.173-0.03,0.237-0.097c0.064-0.064,0.097-0.143,0.097-0.236v-1.86c0-0.095-0.033-0.176-0.097-0.244c-0.064-0.066-0.143-0.1-0.237-0.1h-4.215c-0.094,0-0.174,0.033-0.241,0.1c-0.067,0.068-0.102,0.149-0.102,0.244v1.86c0,0.094,0.035,0.172,0.102,0.236C23.437,31.935,23.517,31.965,23.611,31.965"/>
        <polygon fill={forDarkBg ? "#e0e0e0" : "#606060"} points="37.761,35.05 37.761,28.705 43.531,28.705 43.531,29.418 38.472,29.418 38.472,31.516 42.538,31.516 42.538,32.237 38.472,32.237 38.472,34.336 43.531,34.336 43.531,35.05"/>
        <polygon fill={forDarkBg ? "#e0e0e0" : "#606060"} points="52.412,35.05 52.412,28.705 53.387,28.705 58.023,34.24 58.023,28.705 58.734,28.705 58.734,35.05 57.759,35.05 53.123,29.516 53.123,35.05"/>
        <polygon fill={forDarkBg ? "#e0e0e0" : "#606060"} points="70.149,35.05 70.149,29.418 67.339,29.418 67.339,28.705 73.66,28.705 73.66,29.418 70.86,29.418 70.86,35.05"/>
        <path fill={forDarkBg ? "#e0e0e0" : "#606060"} d="M82.267,35.05v-5.288c0-0.293,0.102-0.544,0.307-0.749c0.206-0.205,0.454-0.308,0.748-0.308h4.214c0.294,0,0.54,0.103,0.748,0.308c0.204,0.205,0.307,0.456,0.307,0.749v5.288h-0.713v-2.318h-4.898v2.318H82.267z M82.979,32.019h4.898v-2.257c0-0.095-0.032-0.175-0.101-0.241c-0.067-0.067-0.146-0.103-0.241-0.103h-4.214c-0.095,0-0.174,0.035-0.241,0.103c-0.068,0.066-0.102,0.146-0.102,0.241V32.019z"/>
        <polygon fill={forDarkBg ? "#e0e0e0" : "#606060"} points="97.195,35.05 97.195,28.696 97.904,28.696 97.904,34.336 103.516,34.336 103.516,35.05"/>
        <path fill={forDarkBg ? "#e0e0e0" : "#606060"} d="M113.177,35.05c-0.294,0-0.543-0.103-0.747-0.31c-0.207-0.205-0.309-0.453-0.309-0.749v-0.245h0.712v0.245c0,0.095,0.032,0.177,0.101,0.243c0.067,0.067,0.148,0.102,0.243,0.102h4.213c0.094,0,0.175-0.034,0.241-0.102c0.067-0.066,0.101-0.148,0.101-0.243v-1.417c0-0.094-0.033-0.174-0.101-0.239c-0.066-0.063-0.147-0.098-0.241-0.098h-4.213c-0.294,0-0.543-0.104-0.747-0.312c-0.207-0.208-0.309-0.457-0.309-0.744v-1.42c0-0.294,0.102-0.544,0.309-0.749c0.204-0.205,0.453-0.308,0.747-0.308h4.213c0.294,0,0.542,0.103,0.747,0.308s0.307,0.455,0.307,0.749v0.247h-0.712v-0.247c0-0.095-0.033-0.176-0.101-0.241c-0.066-0.067-0.147-0.103-0.241-0.103h-4.213c-0.095,0-0.176,0.035-0.243,0.103c-0.068,0.065-0.101,0.146-0.101,0.241v1.42c0,0.095,0.032,0.173,0.101,0.236c0.067,0.066,0.148,0.098,0.243,0.098h4.213c0.294,0,0.542,0.104,0.747,0.313c0.205,0.208,0.307,0.457,0.307,0.745v1.417c0,0.296-0.102,0.544-0.307,0.749c-0.205,0.207-0.453,0.31-0.747,0.31H113.177z"/>
        <path fill="#009A9E" d="M70.198,2.95L60.539,14.5l2.983,0.031l0.02-0.024h3.87v4.855c0,0.291-0.105,0.542-0.312,0.75c-0.208,0.209-0.458,0.314-0.748,0.314H53.307c-0.291,0-0.539-0.105-0.748-0.314c-0.208-0.208-0.313-0.459-0.313-0.75V6.269c0-0.291,0.104-0.541,0.313-0.75c0.208-0.208,0.457-0.313,0.748-0.313h9.701V2.996h-9.701c-0.906,0-1.676,0.318-2.311,0.955c-0.634,0.636-0.952,1.409-0.952,2.318v13.093c0,0.91,0.317,1.682,0.952,2.319c0.635,0.637,1.404,0.954,2.311,0.954h13.044c0.905,0,1.675-0.317,2.31-0.954c0.635-0.638,0.951-1.409,0.951-2.319v-7.092h-4.2l7.768-9.289L70.198,2.95z"/>
        <polygon fill="#009A9E" points="44.802,20.126 30.452,2.996 27.436,2.996 27.436,22.636 29.638,22.636 29.638,5.505 43.985,22.636 47.003,22.636 47.003,2.996 44.802,2.996"/>
        <rect x="21.512" y="2.996" fill="#009A9E" width="2.229" height="19.64"/>
        <polygon fill="#009A9E" points="18.63,3.023 18.63,2.996 15.805,2.996 8.522,11.698 2.218,11.698 2.218,2.996 -0.012,2.996 -0.012,22.636 2.218,22.636 2.218,13.934 8.522,13.934 15.805,22.636 18.658,22.636 18.658,22.607 10.451,12.815"/>
      </g>
    </g>
  </svg>
);

/* ─── HERO SLIDES ─────────────────────────────────────────────── */
const heroSlides = [
  {
    url: "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?w=1800&q=85",
    title: "Vive el Caribe",
    subtitle: "en su máximo esplendor",
    location: "Tulum · Quintana Roo",
    tag: "🌊 Aguas turquesas cristalinas",
  },
  {
    url: "https://images.unsplash.com/photo-1552074284-5e88ef1aef18?w=1800&q=85",
    title: "Paraíso Privado",
    subtitle: "exclusivo para ti",
    location: "Cancún · Zona Hotelera",
    tag: "🏖 Playas de arena blanca",
  },
  {
    url: "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?w=1800&q=85",
    title: "Lujo sin límites",
    subtitle: "cada detalle perfecto",
    location: "Cancún · Quintana Roo",
    tag: "🏆 Airbnb Superhost Certificado",
  },
  {
    url: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1800&q=85",
    title: "El Caribe Mexicano",
    subtitle: "te espera",
    location: "Tulum · Riviera Maya",
    tag: "🌴 Naturaleza & lujo fusionados",
  },
  {
    url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1800&q=85",
    title: "Memorias eternas",
    subtitle: "en propiedades exclusivas",
    location: "Quintana Roo · México",
    tag: "✨ Experiencias únicas garantizadas",
  },
];

const properties = [
  {
    id: 1,
    name: "Casa Cancún",
    subtitle: "Villa de Lujo con Rooftop Privado",
    badge: "🏆 Airbnb Top Host",
    price: 465,
    guests: 8, bedrooms: 3, bathrooms: 3,
    location: "Cancún, Quintana Roo",
    rating: 4.97, reviews: 127,
    airbnbId: "XXXXXXX", // ← reemplazar con tu ID real
    icalUrl: "", // ← se llenará con tu iCal URL
    tags: ["Rooftop", "BBQ", "Jacuzzi", "Vista Panorámica"],
    description: "Una experiencia de lujo inigualable en el corazón de Cancún. Esta villa de tres pisos combina el diseño contemporáneo mexicano con comodidades de clase mundial. Su rooftop privado con jacuzzi, área de BBQ y camastros es el escenario perfecto para atardeceres mágicos sobre la laguna.",
    amenities: ["Rooftop Privado", "Jacuzzi", "BBQ Weber", "A/C en todos los cuartos", "Cocina gourmet", "Smart TV 65\"", "WiFi fibra óptica", "Estacionamiento", "Seguridad 24/7", "Área comedor exterior"],
    images: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=900&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900&q=80",
      "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?w=900&q=80",
    ],
    reviewList: [
      { name: "María G.", flag: "🇲🇽", rating: 5, date: "Febrero 2024", text: "Absolutamente espectacular. El rooftop con jacuzzi era nuestro lugar favorito. Anfitrión increíblemente atento." },
      { name: "James T.", flag: "🇺🇸", rating: 5, date: "Enero 2024", text: "Best rental experience in Cancún. The rooftop views are breathtaking. We'll definitely be back!" },
      { name: "Carlos M.", flag: "🇨🇴", rating: 5, date: "Diciembre 2023", text: "La casa es exactamente como en las fotos, incluso mejor. El equipo de King Roo nos facilitó todo." },
    ]
  },
  {
    id: 2,
    name: "Casa Nova",
    subtitle: "Diseño Exclusivo & Arquitectura Contemporánea",
    badge: "⭐ Superhost Favorito",
    price: 385,
    guests: 6, bedrooms: 2, bathrooms: 2,
    location: "Cancún, Quintana Roo",
    rating: 4.95, reviews: 89,
    airbnbId: "XXXXXXX",
    icalUrl: "",
    tags: ["Diseño Exclusivo", "Patio Verde", "Minimalista", "Nueva Construcción"],
    description: "Elegancia minimalista en su máxima expresión. Casa Nova es una obra de arquitectura contemporánea recién construida, donde cada detalle ha sido cuidadosamente curado. Paredes de vidrio que invitan la luz natural, jardín vertical y una cocina de isla que combina funcionalidad con estética.",
    amenities: ["Jardín Vertical Privado", "Cocina con isla", "Comedor de diseño", "A/C inverter", "Smart TV 65\"", "WiFi ultra rápido", "Lavadora/Secadora", "Estacionamiento", "Alarma", "Patio privado"],
    images: [
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=900&q=80",
      "https://images.unsplash.com/photo-1600573472592-401b489a3cdc?w=900&q=80",
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=900&q=80",
    ],
    reviewList: [
      { name: "Sofia R.", flag: "🇦🇷", rating: 5, date: "Marzo 2024", text: "La casa es una obra de arte. Diseño impecable, todo funciona perfectamente. King Roo es top tier." },
      { name: "Michael B.", flag: "🇬🇧", rating: 5, date: "Febrero 2024", text: "Stunning modern property. Absolutely loved the private garden wall. Super clean and comfortable." },
      { name: "Ana P.", flag: "🇧🇷", rating: 5, date: "Enero 2024", text: "Perfeita! A casa é linda, moderna e muito confortável. Adoramos cada detalhe." },
    ]
  },
  {
    id: 3,
    name: "Penthouse Laguna",
    subtitle: "Penthouse Espectacular con Vista 180° al Mar",
    badge: "👑 Luxury Collection",
    price: 595,
    guests: 10, bedrooms: 4, bathrooms: 3,
    location: "Cancún, Quintana Roo",
    rating: 5.0, reviews: 54,
    airbnbId: "XXXXXXX",
    icalUrl: "",
    tags: ["Vista al Mar", "Penthouse", "Lujo Total", "Torre Premium"],
    description: "El summum del lujo en Cancún. Este penthouse de última planta ofrece vistas de 180° al Mar Caribe y la Laguna de Nichupté que te dejarán sin palabras. Con su cocina gourmet blanca y materiales premium en cada rincón, es la elección de quienes no aceptan menos que lo mejor.",
    amenities: ["Vista 180° al Mar", "Terraza panorámica", "Cocina gourmet", "Sala con vista", "Comedor frente al mar", "A/C central", "Smart Home", "Seguridad premium", "Gym acceso", "Alberca del edificio"],
    images: [
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=900&q=80",
      "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?w=900&q=80",
      "https://images.unsplash.com/photo-1615529328331-f8917597711f?w=900&q=80",
    ],
    reviewList: [
      { name: "Roberto V.", flag: "🇲🇽", rating: 5, date: "Abril 2024", text: "Las vistas son de otro nivel. Despertarse con el Caribe frente a ti es un sueño. 100% recomendado." },
      { name: "Emma L.", flag: "🇫🇷", rating: 5, date: "Marzo 2024", text: "Vue imprenable sur la mer. L'appartement est luxueux et parfaitement équipé. King Roo est exceptionnel." },
      { name: "David K.", flag: "🇺🇸", rating: 5, date: "Febrero 2024", text: "Words can't describe the view. Best Airbnb experience of my life. Worth every penny." },
    ]
  }
];

const paymentMethods = [
  { name: "Zelle", icon: "💚", label: "Instantáneo" },
  { name: "PayPal", icon: "🅿️", label: "Seguro" },
  { name: "USDT", icon: "₮", label: "Tether TRC20" },
  { name: "USDC", icon: "◎", label: "Stablecoin" },
  { name: "Bitcoin", icon: "₿", label: "BTC" },
  { name: "Binance Pay", icon: "🟡", label: "Crypto" },
  { name: "SPEI / Wire", icon: "🏦", label: "Transferencia" },
  { name: "Efectivo USD", icon: "💵", label: "En persona" },
];

/* ─── HELPERS ─────────────────────────────────────────────────── */
function Stars({ rating, size = 14 }) {
  return (
    <span style={{ display: "inline-flex", gap: 1 }}>
      {[1,2,3,4,5].map(i => (
        <span key={i} style={{ fontSize: size, color: i <= Math.round(rating) ? "#009A9E" : "#2A3A50" }}>★</span>
      ))}
    </span>
  );
}

/* ─── HERO SLIDER ─────────────────────────────────────────────── */
function HeroSlider({ onCTA }) {
  const [current, setCurrent] = useState(0);
  const [transitioning, setTransitioning] = useState(false);
  const timerRef = useRef(null);

  const goTo = useCallback((idx) => {
    if (transitioning) return;
    setTransitioning(true);
    setTimeout(() => {
      setCurrent(idx);
      setTransitioning(false);
    }, 500);
  }, [transitioning]);

  useEffect(() => {
    timerRef.current = setInterval(() => {
      goTo((current + 1) % heroSlides.length);
    }, 5500);
    return () => clearInterval(timerRef.current);
  }, [current, goTo]);

  const slide = heroSlides[current];

  return (
    <section style={{ position: "relative", height: "100vh", minHeight: 700, overflow: "hidden" }}>
      {/* Background images — all mounted, only current visible */}
      {heroSlides.map((s, i) => (
        <div key={i} style={{
          position: "absolute", inset: 0,
          backgroundImage: `url(${s.url})`,
          backgroundSize: "cover", backgroundPosition: "center",
          opacity: i === current ? 1 : 0,
          transition: "opacity 1.2s cubic-bezier(0.4,0,0.2,1)",
          filter: "brightness(0.38)",
        }} />
      ))}

      {/* Gradient overlay */}
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg,rgba(4,12,24,0.88) 0%,rgba(0,154,158,0.12) 60%,rgba(4,12,24,0.5) 100%)" }} />

      {/* Decorative lines */}
      <div style={{ position: "absolute", top: "18%", right: "8%", width: 1, height: 180, background: "linear-gradient(to bottom,transparent,#009A9E55,transparent)" }} />
      <div style={{ position: "absolute", bottom: "18%", left: "6%", width: 100, height: 1, background: "linear-gradient(to right,transparent,#009A9E55,transparent)" }} />

      {/* Content */}
      <div style={{ position: "relative", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", maxWidth: 1200, margin: "0 auto", padding: "0 48px" }}>
        {/* Location pill */}
        <div key={`loc-${current}`} style={{
          display: "inline-flex", alignItems: "center", gap: 8,
          background: "rgba(0,154,158,0.12)", border: "1px solid rgba(0,154,158,0.4)",
          borderRadius: 100, padding: "6px 18px", fontSize: 12, color: "#009A9E",
          letterSpacing: 2, textTransform: "uppercase", marginBottom: 24,
          fontWeight: 600, width: "fit-content",
          opacity: transitioning ? 0 : 1, transform: transitioning ? "translateY(10px)" : "translateY(0)",
          transition: "opacity 0.6s ease 0.3s, transform 0.6s ease 0.3s",
        }}>
          📍 {slide.location}
        </div>

        <h1 key={`h1-${current}`} style={{
          fontFamily: "'Playfair Display', Georgia, serif",
          fontSize: "clamp(46px,6.5vw,90px)", fontWeight: 700,
          lineHeight: 1.05, color: "#F0F8FF", marginBottom: 12,
          opacity: transitioning ? 0 : 1, transform: transitioning ? "translateY(20px)" : "translateY(0)",
          transition: "opacity 0.7s ease 0.1s, transform 0.7s ease 0.1s",
        }}>
          {slide.title}<br />
          <span style={{ color: "#009A9E", fontStyle: "italic" }}>{slide.subtitle}</span>
        </h1>

        <div key={`tag-${current}`} style={{
          display: "inline-flex", alignItems: "center", gap: 8, marginBottom: 36,
          opacity: transitioning ? 0 : 1, transition: "opacity 0.6s ease 0.5s",
          width: "fit-content",
        }}>
          <span style={{ fontSize: 16, color: "#B0D4D6", letterSpacing: 0.5 }}>{slide.tag}</span>
        </div>

        <p style={{ fontSize: 17, color: "#8FBFC2", lineHeight: 1.75, maxWidth: 520, marginBottom: 40 }}>
          Propiedades exclusivas de lujo en Cancún y Quintana Roo. Superanfitriones con más de 500 estancias perfectas. Tu paraíso privado te espera.
        </p>

        <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
          <button onClick={onCTA} style={{
            padding: "15px 36px", background: "linear-gradient(135deg,#009A9E,#00BCC0)",
            border: "none", borderRadius: 100, color: "#040C18",
            fontWeight: 800, fontSize: 14, cursor: "pointer",
            letterSpacing: 0.5, transition: "all 0.3s",
            boxShadow: "0 8px 28px rgba(0,154,158,0.4)",
          }}
          onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = "0 14px 36px rgba(0,154,158,0.55)"; }}
          onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = "0 8px 28px rgba(0,154,158,0.4)"; }}>
            Ver Propiedades →
          </button>
          <button onClick={() => document.getElementById("services")?.scrollIntoView({behavior:"smooth"})} style={{
            padding: "15px 36px", background: "none",
            border: "1px solid rgba(240,248,255,0.35)", borderRadius: 100,
            color: "#F0F8FF", fontWeight: 600, fontSize: 14, cursor: "pointer",
            letterSpacing: 0.5, transition: "all 0.3s",
          }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = "#009A9E"; e.currentTarget.style.color = "#009A9E"; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(240,248,255,0.35)"; e.currentTarget.style.color = "#F0F8FF"; }}>
            Administra tu Propiedad
          </button>
        </div>

        {/* Stats */}
        <div style={{ display: "flex", gap: 44, marginTop: 60, paddingTop: 40, borderTop: "1px solid rgba(255,255,255,0.08)", flexWrap: "wrap" }}>
          {[["500+","Estancias"], ["4.98★","Rating"], ["3","Propiedades"], ["24/7","Soporte"]].map(([v, l]) => (
            <div key={l}>
              <div style={{ fontFamily: "'Playfair Display',serif", fontSize: 28, fontWeight: 700, color: "#009A9E" }}>{v}</div>
              <div style={{ fontSize: 11, color: "#6A9EA0", letterSpacing: 1, textTransform: "uppercase" }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Slide dots */}
      <div style={{ position: "absolute", bottom: 36, left: "50%", transform: "translateX(-50%)", display: "flex", gap: 8, alignItems: "center" }}>
        {heroSlides.map((_, i) => (
          <button key={i} onClick={() => goTo(i)} style={{
            width: i === current ? 32 : 8, height: 8, borderRadius: 4,
            background: i === current ? "#009A9E" : "rgba(255,255,255,0.3)",
            border: "none", cursor: "pointer", transition: "all 0.4s",
            padding: 0,
          }} />
        ))}
      </div>

      {/* Arrows */}
      {[
        { dir: "left", action: () => goTo((current - 1 + heroSlides.length) % heroSlides.length), symbol: "‹", pos: { left: 24 } },
        { dir: "right", action: () => goTo((current + 1) % heroSlides.length), symbol: "›", pos: { right: 24 } },
      ].map(btn => (
        <button key={btn.dir} onClick={btn.action} style={{
          position: "absolute", top: "50%", ...btn.pos,
          transform: "translateY(-50%)",
          background: "rgba(0,0,0,0.3)", backdropFilter: "blur(8px)",
          border: "1px solid rgba(0,154,158,0.3)", color: "#009A9E",
          borderRadius: "50%", width: 44, height: 44,
          cursor: "pointer", fontSize: 24, transition: "all 0.2s",
          display: "flex", alignItems: "center", justifyContent: "center",
        }}
        onMouseEnter={e => { e.currentTarget.style.background = "rgba(0,154,158,0.2)"; }}
        onMouseLeave={e => { e.currentTarget.style.background = "rgba(0,0,0,0.3)"; }}>
          {btn.symbol}
        </button>
      ))}

      {/* Scroll cue */}
      <div style={{ position: "absolute", bottom: 80, right: 48, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
        <span style={{ fontSize: 9, color: "#6A9EA0", letterSpacing: 3, textTransform: "uppercase", writingMode: "vertical-rl" }}>Scroll</span>
        <div style={{ width: 1, height: 44, background: "linear-gradient(to bottom,#009A9E,transparent)" }} />
      </div>
    </section>
  );
}

/* ─── CALENDAR ─────────────────────────────────────────────────── */
function Calendar({ selectedDates, onSelect, blockedDays = [] }) {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const today = new Date(); today.setHours(0,0,0,0);

  const fmt = (d) => `${year}-${String(month+1).padStart(2,"0")}-${String(d).padStart(2,"0")}`;
  const handleDay = (d) => {
    if (blockedDays.includes(d) || new Date(year,month,d) < today) return;
    const ds = fmt(d);
    if (!selectedDates.start || (selectedDates.start && selectedDates.end)) onSelect({ start: ds, end: null });
    else if (ds > selectedDates.start) onSelect({ ...selectedDates, end: ds });
    else onSelect({ start: ds, end: null });
  };
  const inRange = (d) => {
    if (!selectedDates.start || !selectedDates.end) return false;
    return fmt(d) > selectedDates.start && fmt(d) < selectedDates.end;
  };

  return (
    <div>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16 }}>
        <button onClick={() => setCurrentMonth(new Date(year,month-1))} style={{ background:"none", border:"1px solid #1E3354", color:"#009A9E", borderRadius:8, padding:"6px 12px", cursor:"pointer", fontSize:16 }}>‹</button>
        <span style={{ color:"#E0F0F1", fontWeight:600, textTransform:"capitalize" }}>
          {currentMonth.toLocaleString("es-MX",{month:"long",year:"numeric"})}
        </span>
        <button onClick={() => setCurrentMonth(new Date(year,month+1))} style={{ background:"none", border:"1px solid #1E3354", color:"#009A9E", borderRadius:8, padding:"6px 12px", cursor:"pointer", fontSize:16 }}>›</button>
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(7,1fr)", gap:2, marginBottom:4 }}>
        {["D","L","M","X","J","V","S"].map(d => <div key={d} style={{ textAlign:"center", fontSize:10, color:"#6A9EA0", padding:"4px 0", fontWeight:700, letterSpacing:1 }}>{d}</div>)}
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(7,1fr)", gap:2 }}>
        {Array.from({length:firstDay},(_,i)=><div key={`e${i}`}/>)}
        {Array.from({length:daysInMonth},(_,i)=>{
          const d=i+1, isPast=new Date(year,month,d)<today, isBlocked=blockedDays.includes(d);
          const isSel=fmt(d)===selectedDates.start||fmt(d)===selectedDates.end;
          const isRange=inRange(d);
          return (
            <button key={d} onClick={()=>handleDay(d)} disabled={isPast||isBlocked} style={{
              background:isSel?"#009A9E":isRange?"rgba(0,154,158,0.18)":"transparent",
              border:"none", borderRadius:8, padding:"8px 4px",
              fontSize:13, cursor:isPast||isBlocked?"default":"pointer",
              color:isSel?"#040C18":isPast||isBlocked?"#2A3A50":"#E0F0F1",
              fontWeight:isSel?700:400, textDecoration:isBlocked?"line-through":"none",
              transition:"all 0.15s",
            }}>{d}</button>
          );
        })}
      </div>
      <div style={{ display:"flex", gap:14, marginTop:10, fontSize:10, color:"#6A9EA0" }}>
        <span>□ Disponible</span>
        <span style={{color:"#009A9E"}}>■ Seleccionado</span>
        <span style={{textDecoration:"line-through"}}>No disponible</span>
      </div>
    </div>
  );
}

/* ─── PROPERTY CARD ────────────────────────────────────────────── */
function PropertyCard({ property, onSelect }) {
  const [imgIdx, setImgIdx] = useState(0);
  const [hov, setHov] = useState(false);
  return (
    <div onClick={() => onSelect(property)}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{
        background:"linear-gradient(145deg,#0B1A2E,#07111F)",
        border:`1px solid ${hov?"#009A9E":"#152030"}`,
        borderRadius:22, overflow:"hidden", cursor:"pointer",
        transform:hov?"translateY(-10px)":"translateY(0)",
        transition:"all 0.45s cubic-bezier(0.23,1,0.32,1)",
        boxShadow:hov?"0 28px 64px rgba(0,154,158,0.18),0 0 0 1px rgba(0,154,158,0.2)":"0 6px 28px rgba(0,0,0,0.45)",
      }}>
      <div style={{ position:"relative", height:270, overflow:"hidden" }}>
        <img src={property.images[imgIdx]} alt={property.name}
          style={{ width:"100%", height:"100%", objectFit:"cover", transition:"transform 0.7s ease", transform:hov?"scale(1.06)":"scale(1)" }}/>
        <div style={{ position:"absolute", inset:0, background:"linear-gradient(to top,rgba(7,17,31,0.85) 0%,transparent 55%)" }}/>
        <div style={{ position:"absolute", top:14, left:14, background:"rgba(7,17,31,0.82)", backdropFilter:"blur(10px)", border:"1px solid rgba(0,154,158,0.45)", borderRadius:100, padding:"5px 13px", fontSize:11, color:"#009A9E", fontWeight:700, letterSpacing:0.5 }}>{property.badge}</div>
        <div style={{ position:"absolute", top:14, right:14, background:"#009A9E", borderRadius:100, padding:"5px 14px", fontSize:13, color:"#040C18", fontWeight:800 }}>${property.price}/noche</div>
        <div style={{ position:"absolute", bottom:12, left:"50%", transform:"translateX(-50%)", display:"flex", gap:5 }}>
          {property.images.map((_,i)=>(
            <div key={i} onClick={e=>{e.stopPropagation();setImgIdx(i);}} style={{ width:i===imgIdx?22:7, height:7, borderRadius:4, background:i===imgIdx?"#009A9E":"rgba(255,255,255,0.4)", transition:"all 0.3s", cursor:"pointer" }}/>
          ))}
        </div>
      </div>
      <div style={{ padding:"20px 22px 24px" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:6 }}>
          <div>
            <div style={{ fontSize:20, fontWeight:700, color:"#E8F4F5", fontFamily:"'Playfair Display',Georgia,serif" }}>{property.name}</div>
            <div style={{ fontSize:12, color:"#6A9EA0", marginTop:3 }}>{property.subtitle}</div>
          </div>
          <div style={{ display:"flex", alignItems:"center", gap:4, background:"rgba(0,154,158,0.1)", border:"1px solid rgba(0,154,158,0.25)", borderRadius:8, padding:"4px 9px" }}>
            <span style={{ color:"#009A9E", fontSize:12 }}>★</span>
            <span style={{ color:"#E8F4F5", fontSize:13, fontWeight:700 }}>{property.rating}</span>
            <span style={{ color:"#6A9EA0", fontSize:11 }}>({property.reviews})</span>
          </div>
        </div>
        <div style={{ display:"flex", gap:14, margin:"10px 0", fontSize:12, color:"#6A9EA0" }}>
          <span>👥 {property.guests}</span>
          <span>🛏 {property.bedrooms}</span>
          <span>🚿 {property.bathrooms}</span>
          <span>📍 {property.location.split(",")[0]}</span>
        </div>
        <div style={{ display:"flex", gap:5, flexWrap:"wrap", margin:"10px 0 14px" }}>
          {property.tags.map(t=>(
            <span key={t} style={{ fontSize:10, padding:"3px 10px", background:"rgba(0,154,158,0.1)", border:"1px solid rgba(0,154,158,0.3)", borderRadius:100, color:"#009A9E", letterSpacing:0.3 }}>{t}</span>
          ))}
        </div>
        <div style={{ padding:"10px 16px", background:"linear-gradient(135deg,rgba(0,154,158,0.12),rgba(0,154,158,0.04))", border:"1px solid rgba(0,154,158,0.2)", borderRadius:10, fontSize:12, color:"#009A9E", textAlign:"center", fontWeight:600, letterSpacing:0.5 }}>
          Ver disponibilidad y reservar →
        </div>
      </div>
    </div>
  );
}

/* ─── PROPERTY MODAL ───────────────────────────────────────────── */
function PropertyModal({ property, onClose, onAddToCart }) {
  const [imgIdx, setImgIdx] = useState(0);
  const [dates, setDates] = useState({ start:null, end:null });
  const [guests, setGuests] = useState(2);
  const [tab, setTab] = useState("overview");

  const nights = dates.start && dates.end ? Math.round((new Date(dates.end)-new Date(dates.start))/(86400000)) : 0;
  const subtotal = nights * property.price;
  const fee = Math.round(subtotal * 0.12);
  const total = subtotal + fee;

  return (
    <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.93)", zIndex:1000, overflowY:"auto" }}
      onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div style={{ maxWidth:1120, margin:"40px auto", padding:"0 20px 60px" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"20px 0", borderBottom:"1px solid #152030", marginBottom:28 }}>
          <div>
            <div style={{ fontSize:26, fontWeight:700, color:"#E8F4F5", fontFamily:"'Playfair Display',serif" }}>{property.name}</div>
            <div style={{ fontSize:13, color:"#6A9EA0", marginTop:4 }}>{property.subtitle} · {property.location}</div>
          </div>
          <button onClick={onClose} style={{ background:"rgba(255,255,255,0.07)", border:"1px solid #152030", color:"#E8F4F5", borderRadius:"50%", width:40, height:40, cursor:"pointer", fontSize:20, display:"flex", alignItems:"center", justifyContent:"center" }}>×</button>
        </div>

        <div style={{ display:"grid", gridTemplateColumns:"1fr 390px", gap:36 }}>
          {/* Left */}
          <div>
            <div style={{ borderRadius:18, overflow:"hidden", height:420, position:"relative", marginBottom:12 }}>
              <img src={property.images[imgIdx]} alt="" style={{ width:"100%", height:"100%", objectFit:"cover" }}/>
              <div style={{ position:"absolute", top:16, left:16 }}>
                <span style={{ background:"rgba(7,17,31,0.88)", backdropFilter:"blur(8px)", border:"1px solid rgba(0,154,158,0.5)", borderRadius:100, padding:"6px 14px", fontSize:12, color:"#009A9E", fontWeight:700 }}>{property.badge}</span>
              </div>
            </div>
            <div style={{ display:"flex", gap:8, marginBottom:28 }}>
              {property.images.map((img,i)=>(
                <div key={i} onClick={()=>setImgIdx(i)} style={{ flex:1, height:80, borderRadius:10, overflow:"hidden", cursor:"pointer", border:`2px solid ${i===imgIdx?"#009A9E":"transparent"}`, transition:"border-color 0.2s" }}>
                  <img src={img} alt="" style={{ width:"100%", height:"100%", objectFit:"cover" }}/>
                </div>
              ))}
            </div>

            {/* Tabs */}
            <div style={{ display:"flex", borderBottom:"1px solid #152030", marginBottom:0 }}>
              {[["overview","Vista General"],["amenities","Amenidades"],["reviews","Reseñas"]].map(([id,lbl])=>(
                <button key={id} onClick={()=>setTab(id)} style={{
                  background:"none", border:"none",
                  borderBottom:`2px solid ${tab===id?"#009A9E":"transparent"}`,
                  color:tab===id?"#009A9E":"#6A9EA0",
                  padding:"11px 22px", cursor:"pointer", fontSize:13,
                  fontWeight:600, letterSpacing:0.5, transition:"all 0.2s"
                }}>{lbl}</button>
              ))}
            </div>

            {tab==="overview"&&(
              <div style={{ padding:"22px 0" }}>
                <div style={{ display:"flex", gap:14, marginBottom:20, flexWrap:"wrap" }}>
                  {[["👥",`${property.guests} Huéspedes`],["🛏",`${property.bedrooms} Hab.`],["🚿",`${property.bathrooms} Baños`],["⭐",`${property.rating} (${property.reviews})`]].map(([ic,tx])=>(
                    <div key={tx} style={{ flex:"1 1 100px", background:"#0B1A2E", border:"1px solid #152030", borderRadius:12, padding:"14px 10px", textAlign:"center" }}>
                      <div style={{ fontSize:22, marginBottom:4 }}>{ic}</div>
                      <div style={{ fontSize:12, color:"#6A9EA0" }}>{tx}</div>
                    </div>
                  ))}
                </div>
                <p style={{ color:"#8FBFC2", lineHeight:1.85, fontSize:14 }}>{property.description}</p>
              </div>
            )}

            {tab==="amenities"&&(
              <div style={{ padding:"22px 0", display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
                {property.amenities.map(a=>(
                  <div key={a} style={{ display:"flex", alignItems:"center", gap:10, padding:"10px 14px", background:"#0B1A2E", border:"1px solid #152030", borderRadius:10 }}>
                    <span style={{ color:"#009A9E", fontSize:14, fontWeight:700 }}>✓</span>
                    <span style={{ color:"#8FBFC2", fontSize:13 }}>{a}</span>
                  </div>
                ))}
              </div>
            )}

            {tab==="reviews"&&(
              <div style={{ padding:"22px 0" }}>
                <div style={{ display:"flex", alignItems:"center", gap:18, marginBottom:24, padding:"18px 22px", background:"linear-gradient(135deg,rgba(0,154,158,0.1),rgba(0,154,158,0.04))", border:"1px solid rgba(0,154,158,0.2)", borderRadius:14 }}>
                  <div style={{ fontSize:52, fontWeight:700, color:"#009A9E", fontFamily:"'Playfair Display',serif", lineHeight:1 }}>{property.rating}</div>
                  <div>
                    <Stars rating={property.rating} size={20}/>
                    <div style={{ color:"#6A9EA0", fontSize:13, marginTop:5 }}>{property.reviews} reseñas verificadas de Airbnb</div>
                    <div style={{ color:"#009A9E", fontSize:12, marginTop:3, fontWeight:600 }}>🏆 Superhost · Top 1% de anfitriones</div>
                  </div>
                </div>
                {property.reviewList.map((r,i)=>(
                  <div key={i} style={{ padding:"18px 0", borderBottom:"1px solid #152030" }}>
                    <div style={{ display:"flex", justifyContent:"space-between", marginBottom:10 }}>
                      <div style={{ display:"flex", alignItems:"center", gap:12 }}>
                        <div style={{ width:44, height:44, borderRadius:"50%", background:"linear-gradient(135deg,rgba(0,154,158,0.3),rgba(0,80,82,0.3))", border:"1px solid rgba(0,154,158,0.3)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:20 }}>{r.flag}</div>
                        <div>
                          <div style={{ color:"#E8F4F5", fontWeight:600, fontSize:14 }}>{r.name}</div>
                          <div style={{ color:"#6A9EA0", fontSize:11 }}>{r.date}</div>
                        </div>
                      </div>
                      <Stars rating={r.rating}/>
                    </div>
                    <p style={{ color:"#8FBFC2", fontSize:13, lineHeight:1.75, margin:0, fontStyle:"italic" }}>"{r.text}"</p>
                    <div style={{ marginTop:8, fontSize:11, color:"#009A9E", fontWeight:600 }}>Verificado por Airbnb ✓</div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right – booking */}
          <div>
            <div style={{ background:"#0B1A2E", border:"1px solid #152030", borderRadius:22, padding:"26px", position:"sticky", top:20 }}>
              <div style={{ display:"flex", alignItems:"baseline", gap:4, marginBottom:6 }}>
                <span style={{ fontSize:32, fontWeight:800, color:"#009A9E", fontFamily:"'Playfair Display',serif" }}>${property.price}</span>
                <span style={{ color:"#6A9EA0", fontSize:14 }}> USD / noche</span>
              </div>
              <div style={{ display:"flex", alignItems:"center", gap:6, marginBottom:20 }}>
                <Stars rating={property.rating} size={13}/>
                <span style={{ color:"#6A9EA0", fontSize:12 }}>{property.reviews} reseñas · Airbnb</span>
              </div>

              <div style={{ background:"#07111F", border:"1px solid #152030", borderRadius:14, padding:"18px", marginBottom:14 }}>
                <Calendar selectedDates={dates} onSelect={setDates} blockedDays={[5,6,7,14,15,22,23]}/>
              </div>

              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"12px 16px", background:"#07111F", border:"1px solid #152030", borderRadius:10, marginBottom:14 }}>
                <span style={{ color:"#8FBFC2", fontSize:13 }}>👥 Huéspedes</span>
                <div style={{ display:"flex", alignItems:"center", gap:12 }}>
                  <button onClick={()=>setGuests(g=>Math.max(1,g-1))} style={{ background:"#152030", border:"none", color:"#E8F4F5", width:28, height:28, borderRadius:"50%", cursor:"pointer", fontSize:16 }}>−</button>
                  <span style={{ color:"#E8F4F5", fontWeight:700, minWidth:20, textAlign:"center" }}>{guests}</span>
                  <button onClick={()=>setGuests(g=>Math.min(property.guests,g+1))} style={{ background:"#152030", border:"none", color:"#E8F4F5", width:28, height:28, borderRadius:"50%", cursor:"pointer", fontSize:16 }}>+</button>
                </div>
              </div>

              {nights>0&&(
                <div style={{ padding:"14px 16px", background:"#07111F", border:"1px solid rgba(0,154,158,0.2)", borderRadius:10, marginBottom:14 }}>
                  <div style={{ display:"flex", justifyContent:"space-between", color:"#8FBFC2", fontSize:13, marginBottom:8 }}>
                    <span>${property.price} × {nights} noches</span><span>${subtotal}</span>
                  </div>
                  <div style={{ display:"flex", justifyContent:"space-between", color:"#8FBFC2", fontSize:13, marginBottom:8 }}>
                    <span>Cargo de servicio (12%)</span><span>${fee}</span>
                  </div>
                  <div style={{ borderTop:"1px solid #152030", marginTop:10, paddingTop:10, display:"flex", justifyContent:"space-between" }}>
                    <span style={{ color:"#E8F4F5", fontWeight:700 }}>Total USD</span>
                    <span style={{ color:"#009A9E", fontWeight:800, fontSize:18 }}>${total}</span>
                  </div>
                </div>
              )}

              <button onClick={()=>{ if(nights>0){onAddToCart({property,dates,guests,nights,total});onClose();}}}
                style={{ width:"100%", padding:"14px", background:nights>0?"linear-gradient(135deg,#009A9E,#00BCC0)":"#152030", border:"none", borderRadius:12, color:nights>0?"#040C18":"#6A9EA0", fontWeight:800, fontSize:15, cursor:nights>0?"pointer":"default", letterSpacing:0.5, transition:"all 0.3s" }}>
                {nights>0?`Reservar · $${total} USD`:"Selecciona tus fechas"}
              </button>
              <p style={{ textAlign:"center", color:"#6A9EA0", fontSize:11, marginTop:10 }}>Sin cargo hasta confirmar · Cancelación flexible</p>

              <div style={{ marginTop:16, borderTop:"1px solid #152030", paddingTop:14 }}>
                <div style={{ color:"#6A9EA0", fontSize:11, marginBottom:10, textAlign:"center", letterSpacing:0.5 }}>MÉTODOS DE PAGO ACEPTADOS</div>
                <div style={{ display:"flex", flexWrap:"wrap", gap:6, justifyContent:"center" }}>
                  {paymentMethods.map(pm=>(
                    <span key={pm.name} style={{ fontSize:10, padding:"3px 9px", background:"rgba(0,154,158,0.07)", border:"1px solid #152030", borderRadius:6, color:"#8FBFC2" }}>{pm.icon} {pm.name}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── CART DRAWER ──────────────────────────────────────────────── */
function CartDrawer({ cart, onClose, onRemove }) {
  const [payMethod, setPayMethod] = useState(null);
  const [step, setStep] = useState("cart");
  const total = cart.reduce((s,i)=>s+i.total,0);

  const instructions = {
    "Zelle": { detail:"kingroorentals@gmail.com", note:"Incluye nombre + fechas en el memo" },
    "PayPal": { detail:"paypal.me/kingroorentals", note:"Selecciona 'Pago de bienes y servicios'" },
    "USDT":  { detail:"Red TRC20: TKingRoo1234ABCD5678EFGH", note:"Solo red Tron (TRC20)" },
    "USDC":  { detail:"Red TRC20: TKingRoo1234ABCD5678EFGH", note:"Solo red Tron (TRC20)" },
    "Bitcoin":{ detail:"bc1qkingroo1234abcdefgh", note:"Confirma en 1 bloque (~10min)" },
    "Binance Pay":{ detail:"ID: KingRooRentals", note:"Busca por ID o escanea QR" },
    "SPEI / Wire":{ detail:"CLABE: 012345678901234567\nBBVA · King Roo Rentals SA", note:"Referencia: tu nombre + fechas" },
    "Efectivo USD":{ detail:"Cancún, México", note:"Coordinar por WhatsApp" },
  };

  return (
    <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.88)", zIndex:2000, display:"flex", justifyContent:"flex-end" }}
      onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div style={{ width:460, background:"#07111F", borderLeft:"1px solid #152030", height:"100%", overflowY:"auto", padding:"28px 26px" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:26, borderBottom:"1px solid #152030", paddingBottom:18 }}>
          <div style={{ fontSize:20, fontWeight:700, color:"#E8F4F5", fontFamily:"'Playfair Display',serif" }}>🛒 Tu Reservación</div>
          <button onClick={onClose} style={{ background:"rgba(255,255,255,0.07)", border:"1px solid #152030", color:"#E8F4F5", borderRadius:"50%", width:36, height:36, cursor:"pointer", fontSize:18 }}>×</button>
        </div>

        {step==="cart"&&(
          <>
            {cart.length===0?(
              <div style={{ textAlign:"center", padding:"60px 0", color:"#6A9EA0" }}>
                <div style={{ fontSize:52, marginBottom:14 }}>🏖</div>
                <div style={{ fontSize:15 }}>Tu carrito está vacío</div>
                <div style={{ fontSize:12, marginTop:8 }}>Explora nuestras propiedades</div>
              </div>
            ):(
              <>
                {cart.map((item,i)=>(
                  <div key={i} style={{ background:"#0B1A2E", border:"1px solid #152030", borderRadius:14, padding:"18px", marginBottom:14 }}>
                    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
                      <div>
                        <div style={{ color:"#E8F4F5", fontWeight:700, fontFamily:"'Playfair Display',serif", fontSize:17 }}>{item.property.name}</div>
                        <div style={{ color:"#6A9EA0", fontSize:12, marginTop:4 }}>📅 {item.dates.start} → {item.dates.end}</div>
                        <div style={{ color:"#6A9EA0", fontSize:12 }}>👥 {item.guests} huéspedes · {item.nights} noches</div>
                      </div>
                      <button onClick={()=>onRemove(i)} style={{ background:"none", border:"none", color:"#6A9EA0", cursor:"pointer", fontSize:20, lineHeight:1 }}>×</button>
                    </div>
                    <div style={{ marginTop:12, paddingTop:12, borderTop:"1px solid #152030", display:"flex", justifyContent:"space-between" }}>
                      <span style={{ color:"#6A9EA0", fontSize:13 }}>Total</span>
                      <span style={{ color:"#009A9E", fontWeight:800, fontSize:20 }}>${item.total} USD</span>
                    </div>
                  </div>
                ))}
                <div style={{ background:"linear-gradient(135deg,rgba(0,154,158,0.12),rgba(0,154,158,0.04))", border:"1px solid rgba(0,154,158,0.3)", borderRadius:12, padding:"18px", marginBottom:20 }}>
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                    <span style={{ color:"#E8F4F5", fontWeight:700, fontSize:16 }}>TOTAL A PAGAR</span>
                    <span style={{ color:"#009A9E", fontWeight:800, fontSize:26, fontFamily:"'Playfair Display',serif" }}>${total} USD</span>
                  </div>
                </div>
                <button onClick={()=>setStep("payment")} style={{ width:"100%", padding:"15px", background:"linear-gradient(135deg,#009A9E,#00BCC0)", border:"none", borderRadius:12, color:"#040C18", fontWeight:800, fontSize:15, cursor:"pointer" }}>
                  Proceder al Pago →
                </button>
              </>
            )}
          </>
        )}

        {step==="payment"&&(
          <>
            <div style={{ marginBottom:12, color:"#8FBFC2", fontSize:13, fontWeight:600 }}>Selecciona método de pago</div>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, marginBottom:24 }}>
              {paymentMethods.map(pm=>(
                <button key={pm.name} onClick={()=>setPayMethod(pm.name)} style={{
                  background:payMethod===pm.name?"rgba(0,154,158,0.15)":"#0B1A2E",
                  border:`1px solid ${payMethod===pm.name?"#009A9E":"#152030"}`,
                  borderRadius:12, padding:"14px 10px", cursor:"pointer", textAlign:"center", transition:"all 0.2s"
                }}>
                  <div style={{ fontSize:24, marginBottom:5 }}>{pm.icon}</div>
                  <div style={{ color:"#E8F4F5", fontSize:12, fontWeight:700 }}>{pm.name}</div>
                  <div style={{ color:"#6A9EA0", fontSize:10 }}>{pm.label}</div>
                </button>
              ))}
            </div>
            {payMethod&&instructions[payMethod]&&(
              <div style={{ padding:"18px", background:"#0B1A2E", border:"1px solid rgba(0,154,158,0.35)", borderRadius:12, marginBottom:20 }}>
                <div style={{ color:"#009A9E", fontWeight:700, marginBottom:10, fontSize:14 }}>Instrucciones — {payMethod}</div>
                <div style={{ color:"#E8F4F5", fontSize:14, fontWeight:600, marginBottom:6, whiteSpace:"pre-line" }}>{instructions[payMethod].detail}</div>
                <div style={{ color:"#8FBFC2", fontSize:12 }}>💡 {instructions[payMethod].note}</div>
              </div>
            )}
            <div style={{ display:"flex", gap:10 }}>
              <button onClick={()=>setStep("cart")} style={{ flex:1, padding:"12px", background:"none", border:"1px solid #152030", borderRadius:12, color:"#6A9EA0", cursor:"pointer", fontSize:13 }}>← Volver</button>
              {payMethod&&<button onClick={()=>setStep("confirm")} style={{ flex:2, padding:"12px", background:"linear-gradient(135deg,#009A9E,#00BCC0)", border:"none", borderRadius:12, color:"#040C18", fontWeight:800, cursor:"pointer" }}>Confirmar ✓</button>}
            </div>
          </>
        )}

        {step==="confirm"&&(
          <div style={{ textAlign:"center", padding:"40px 16px" }}>
            <div style={{ fontSize:80, marginBottom:20 }}>🎉</div>
            <div style={{ fontSize:24, fontWeight:700, color:"#009A9E", fontFamily:"'Playfair Display',serif", marginBottom:14 }}>¡Reserva Confirmada!</div>
            <p style={{ color:"#8FBFC2", lineHeight:1.8, fontSize:14 }}>Nuestro equipo te contactará en las próximas 2 horas para confirmar el pago y enviarte los detalles del check-in. ¡Prepárate para vivir el Caribe!</p>
            <div style={{ marginTop:24, padding:"18px", background:"#0B1A2E", border:"1px solid rgba(0,154,158,0.3)", borderRadius:12 }}>
              <div style={{ color:"#6A9EA0", fontSize:11, marginBottom:6, letterSpacing:1 }}>WHATSAPP SOPORTE</div>
              <div style={{ color:"#009A9E", fontSize:22, fontWeight:800 }}>+52 998 XXX XXXX</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ─── MAIN APP ─────────────────────────────────────────────────── */
export default function KingRooRentals() {
  const [selectedProp, setSelectedProp] = useState(null);
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  const addToCart = (item) => { setCart(c=>[...c,item]); setShowCart(true); };
  const removeFromCart = (i) => setCart(c=>c.filter((_,idx)=>idx!==i));
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({behavior:"smooth"});

  return (
    <div style={{ background:"#040C18", minHeight:"100vh", fontFamily:"'Lato','Helvetica Neue',sans-serif", color:"#E8F4F5" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Lato:wght@300;400;600;700;900&family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400;1,700&display=swap');
        *{box-sizing:border-box;margin:0;padding:0}
        ::-webkit-scrollbar{width:5px}
        ::-webkit-scrollbar-track{background:#040C18}
        ::-webkit-scrollbar-thumb{background:#009A9E;border-radius:3px}
        html{scroll-behavior:smooth}
      `}</style>

      {/* ── NAV ── */}
      <nav style={{
        position:"fixed", top:0, left:0, right:0, zIndex:500,
        background:scrolled?"rgba(4,12,24,0.97)":"transparent",
        backdropFilter:scrolled?"blur(20px)":"none",
        borderBottom:scrolled?"1px solid rgba(0,154,158,0.12)":"none",
        padding:"14px 48px",
        display:"flex", justifyContent:"space-between", alignItems:"center",
        transition:"all 0.4s ease",
      }}>
        <KingRooLogo height={42} forDarkBg />

        <div style={{ display:"flex", gap:28 }}>
          {[["home","Inicio"],["properties","Propiedades"],["services","Servicios"],["contact","Contacto"]].map(([id,lbl])=>(
            <button key={id} onClick={()=>scrollTo(id)} style={{ background:"none", border:"none", color:"#8FBFC2", fontSize:12, fontWeight:700, letterSpacing:1.5, cursor:"pointer", transition:"color 0.2s", textTransform:"uppercase" }}
              onMouseEnter={e=>e.currentTarget.style.color="#009A9E"}
              onMouseLeave={e=>e.currentTarget.style.color="#8FBFC2"}>{lbl}</button>
          ))}
        </div>

        <button onClick={()=>setShowCart(true)} style={{ background:"none", border:"1px solid rgba(0,154,158,0.35)", color:"#E8F4F5", borderRadius:100, padding:"9px 22px", cursor:"pointer", fontSize:13, fontWeight:700, display:"flex", alignItems:"center", gap:8, transition:"all 0.2s" }}
          onMouseEnter={e=>{ e.currentTarget.style.borderColor="#009A9E"; e.currentTarget.style.color="#009A9E"; }}
          onMouseLeave={e=>{ e.currentTarget.style.borderColor="rgba(0,154,158,0.35)"; e.currentTarget.style.color="#E8F4F5"; }}>
          🛒 Reservas
          {cart.length>0&&<span style={{ background:"#009A9E", color:"#040C18", borderRadius:"50%", width:20, height:20, display:"inline-flex", alignItems:"center", justifyContent:"center", fontSize:11, fontWeight:900 }}>{cart.length}</span>}
        </button>
      </nav>

      {/* ── HERO SLIDER ── */}
      <div id="home">
        <HeroSlider onCTA={() => scrollTo("properties")} />
      </div>

      {/* ── TRUST BAR ── */}
      <div style={{ padding:"28px 48px", background:"rgba(11,26,46,0.7)", borderBottom:"1px solid #152030" }}>
        <div style={{ maxWidth:1100, margin:"0 auto", display:"flex", justifyContent:"center", gap:"clamp(16px,4vw,56px)", flexWrap:"wrap" }}>
          {[["🏆","Airbnb Superhost","Certificado"],["⭐","Rating 4.97+","Todas las propiedades"],["🔐","Pagos Seguros","8 métodos"],["🌴","Cancún & Tulum","Quintana Roo"],["💬","Soporte","WhatsApp 24/7"]].map(([ic,tt,sub])=>(
            <div key={tt} style={{ display:"flex", alignItems:"center", gap:10 }}>
              <span style={{ fontSize:22 }}>{ic}</span>
              <div>
                <div style={{ fontSize:13, fontWeight:700, color:"#E8F4F5" }}>{tt}</div>
                <div style={{ fontSize:11, color:"#6A9EA0" }}>{sub}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── PROPERTIES ── */}
      <section id="properties" style={{ padding:"88px 48px", maxWidth:1280, margin:"0 auto" }}>
        <div style={{ textAlign:"center", marginBottom:60 }}>
          <div style={{ display:"inline-block", background:"rgba(0,154,158,0.1)", border:"1px solid rgba(0,154,158,0.3)", borderRadius:100, padding:"5px 18px", fontSize:11, color:"#009A9E", letterSpacing:3, textTransform:"uppercase", marginBottom:18, fontWeight:700 }}>Colección Exclusiva</div>
          <h2 style={{ fontFamily:"'Playfair Display',Georgia,serif", fontSize:"clamp(32px,4vw,54px)", fontWeight:700, color:"#E8F4F5", lineHeight:1.15, marginBottom:16 }}>
            Propiedades de Lujo<br /><span style={{ color:"#009A9E", fontStyle:"italic" }}>en Cancún</span>
          </h2>
          <p style={{ fontSize:15, color:"#6A9EA0", maxWidth:500, margin:"0 auto", lineHeight:1.75 }}>
            Cada propiedad curada y verificada como Airbnb Superhost. Experiencias que superan expectativas, garantizadas.
          </p>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(360px,1fr))", gap:30 }}>
          {properties.map(p=><PropertyCard key={p.id} property={p} onSelect={setSelectedProp}/>)}
        </div>
      </section>

      {/* ── WHY US ── */}
      <section style={{ padding:"80px 48px", background:"linear-gradient(135deg,#07111F,#040C18,#07111F)", borderTop:"1px solid #152030", borderBottom:"1px solid #152030" }}>
        <div style={{ maxWidth:1100, margin:"0 auto", display:"grid", gridTemplateColumns:"1fr 1fr", gap:68, alignItems:"center" }}>
          <div>
            <div style={{ display:"inline-block", background:"rgba(0,154,158,0.1)", border:"1px solid rgba(0,154,158,0.3)", borderRadius:100, padding:"5px 16px", fontSize:11, color:"#009A9E", letterSpacing:3, textTransform:"uppercase", marginBottom:22, fontWeight:700 }}>Por qué elegirnos</div>
            <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:"clamp(28px,3vw,46px)", fontWeight:700, color:"#E8F4F5", lineHeight:1.18, marginBottom:22 }}>
              La experiencia Airbnb<br /><span style={{ color:"#009A9E", fontStyle:"italic" }}>Top Host es nuestra garantía</span>
            </h2>
            <p style={{ color:"#8FBFC2", lineHeight:1.85, fontSize:14, marginBottom:30 }}>
              Con más de 500 estancias exitosas y una calificación promedio de 4.97 estrellas, somos el referente de rentas de lujo en Cancún. No rentamos espacios — creamos memorias eternas.
            </p>
            {[
              ["🏆","Superhost Certificado Airbnb","Top 1% de anfitriones a nivel mundial"],
              ["💎","Propiedades Curadas Premium","Cada detalle revisado antes de tu llegada"],
              ["🌐","Red Global de Huéspedes","Viajeros de +40 países que regresan año tras año"],
              ["⚡","Respuesta en Minutos","WhatsApp 24/7, nunca esperas más de 10 minutos"],
            ].map(([ic,tt,ds])=>(
              <div key={tt} style={{ display:"flex", gap:14, alignItems:"flex-start", marginBottom:18 }}>
                <div style={{ width:46, height:46, borderRadius:13, background:"linear-gradient(135deg,rgba(0,154,158,0.18),rgba(0,154,158,0.05))", border:"1px solid rgba(0,154,158,0.2)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:22, flexShrink:0 }}>{ic}</div>
                <div>
                  <div style={{ color:"#E8F4F5", fontWeight:700, fontSize:14, marginBottom:3 }}>{tt}</div>
                  <div style={{ color:"#6A9EA0", fontSize:12, lineHeight:1.55 }}>{ds}</div>
                </div>
              </div>
            ))}
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
            {[
              ["https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&q=80","240px","0"],
              ["https://images.unsplash.com/photo-1519046904884-53103b34b206?w=600&q=80","240px","24px"],
              ["https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=600&q=80","180px","-24px"],
              ["https://images.unsplash.com/photo-1548032885-b5e38734688a?w=600&q=80","180px","0"],
            ].map(([src,h,mt],i)=>(
              <img key={i} src={src} alt="" style={{ width:"100%", height:h, objectFit:"cover", borderRadius:16, marginTop:mt }}/>
            ))}
          </div>
        </div>
      </section>

      {/* ── PAYMENTS ── */}
      <section style={{ padding:"64px 48px", maxWidth:1100, margin:"0 auto", textAlign:"center" }}>
        <h3 style={{ fontFamily:"'Playfair Display',serif", fontSize:34, fontWeight:700, color:"#E8F4F5", marginBottom:10 }}>Pagos Flexibles &amp; Seguros</h3>
        <p style={{ color:"#6A9EA0", fontSize:14, marginBottom:36 }}>Aceptamos 8 métodos de pago. Precios siempre en USD.</p>
        <div style={{ display:"flex", flexWrap:"wrap", gap:12, justifyContent:"center" }}>
          {paymentMethods.map(pm=>(
            <div key={pm.name} style={{ display:"flex", alignItems:"center", gap:9, padding:"12px 22px", background:"#0B1A2E", border:"1px solid #152030", borderRadius:100, transition:"border-color 0.2s", cursor:"default" }}
              onMouseEnter={e=>e.currentTarget.style.borderColor="#009A9E"}
              onMouseLeave={e=>e.currentTarget.style.borderColor="#152030"}>
              <span style={{ fontSize:18 }}>{pm.icon}</span>
              <span style={{ color:"#E8F4F5", fontWeight:700, fontSize:13 }}>{pm.name}</span>
              <span style={{ color:"#6A9EA0", fontSize:11 }}>· {pm.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section id="services" style={{ padding:"88px 48px", background:"linear-gradient(135deg,#07111F,#040C18)" }}>
        <div style={{ maxWidth:1100, margin:"0 auto" }}>
          <div style={{ textAlign:"center", marginBottom:60 }}>
            <div style={{ display:"inline-block", background:"rgba(0,154,158,0.1)", border:"1px solid rgba(0,154,158,0.3)", borderRadius:100, padding:"5px 18px", fontSize:11, color:"#009A9E", letterSpacing:3, textTransform:"uppercase", marginBottom:18, fontWeight:700 }}>Para Propietarios</div>
            <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:"clamp(30px,4vw,50px)", fontWeight:700, color:"#E8F4F5", lineHeight:1.15, marginBottom:18 }}>
              Administramos tu Propiedad<br /><span style={{ color:"#009A9E", fontStyle:"italic" }}>como si fuera nuestra</span>
            </h2>
            <p style={{ color:"#6A9EA0", maxWidth:560, margin:"0 auto", lineHeight:1.8, fontSize:14 }}>
              Somos expertos en rentas temporales con una red consolidada de miles de huéspedes. Maximizamos tus ingresos mientras tú te despreocupas de todo.
            </p>
          </div>

          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))", gap:22, marginBottom:52 }}>
            {[
              { ic:"📊", tt:"Gestión Completa", ds:"Fotografía profesional, publicación en plataformas, precios dinámicos y comunicación con huéspedes 24/7." },
              { ic:"🏡", tt:"Mantenimiento Premium", ds:"Limpieza certificada entre estancias, mantenimiento preventivo y reporte mensual del estado de tu propiedad." },
              { ic:"💰", tt:"Ingresos Optimizados", ds:"Estrategia de precios basada en datos. Nuestros propietarios generan hasta 40% más que el promedio del mercado." },
              { ic:"📱", tt:"Panel en Tiempo Real", ds:"Visualiza tus reservas, ingresos y valoraciones desde tu teléfono en cualquier momento." },
              { ic:"🌐", tt:"Red Global de Clientes", ds:"Acceso a nuestra base de +2,000 huéspedes recurrentes de 40+ países que prefieren nuestras propiedades." },
              { ic:"⚖️", tt:"Sin Complicaciones", ds:"Contratos, comprobantes fiscales y cumplimiento de regulaciones locales completamente a nuestro cargo." },
            ].map(s=>(
              <div key={s.tt} style={{ padding:"28px", background:"linear-gradient(145deg,#0B1A2E,#07111F)", border:"1px solid #152030", borderRadius:18, transition:"border-color 0.3s, transform 0.3s" }}
                onMouseEnter={e=>{ e.currentTarget.style.borderColor="rgba(0,154,158,0.4)"; e.currentTarget.style.transform="translateY(-4px)"; }}
                onMouseLeave={e=>{ e.currentTarget.style.borderColor="#152030"; e.currentTarget.style.transform=""; }}>
                <div style={{ fontSize:36, marginBottom:14 }}>{s.ic}</div>
                <div style={{ fontFamily:"'Playfair Display',serif", fontSize:18, fontWeight:700, color:"#E8F4F5", marginBottom:10 }}>{s.tt}</div>
                <p style={{ color:"#6A9EA0", fontSize:13, lineHeight:1.75 }}>{s.ds}</p>
              </div>
            ))}
          </div>

          <div style={{ background:"linear-gradient(135deg,rgba(0,154,158,0.12),rgba(0,80,82,0.06))", border:"1px solid rgba(0,154,158,0.3)", borderRadius:24, padding:"46px 52px", display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:26 }}>
            <div>
              <div style={{ fontFamily:"'Playfair Display',serif", fontSize:28, fontWeight:700, color:"#E8F4F5", marginBottom:10 }}>¿Tienes una propiedad en Cancún?</div>
              <p style={{ color:"#8FBFC2", fontSize:14, maxWidth:500, lineHeight:1.7 }}>Consulta gratuita sin compromiso. Evaluamos tu propiedad y te presentamos un plan de ingresos personalizado.</p>
            </div>
            <button style={{ padding:"17px 38px", background:"linear-gradient(135deg,#009A9E,#00BCC0)", border:"none", borderRadius:100, color:"#040C18", fontWeight:900, fontSize:15, cursor:"pointer", whiteSpace:"nowrap", boxShadow:"0 8px 24px rgba(0,154,158,0.35)", transition:"all 0.3s" }}
              onMouseEnter={e=>{ e.currentTarget.style.transform="translateY(-3px)"; e.currentTarget.style.boxShadow="0 14px 36px rgba(0,154,158,0.5)"; }}
              onMouseLeave={e=>{ e.currentTarget.style.transform=""; e.currentTarget.style.boxShadow="0 8px 24px rgba(0,154,158,0.35)"; }}>
              Consulta Gratuita →
            </button>
          </div>
        </div>
      </section>

      {/* ── REVIEWS ── */}
      <section style={{ padding:"80px 48px", maxWidth:1100, margin:"0 auto" }}>
        <div style={{ textAlign:"center", marginBottom:56 }}>
          <div style={{ display:"inline-block", background:"rgba(0,154,158,0.1)", border:"1px solid rgba(0,154,158,0.3)", borderRadius:100, padding:"5px 16px", fontSize:11, color:"#009A9E", letterSpacing:3, textTransform:"uppercase", marginBottom:18, fontWeight:700 }}>Reseñas Verificadas Airbnb</div>
          <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:"clamp(28px,3.5vw,46px)", fontWeight:700, color:"#E8F4F5", lineHeight:1.2 }}>Lo que dicen nuestros huéspedes</h2>
          <div style={{ display:"flex", justifyContent:"center", gap:3, marginTop:14 }}>
            {[1,2,3,4,5].map(i=><span key={i} style={{ fontSize:26, color:"#009A9E" }}>★</span>)}
            <span style={{ fontSize:18, color:"#E8F4F5", fontWeight:700, marginLeft:10 }}>4.97</span>
            <span style={{ fontSize:13, color:"#6A9EA0", marginLeft:4, alignSelf:"flex-end" }}>· 270+ reseñas</span>
          </div>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))", gap:20 }}>
          {properties.flatMap(p=>p.reviewList).map((r,i)=>(
            <div key={i} style={{ background:"#0B1A2E", border:"1px solid #152030", borderRadius:16, padding:"22px 24px", transition:"border-color 0.3s" }}
              onMouseEnter={e=>e.currentTarget.style.borderColor="rgba(0,154,158,0.35)"}
              onMouseLeave={e=>e.currentTarget.style.borderColor="#152030"}>
              <div style={{ display:"flex", justifyContent:"space-between", marginBottom:14 }}>
                <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                  <div style={{ width:46, height:46, borderRadius:"50%", background:"linear-gradient(135deg,rgba(0,154,158,0.25),rgba(0,50,52,0.25))", border:"1px solid rgba(0,154,158,0.25)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:20 }}>{r.flag}</div>
                  <div>
                    <div style={{ color:"#E8F4F5", fontWeight:700, fontSize:14 }}>{r.name}</div>
                    <div style={{ color:"#6A9EA0", fontSize:11 }}>{r.date}</div>
                  </div>
                </div>
                <Stars rating={r.rating}/>
              </div>
              <p style={{ color:"#8FBFC2", fontSize:13, lineHeight:1.8, fontStyle:"italic" }}>"{r.text}"</p>
              <div style={{ marginTop:12, fontSize:11, color:"#009A9E", fontWeight:700 }}>Verificado por Airbnb ✓</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer id="contact" style={{ background:"#040C18", borderTop:"1px solid #152030", padding:"72px 48px 36px" }}>
        <div style={{ maxWidth:1100, margin:"0 auto" }}>
          <div style={{ display:"grid", gridTemplateColumns:"2fr 1fr 1fr 1fr", gap:52, marginBottom:52, paddingBottom:48, borderBottom:"1px solid #152030" }}>
            <div>
              <KingRooLogo height={44} forDarkBg />
              <p style={{ color:"#6A9EA0", fontSize:13, lineHeight:1.85, maxWidth:290, marginTop:18 }}>
                La experiencia de renta vacacional de lujo más exclusiva de Cancún y Quintana Roo. Superanfitriones certificados por Airbnb.
              </p>
              <div style={{ display:"flex", gap:10, marginTop:20 }}>
                {["📘","📸","🐦","💬"].map((ic,i)=>(
                  <div key={i} style={{ width:38, height:38, borderRadius:10, background:"#0B1A2E", border:"1px solid #152030", display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer", fontSize:17, transition:"border-color 0.2s" }}
                    onMouseEnter={e=>e.currentTarget.style.borderColor="#009A9E"}
                    onMouseLeave={e=>e.currentTarget.style.borderColor="#152030"}>{ic}</div>
                ))}
              </div>
            </div>
            <div>
              <div style={{ color:"#009A9E", fontWeight:700, fontSize:11, letterSpacing:2, textTransform:"uppercase", marginBottom:18 }}>Propiedades</div>
              {properties.map(p=><div key={p.id} style={{ color:"#6A9EA0", fontSize:13, marginBottom:11, cursor:"pointer", transition:"color 0.2s" }}
                onMouseEnter={e=>e.currentTarget.style.color="#009A9E"}
                onMouseLeave={e=>e.currentTarget.style.color="#6A9EA0"}>{p.name}</div>)}
            </div>
            <div>
              <div style={{ color:"#009A9E", fontWeight:700, fontSize:11, letterSpacing:2, textTransform:"uppercase", marginBottom:18 }}>Servicios</div>
              {["Rentas Vacacionales","Administración","Consultoría","Partnerships"].map(s=><div key={s} style={{ color:"#6A9EA0", fontSize:13, marginBottom:11 }}>{s}</div>)}
            </div>
            <div>
              <div style={{ color:"#009A9E", fontWeight:700, fontSize:11, letterSpacing:2, textTransform:"uppercase", marginBottom:18 }}>Contacto</div>
              <div style={{ color:"#6A9EA0", fontSize:13, marginBottom:11 }}>📍 Cancún, Q.Roo México</div>
              <div style={{ color:"#6A9EA0", fontSize:13, marginBottom:11 }}>📱 +52 998 XXX XXXX</div>
              <div style={{ color:"#6A9EA0", fontSize:13, marginBottom:11 }}>✉️ info@kingroorentals.com</div>
              <div style={{ marginTop:18, padding:"11px 18px", background:"linear-gradient(135deg,rgba(0,154,158,0.12),rgba(0,154,158,0.04))", border:"1px solid rgba(0,154,158,0.3)", borderRadius:10, textAlign:"center", cursor:"pointer", transition:"all 0.2s" }}
                onMouseEnter={e=>e.currentTarget.style.borderColor="#009A9E"}
                onMouseLeave={e=>e.currentTarget.style.borderColor="rgba(0,154,158,0.3)"}>
                <span style={{ color:"#009A9E", fontSize:13, fontWeight:800 }}>WhatsApp →</span>
              </div>
            </div>
          </div>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:12 }}>
            <div style={{ fontSize:12, color:"#3A5060" }}>© 2024 King Roo Rentals · Cancún, México · Todos los derechos reservados</div>
            <div style={{ fontSize:12, color:"#3A5060" }}>Hecho con 🤍 para los amantes del Caribe Mexicano</div>
          </div>
        </div>
      </footer>

      {/* Modals */}
      {selectedProp&&<PropertyModal property={selectedProp} onClose={()=>setSelectedProp(null)} onAddToCart={addToCart}/>}
      {showCart&&<CartDrawer cart={cart} onClose={()=>setShowCart(false)} onRemove={removeFromCart}/>}

      {/* WhatsApp FAB */}
      <a href="https://wa.me/529981234567" target="_blank" rel="noreferrer"
        style={{ position:"fixed", bottom:28, right:28, width:58, height:58, background:"#25D366", borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center", fontSize:28, zIndex:400, boxShadow:"0 8px 28px rgba(37,211,102,0.45)", textDecoration:"none", transition:"transform 0.25s" }}
        onMouseEnter={e=>e.currentTarget.style.transform="scale(1.12)"}
        onMouseLeave={e=>e.currentTarget.style.transform="scale(1)"}>💬</a>
    </div>
  );
}
