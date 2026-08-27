export default function HeroIllustration() {
  return (
    <svg
      className="hero-illustration"
      viewBox="0 0 520 520"
      width="520"
      height="520"
      role="img"
      aria-label="Illustration of a friendly female doctor with medical elements"
    >
      <defs>
        <linearGradient id="bg1" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff7ec" />
          <stop offset="1" stopColor="#eaf1fe" />
        </linearGradient>
        <linearGradient id="coat" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#eef3f9" />
        </linearGradient>
        <linearGradient id="acc" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f5a623" />
          <stop offset="1" stopColor="#f97316" />
        </linearGradient>
        <linearGradient id="blueg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2f6fed" />
          <stop offset="1" stopColor="#60a5fa" />
        </linearGradient>
      </defs>

      <rect width="520" height="520" rx="260" fill="url(#bg1)" />

      <circle cx="400" cy="120" r="90" fill="rgba(245,166,35,0.14)" />
      <circle cx="110" cy="430" r="70" fill="rgba(47,111,237,0.12)" />
      <path
        d="M40 300 q120 -70 210 -10 t210 -60"
        stroke="rgba(15,157,143,0.18)"
        strokeWidth="3"
        fill="none"
        strokeDasharray="2 10"
        strokeLinecap="round"
      />

      <g>
        <path
          d="M330 160c12 20 12 44 0 64"
          stroke="rgba(245,166,35,0.35)"
          strokeWidth="6"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M250 92c8-18 26-26 44-26 24 0 40 16 44 38"
          stroke="rgba(47,111,237,0.35)"
          strokeWidth="6"
          strokeLinecap="round"
          fill="none"
        />
      </g>

      <g>
        {/* body / coat */}
        <path d="M186 240 h148 c8 40 2 96-6 120 h-136 c-8-24-14-80-6-120z" fill="url(#coat)" />
        <path d="M260 240 l14 54 h-28 l14-54" fill="#eef3f9" />
        <path d="M172 300 q70 -34 176 0 l-8 60 h-160z" fill="#f7fafd" />
        {/* collar */}
        <path d="M240 246 l20 18 20-18 14 20 c-14 18-54 18-68 0z" fill="#16213e" />
      </g>

      <g>
        {/* head */}
        <circle cx="260" cy="150" r="62" fill="#f2c7a8" />
        {/* hair */}
        <path
          d="M200 150c-4-52 28-82 62-82 40 0 68 30 58 76-8-16-22-26-42-26-18 0-34 12-40 30z"
          fill="#3a2415"
        />
        <path d="M198 158c-6 10-8 26-4 40l14-4c-4-12-2-24 2-32z" fill="#3a2415" />
        <path d="M322 156c6 12 6 30 0 44l-14-6c4-12 4-24 0-32z" fill="#3a2415" />
        {/* eyes */}
        <circle cx="238" cy="156" r="6" fill="#16213e" />
        <circle cx="282" cy="156" r="6" fill="#16213e" />
        <circle cx="240" cy="153" r="2" fill="#fff" />
        <circle cx="284" cy="153" r="2" fill="#fff" />
        {/* brows */}
        <path d="M228 140 q10 -7 20 0" stroke="#2c1a0e" strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M272 140 q10 -7 20 0" stroke="#2c1a0e" strokeWidth="4" fill="none" strokeLinecap="round" />
        {/* nose */}
        <path d="M256 158 q6 6 2 12" stroke="#d9a882" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        {/* smile */}
        <path d="M240 174 q20 14 40 0" stroke="#c77b52" strokeWidth="4" fill="none" strokeLinecap="round" />
        {/* blush */}
        <circle cx="224" cy="172" r="8" fill="rgba(245,166,35,0.25)" />
        <circle cx="296" cy="172" r="8" fill="rgba(245,166,35,0.25)" />
      </g>

      <g>
        {/* stethoscope */}
        <path d="M244 258 q-4 60 16 92" stroke="#5b6b8c" strokeWidth="5" fill="none" strokeLinecap="round" />
        <path d="M260 350 q40 26 74 0" stroke="#5b6b8c" strokeWidth="5" fill="none" strokeLinecap="round" />
        <circle cx="334" cy="348" r="14" fill="url(#acc)" stroke="#f97316" strokeWidth="3" />
      </g>

      <g>
        {/* clipboard */}
        <g transform="rotate(-8 118 250)">
          <rect x="98" y="232" width="40" height="52" rx="6" fill="#fff" stroke="#d7e0ec" strokeWidth="3" />
          <rect x="108" y="240" width="20" height="6" rx="3" fill="#16213e" />
          <rect x="104" y="252" width="28" height="4" rx="2" fill="#9db2d4" />
          <rect x="104" y="262" width="22" height="4" rx="2" fill="#9db2d4" />
          <rect x="104" y="272" width="26" height="4" rx="2" fill="#9db2d4" />
          <path d="M116 246 l3 4 7 -8" stroke="#16a34a" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </g>
      </g>

      <g>
        {/* cross badge */}
        <g transform="translate(388 196)">
          <circle r="26" fill="url(#acc)" />
          <path d="M0 -13 v26 M-13 0 h26" stroke="#fff" strokeWidth="7" strokeLinecap="round" />
        </g>
      </g>

      <g>
        {/* heartbeat */}
        <g transform="translate(96 150)">
          <path
            d="M0 18 h14 l8 -14 10 28 8 -14 h20"
            stroke="url(#blueg)"
            strokeWidth="7"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </g>

      <g>
        {/* capsule */}
        <g transform="translate(404 336) rotate(24)">
          <rect x="-10" y="-24" width="20" height="30" rx="10" fill="#0f9d8f" />
          <rect x="-10" y="6" width="20" height="18" rx="9" fill="#f5a623" />
          <path d="M-10 6 h20" stroke="#fff" strokeWidth="1.5" />
        </g>
      </g>

      <g>
        {/* sparkles */}
        <circle cx="150" cy="330" r="5" fill="rgba(15,157,143,0.5)" />
        <circle cx="420" cy="270" r="4" fill="rgba(245,166,35,0.6)" />
        <circle cx="90" cy="220" r="4" fill="rgba(47,111,237,0.5)" />
      </g>
    </svg>
  );
}
