export function GuirnaldaLuces() {
  const luces = [
    { x: 55, y: 31, color: "#EF4444", glow: "#FCA5A5", alt: false },
    { x: 145, y: 46, color: "#10B981", glow: "#6EE7B7", alt: true },
    { x: 245, y: 40, color: "#FACC15", glow: "#FEF08A", alt: false },
    { x: 345, y: 26, color: "#38BDF8", glow: "#BAE6FD", alt: true },
    { x: 445, y: 44, color: "#EF4444", glow: "#FCA5A5", alt: false },
    { x: 545, y: 46, color: "#FACC15", glow: "#FEF08A", alt: true },
    { x: 655, y: 30, color: "#10B981", glow: "#6EE7B7", alt: false },
    { x: 755, y: 44, color: "#38BDF8", glow: "#BAE6FD", alt: true },
    { x: 855, y: 42, color: "#EF4444", glow: "#FCA5A5", alt: false },
    { x: 955, y: 26, color: "#FACC15", glow: "#FEF08A", alt: true },
    { x: 1055, y: 44, color: "#10B981", glow: "#6EE7B7", alt: false },
    { x: 1145, y: 32, color: "#38BDF8", glow: "#BAE6FD", alt: true },
  ];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative z-20 w-full overflow-hidden"
    >
      <svg
        viewBox="0 0 1200 76"
        fill="none"
        preserveAspectRatio="xMidYMin slice"
        className="h-14 w-full sm:h-16"
      >
        <defs>
          <filter id="glow-luz" x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="4.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Cable principal con caída suave */}
        <path
          d="M0 10 Q150 62 300 22 T600 32 T900 22 T1200 18"
          stroke="#1E3A5F"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <path
          d="M0 10 Q150 62 300 22 T600 32 T900 22 T1200 18"
          stroke="#334155"
          strokeWidth="1.5"
          strokeDasharray="6 6"
        />

        {luces.map((luz, index) => (
          <g
            key={index}
            className={luz.alt ? "luz-navidad-alt" : "luz-navidad"}
          >
            {/* Halo suave */}
            <circle
              cx={luz.x}
              cy={luz.y + 13}
              r="14"
              fill={luz.glow}
              opacity="0.28"
            />
            {/* Casquillo */}
            <rect
              x={luz.x - 4}
              y={luz.y - 2}
              width="8"
              height="7"
              rx="1.5"
              fill="#475569"
            />
            {/* Bombilla */}
            <ellipse
              cx={luz.x}
              cy={luz.y + 12}
              rx="7.5"
              ry="10.5"
              fill={luz.color}
              filter="url(#glow-luz)"
            />
            {/* Reflejo */}
            <ellipse
              cx={luz.x - 2}
              cy={luz.y + 9}
              rx="2"
              ry="4"
              fill="#FFFFFF"
              opacity="0.65"
            />
          </g>
        ))}
      </svg>
    </div>
  );
}

export function IlustracionEncabezadoSanta() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 180 96"
      fill="none"
      className="mx-auto h-20 w-auto drop-shadow-[0_6px_14px_rgba(250,204,21,0.3)] sm:h-24"
    >
      {/* Estrellas doradas */}
      <path
        d="M24 28 L27 36 L35 39 L27 42 L24 50 L21 42 L13 39 L21 36 Z"
        fill="#FACC15"
      />
      <path
        d="M154 22 L157 31 L166 34 L157 37 L154 46 L151 37 L142 34 L151 31 Z"
        fill="#FDE68A"
      />
      <circle cx="42" cy="64" r="3" fill="#FACC15" opacity="0.9" />
      <circle cx="140" cy="66" r="2.8" fill="#38BDF8" opacity="0.9" />
      <circle cx="132" cy="18" r="2.2" fill="#FACC15" opacity="0.85" />

      {/* Rostro de Santa */}
      <circle cx="90" cy="57" r="21" fill="#FDE2C8" />
      {/* Mejillas rosadas */}
      <circle cx="77" cy="60" r="3.8" fill="#FCA5A5" opacity="0.7" />
      <circle cx="103" cy="60" r="3.8" fill="#FCA5A5" opacity="0.7" />
      {/* Ojos */}
      <circle cx="82" cy="53" r="2.3" fill="#0F172A" />
      <circle cx="98" cy="53" r="2.3" fill="#0F172A" />
      {/* Barba esponjosa */}
      <path
        d="M66 59 C65 78, 76 90, 90 90 C104 90, 115 78, 114 59 C108 66, 99 67, 90 67 C81 67, 72 66, 66 59 Z"
        fill="#FFFFFF"
      />
      {/* Bigote */}
      <path
        d="M90 62 C83 59, 75 62, 74 67 C79 68, 86 67, 90 64 C94 67, 101 68, 106 67 C105 62, 97 59, 90 62 Z"
        fill="#F8FAFC"
      />
      {/* Nariz */}
      <circle cx="90" cy="58" r="4" fill="#EF4444" />

      {/* Gorro navideño */}
      <path
        d="M67 44 C71 21, 93 12, 118 22 C125 25, 130 33, 128 40 C122 36, 115 36, 111 41 L67 44 Z"
        fill="#DC2626"
      />
      {/* Franja blanca del gorro */}
      <rect x="64" y="40" width="52" height="10" rx="5" fill="#FFFFFF" />
      {/* Pompón */}
      <circle cx="129" cy="40" r="6.5" fill="#FFFFFF" />
    </svg>
  );
}

export function EscenaNavidenaVacia() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 420 250"
      fill="none"
      className="mx-auto h-48 w-full max-w-[360px] drop-shadow-sm sm:h-56"
    >
      {/* Fondo cálido de sala navideña */}
      <rect x="10" y="10" width="400" height="230" rx="18" fill="#FEF3C7" opacity="0.45" />
      <rect x="20" y="206" width="380" height="24" rx="8" fill="#B45309" opacity="0.22" />

      {/* Chimenea */}
      <rect x="34" y="78" width="144" height="132" rx="6" fill="#991B1B" />
      {/* Ladrillos sutiles */}
      <path
        d="M38 104 H174 M38 128 H82 M130 128 H174 M38 154 H66 M146 154 H174"
        stroke="#7F1D1D"
        strokeWidth="2"
        opacity="0.55"
      />
      {/* Repisa */}
      <rect x="24" y="68" width="164" height="14" rx="5" fill="#78350F" />
      <rect x="28" y="68" width="156" height="4" rx="2" fill="#B45309" />

      {/* Hueco del fuego */}
      <path
        d="M66 210 V142 C66 122, 146 122, 146 142 V210 Z"
        fill="#1E293B"
      />
      {/* Leños */}
      <rect x="78" y="194" width="56" height="10" rx="5" fill="#78350F" />
      <rect x="84" y="187" width="44" height="9" rx="4.5" fill="#92400E" />
      {/* Llamas */}
      <path
        d="M106 138 C120 156, 128 173, 121 189 C117 196, 95 196, 91 189 C84 173, 92 156, 106 138 Z"
        fill="#F97316"
      />
      <path
        d="M106 152 C115 164, 118 176, 114 188 C111 193, 101 193, 98 188 C94 176, 97 164, 106 152 Z"
        fill="#FACC15"
      />
      <ellipse cx="106" cy="182" rx="6" ry="9" fill="#FEF9C3" />

      {/* Calcetines colgando */}
      <g>
        <path d="M52 82 V102 C52 108, 43 110, 43 115 C43 119, 51 120, 57 116 C61 113, 62 108, 62 102 V82 Z" fill="#DC2626" />
        <rect x="50" y="80" width="14" height="6" rx="2" fill="#FFFFFF" />
        <path d="M148 82 V102 C148 108, 139 110, 139 115 C139 119, 147 120, 153 116 C157 113, 158 108, 158 102 V82 Z" fill="#15803D" />
        <rect x="146" y="80" width="14" height="6" rx="2" fill="#FFFFFF" />
      </g>

      {/* Velas en la repisa */}
      <rect x="46" y="48" width="10" height="20" rx="2" fill="#FFFBEB" />
      <ellipse cx="51" cy="44" rx="3" ry="5" fill="#FACC15" />
      <rect x="156" y="50" width="10" height="18" rx="2" fill="#FFFBEB" />
      <ellipse cx="161" cy="46" rx="3" ry="5" fill="#FACC15" />

      {/* Árbol de Navidad */}
      <rect x="286" y="182" width="20" height="28" rx="3" fill="#78350F" />
      <polygon points="296,34 242,102 350,102" fill="#16A34A" />
      <polygon points="296,74 230,146 362,146" fill="#15803D" />
      <polygon points="296,112 218,188 374,188" fill="#166534" />

      {/* Estrella del árbol */}
      <polygon
        points="296,16 301,28 314,29 304,37 307,50 296,43 285,50 288,37 278,29 291,28"
        fill="#FACC15"
        stroke="#CA8A04"
        strokeWidth="1.5"
      />

      {/* Guirnalda y esferas */}
      <path
        d="M262 94 Q296 112 330 94 M246 138 Q296 160 346 138 M234 176 Q296 196 358 176"
        stroke="#FDE047"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="282" cy="84" r="5.5" fill="#EF4444" />
      <circle cx="312" cy="88" r="5.5" fill="#38BDF8" />
      <circle cx="268" cy="126" r="6" fill="#FACC15" />
      <circle cx="300" cy="132" r="6" fill="#EF4444" />
      <circle cx="328" cy="126" r="5.5" fill="#FFFFFF" />
      <circle cx="256" cy="168" r="6.5" fill="#38BDF8" />
      <circle cx="294" cy="166" r="6.5" fill="#FACC15" />
      <circle cx="334" cy="170" r="6.5" fill="#EF4444" />

      {/* Regalos debajo del árbol */}
      <g>
        <rect x="206" y="182" width="44" height="32" rx="4" fill="#DC2626" />
        <rect x="224" y="182" width="8" height="32" fill="#FACC15" />
        <rect x="206" y="194" width="44" height="7" fill="#FACC15" />
        <circle cx="224" cy="180" r="4" fill="#FACC15" />
        <circle cx="232" cy="180" r="4" fill="#FACC15" />
      </g>
      <g>
        <rect x="334" y="184" width="46" height="30" rx="4" fill="#0284C7" />
        <rect x="353" y="184" width="8" height="30" fill="#F8FAFC" />
        <rect x="334" y="195" width="46" height="7" fill="#F8FAFC" />
        <circle cx="353" cy="182" r="4" fill="#F8FAFC" />
        <circle cx="361" cy="182" r="4" fill="#F8FAFC" />
      </g>
      <g>
        <rect x="260" y="192" width="38" height="24" rx="4" fill="#15803D" />
        <rect x="275" y="192" width="8" height="24" fill="#EF4444" />
        <rect x="260" y="200" width="38" height="6" fill="#EF4444" />
      </g>
    </svg>
  );
}

export function EstampillaRodolfo() {
  return (
    <div className="drop-shadow-[0_4px_8px_rgba(9,21,38,0.2)]">
      <div aria-hidden="true" className="estampilla-postal">
        <div className="flex h-[84px] w-[70px] flex-col items-center justify-between border border-noche-800/30 bg-gradient-to-b from-[#0F203B] via-[#1E3A5F] to-[#152C4E] p-1.5 text-center">
          <span className="text-[7px] font-bold uppercase tracking-widest text-dorado-200">
            Polo Norte
          </span>

          {/* Ilustración SVG de Rodolfo el reno */}
          <svg viewBox="0 0 64 56" fill="none" className="h-11 w-12">
            {/* Copos de nieve pequeños */}
            <circle cx="10" cy="12" r="1.5" fill="#FFFFFF" opacity="0.85" />
            <circle cx="54" cy="14" r="1.5" fill="#FFFFFF" opacity="0.85" />
            <circle cx="52" cy="40" r="1.2" fill="#FDE68A" opacity="0.85" />

            {/* Astas */}
            <path
              d="M22 20 C18 12, 13 9, 12 4 M17 13 L11 14 M19 16 L24 10"
              stroke="#D97706"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            <path
              d="M42 20 C46 12, 51 9, 52 4 M47 13 L53 14 M45 16 L40 10"
              stroke="#D97706"
              strokeWidth="2.8"
              strokeLinecap="round"
            />

            {/* Orejas */}
            <ellipse cx="18" cy="24" rx="5" ry="3" transform="rotate(-25 18 24)" fill="#92400E" />
            <ellipse cx="46" cy="24" rx="5" ry="3" transform="rotate(25 46 24)" fill="#92400E" />

            {/* Cabeza */}
            <ellipse cx="32" cy="31" rx="14" ry="15" fill="#B45309" />
            {/* Hocico claro */}
            <ellipse cx="32" cy="39" rx="9.5" ry="7" fill="#FDE68A" />
            {/* Ojos */}
            <circle cx="26.5" cy="28" r="2.2" fill="#0F172A" />
            <circle cx="37.5" cy="28" r="2.2" fill="#0F172A" />
            <circle cx="27.2" cy="27.3" r="0.7" fill="#FFFFFF" />
            <circle cx="38.2" cy="27.3" r="0.7" fill="#FFFFFF" />

            {/* Bufanda roja navideña */}
            <path d="M21 46 Q32 51 43 46 L41 53 Q32 55 23 53 Z" fill="#DC2626" />

            {/* Nariz roja brillante de Rodolfo */}
            <circle cx="32" cy="36.5" r="5.2" fill="#EF4444" />
            <circle cx="30.5" cy="35" r="1.5" fill="#FCA5A5" />
          </svg>

          <span className="text-[7px] font-extrabold uppercase tracking-wider text-white">
            Rodolfo · 25¢
          </span>
        </div>
      </div>
    </div>
  );
}

export function SelloCircularPoloNorte() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 110 110"
      className="h-20 w-20 -rotate-12 text-noche-800/80 sm:h-24 sm:w-24"
    >
      <defs>
        <path
          id="arco-polo-norte"
          d="M 55, 55 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
        />
      </defs>
      <circle
        cx="55"
        cy="55"
        r="49"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
      />
      <circle
        cx="55"
        cy="55"
        r="29"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeDasharray="3 3"
      />
      <text
        fill="currentColor"
        fontSize="10.2"
        fontWeight="800"
        letterSpacing="1.8"
      >
        <textPath href="#arco-polo-norte" startOffset="6%">
          POLO NORTE - OFICIAL ★
        </textPath>
      </text>
      <text
        x="55"
        y="52"
        textAnchor="middle"
        fill="#B91C1C"
        fontSize="11"
        fontWeight="800"
      >
        25 DIC
      </text>
      <text
        x="55"
        y="65"
        textAnchor="middle"
        fill="currentColor"
        fontSize="7.5"
        fontWeight="700"
        letterSpacing="0.8"
      >
        CORREO AÉREO
      </text>
    </svg>
  );
}
