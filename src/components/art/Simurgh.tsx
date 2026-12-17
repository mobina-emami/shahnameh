type SimurghProps = {
  className?: string;
};

export function Simurgh({ className = "" }: SimurghProps) {
  return (
    <g id="sim-root" className={className}>
      <defs>
        <linearGradient id="sim-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e3c588" />
          <stop offset="48%" stopColor="#c6a15b" />
          <stop offset="100%" stopColor="#a8803c" />
        </linearGradient>
        <linearGradient id="sim-gold-light" x1="0" y1="0" x2="0.9" y2="1">
          <stop offset="0%" stopColor="#f0dba6" />
          <stop offset="55%" stopColor="#c6a15b" />
          <stop offset="100%" stopColor="#8e682f" />
        </linearGradient>
        <linearGradient id="sim-burgundy" x1="0" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stopColor="#8c3440" />
          <stop offset="100%" stopColor="#3f121a" />
        </linearGradient>
        <linearGradient id="sim-ivory" x1="0" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stopColor="#fff0cf" />
          <stop offset="100%" stopColor="#c6a15b" />
        </linearGradient>
        <linearGradient id="sim-turquoise" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#7ab5a7" />
          <stop offset="100%" stopColor="#2f7f7a" />
        </linearGradient>
      </defs>

      {/* Tail is behind the body; each plume is independently addressable. */}
      <g id="sim-tail" data-pivot="0 70">
        <g className="sim-plume" data-pivot="-18 86">
          <path d="M-18 82 C-52 132 -104 174 -170 181 C-222 187 -268 166 -286 136 C-297 117 -286 94 -264 91 C-245 88 -232 104 -241 120 C-248 131 -261 129 -266 121 C-260 148 -225 163 -187 155 C-122 142 -75 105 -39 68Z" fill="url(#sim-gold)" />
          <path d="M-266 121 C-256 101 -237 99 -224 112 C-236 132 -254 136 -266 121Z" fill="url(#sim-turquoise)" stroke="#e3c588" strokeWidth="2" />
          <ellipse cx="-246" cy="118" rx="5" ry="8" fill="#3f121a" />
          <path d="M-270 121 Q-246 92 -224 112" fill="none" stroke="#e3c588" strokeWidth="2" />
        </g>
        <g className="sim-plume" data-pivot="-10 88">
          <path d="M-8 88 C-32 150 -55 213 -105 247 C-147 276 -199 274 -225 248 C-244 229 -234 204 -213 199 C-194 194 -180 210 -191 225 C-198 235 -211 231 -215 222 C-208 249 -168 256 -131 233 C-84 204 -55 145 -29 79Z" fill="url(#sim-burgundy)" stroke="#a8803c" strokeWidth="2" />
          <path d="M-216 222 C-204 203 -184 202 -174 219 C-187 238 -205 239 -216 222Z" fill="url(#sim-turquoise)" stroke="#e3c588" strokeWidth="2" />
          <ellipse cx="-195" cy="220" rx="5" ry="8" fill="#3f121a" />
        </g>
        <g className="sim-plume" data-pivot="0 90">
          <path d="M0 88 C-6 158 -8 223 -38 269 C-64 309 -111 318 -140 295 C-161 278 -155 253 -135 246 C-116 239 -101 255 -111 270 C-117 280 -131 275 -135 265 C-129 293 -91 296 -66 267 C-37 234 -27 157 -18 82Z" fill="url(#sim-gold-light)" />
          <path d="M-136 266 C-126 246 -106 244 -95 261 C-107 280 -125 283 -136 266Z" fill="url(#sim-turquoise)" stroke="#e3c588" strokeWidth="2" />
          <ellipse cx="-115" cy="264" rx="5" ry="8" fill="#3f121a" />
        </g>
        <g className="sim-plume" data-pivot="18 86">
          <path d="M18 82 C52 132 104 174 170 181 C222 187 268 166 286 136 C297 117 286 94 264 91 C245 88 232 104 241 120 C248 131 261 129 266 121 C260 148 225 163 187 155 C122 142 75 105 39 68Z" fill="url(#sim-gold)" />
          <path d="M266 121 C256 101 237 99 224 112 C236 132 254 136 266 121Z" fill="url(#sim-turquoise)" stroke="#e3c588" strokeWidth="2" />
          <ellipse cx="246" cy="118" rx="5" ry="8" fill="#3f121a" />
        </g>
        <g className="sim-plume" data-pivot="10 88">
          <path d="M8 88 C32 150 55 213 105 247 C147 276 199 274 225 248 C244 229 234 204 213 199 C194 194 180 210 191 225 C198 235 211 231 215 222 C208 249 168 256 131 233 C84 204 55 145 29 79Z" fill="url(#sim-burgundy)" stroke="#a8803c" strokeWidth="2" />
          <path d="M216 222 C204 203 184 202 174 219 C187 238 205 239 216 222Z" fill="url(#sim-turquoise)" stroke="#e3c588" strokeWidth="2" />
          <ellipse cx="195" cy="220" rx="5" ry="8" fill="#3f121a" />
        </g>
        <g className="sim-plume" data-pivot="0 82">
          <path d="M0 78 C30 131 66 168 112 183 C149 195 184 188 205 170 C222 155 216 135 199 132 C183 129 172 143 180 155 C157 171 124 165 94 148 C57 126 31 93 17 68Z" fill="url(#sim-gold-light)" />
          <path d="M180 155 C184 137 202 132 214 145 C207 163 191 166 180 155Z" fill="url(#sim-turquoise)" stroke="#e3c588" strokeWidth="2" />
        </g>
      </g>

      {/* Far wing: behind the torso. Shoulder and hand can rotate independently. */}
      <g id="sim-wing-back" data-pivot="-30 -20">
        <g id="sim-wing-back-arm" data-pivot="-30 -20">
          <path d="M-30 -22 C-73 -58 -115 -94 -164 -119 C-207 -141 -255 -151 -306 -137 C-270 -121 -245 -96 -221 -68 C-259 -81 -293 -76 -322 -55 C-276 -48 -240 -27 -211 2 C-244 1 -274 16 -293 41 C-244 34 -190 22 -143 8 C-99 -5 -60 -18 -30 -22Z" fill="url(#sim-burgundy)" stroke="#a8803c" strokeWidth="2.5" />
          <path d="M-33 -25 C-92 -75 -162 -120 -240 -137 C-205 -105 -159 -66 -111 -39 C-80 -22 -53 -17 -33 -25Z" fill="url(#sim-gold)" />
          <path d="M-45 -12 C-103 -38 -175 -59 -252 -59 C-208 -35 -157 -12 -108 -3 C-80 2 -59 -3 -45 -12Z" fill="url(#sim-gold-light)" />
          <path d="M-49 0 C-102 5 -164 20 -218 48 C-166 43 -119 31 -80 17 C-64 11 -54 6 -49 0Z" fill="url(#sim-burgundy)" />
          <path d="M-53 -24 C-117 -79 -181 -117 -252 -133 M-58 -12 C-124 -42 -190 -56 -253 -55 M-65 1 C-119 15 -169 29 -218 44" fill="none" stroke="#e3c588" strokeWidth="1.8" opacity=".8" />
        </g>
        <g id="sim-wing-back-hand" data-pivot="-150 -60">
          <g className="sim-feather" data-pivot="-72 -42">
            <path d="M-72 -42 C-121 -105 -191 -169 -267 -188 C-245 -145 -207 -101 -166 -70 C-130 -45 -98 -37 -72 -42Z" fill="url(#sim-gold-light)" stroke="#a8803c" strokeWidth="2" />
            <path d="M-72 -42 Q-173 -119 -267 -188" fill="none" stroke="#f0dba6" strokeWidth="2" />
          </g>
          <g className="sim-feather" data-pivot="-91 -30">
            <path d="M-91 -30 C-145 -80 -222 -133 -303 -145 C-270 -109 -225 -76 -178 -53 C-140 -35 -111 -27 -91 -30Z" fill="url(#sim-burgundy)" stroke="#a8803c" strokeWidth="2" />
            <path d="M-91 -30 Q-202 -100 -303 -145" fill="none" stroke="#e3c588" strokeWidth="1.8" />
          </g>
          <g className="sim-feather" data-pivot="-107 -17">
            <path d="M-107 -17 C-167 -48 -244 -80 -319 -83 C-278 -58 -228 -34 -181 -22 C-147 -13 -121 -12 -107 -17Z" fill="url(#sim-gold)" stroke="#a8803c" strokeWidth="2" />
          </g>
          <g className="sim-feather" data-pivot="-117 -4">
            <path d="M-117 -4 C-177 -17 -246 -29 -309 -15 C-263 -2 -215 8 -171 9 C-145 9 -126 4 -117 -4Z" fill="url(#sim-gold-light)" stroke="#a8803c" strokeWidth="2" />
          </g>
          <g className="sim-feather" data-pivot="-119 10">
            <path d="M-119 10 C-168 16 -226 36 -270 67 C-221 57 -177 43 -144 27 C-130 20 -122 15 -119 10Z" fill="url(#sim-burgundy)" stroke="#a8803c" strokeWidth="2" />
          </g>
          <g className="sim-feather" data-pivot="-111 22">
            <path d="M-111 22 C-151 42 -192 70 -219 103 C-181 84 -146 61 -124 40 C-116 32 -112 26 -111 22Z" fill="url(#sim-gold)" stroke="#a8803c" strokeWidth="2" />
          </g>
          <g className="sim-feather" data-pivot="-96 30">
            <path d="M-96 30 C-124 59 -150 91 -163 128 C-137 101 -115 72 -102 48 C-98 40 -96 34 -96 30Z" fill="url(#sim-gold-light)" stroke="#a8803c" strokeWidth="2" />
          </g>
        </g>
      </g>

      {/* Body */}
      <g id="sim-body" data-pivot="0 0">
        <path d="M-42 -24 C-53 6 -42 48 -22 76 C-10 93 8 103 23 87 C49 59 52 18 34 -14 C16 -44 -24 -51 -42 -24Z" fill="url(#sim-burgundy)" stroke="#a8803c" strokeWidth="2.5" />
        <path d="M-29 4 C-20 32 -7 61 6 81 C22 58 34 29 32 1 C16 -10 -12 -9 -29 4Z" fill="url(#sim-gold-light)" />
        <path d="M-26 15 Q0 34 29 14 M-23 34 Q0 52 24 34 M-16 54 Q1 68 17 54" fill="none" stroke="#8e682f" strokeWidth="2" />
        <path d="M-35 -20 C-20 -33 1 -35 20 -24" fill="none" stroke="#e3c588" strokeWidth="2" />
        <path d="M-5 84 Q0 103 6 119" fill="none" stroke="#c6a15b" strokeWidth="4" />
      </g>

      {/* Neck and head */}
      <g id="sim-neck" data-pivot="20 -40">
        <path d="M17 -33 C28 -72 42 -108 65 -137 C78 -154 99 -164 119 -157 C133 -152 140 -137 133 -123 C126 -108 111 -101 95 -108 C81 -114 77 -127 83 -139 C67 -116 59 -84 55 -55 C51 -29 42 -8 29 5Z" fill="url(#sim-gold-light)" stroke="#a8803c" strokeWidth="2.5" />
        <path d="M37 -42 C45 -78 62 -113 88 -139 C76 -109 72 -80 67 -51 C59 -25 49 -10 35 -2Z" fill="url(#sim-burgundy)" opacity=".9" />
        <path d="M49 -54 C65 -69 77 -85 85 -105 M42 -39 C57 -54 66 -69 73 -85 M33 -22 C48 -34 58 -48 64 -62" fill="none" stroke="#e3c588" strokeWidth="2" />
        <g id="sim-head" data-pivot="90 -150">
          <path d="M91 -151 C105 -170 132 -174 151 -160 C168 -147 167 -126 151 -114 C137 -103 116 -108 103 -120 C93 -129 87 -141 91 -151Z" fill="url(#sim-gold-light)" stroke="#a8803c" strokeWidth="2.5" />
          <path d="M147 -143 C166 -144 188 -136 207 -122 C190 -122 176 -116 161 -107 C153 -116 148 -130 147 -143Z" fill="url(#sim-burgundy)" stroke="#a8803c" strokeWidth="2" />
          <path d="M202 -123 Q220 -116 235 -104 Q214 -107 193 -98 Q191 -111 202 -123Z" fill="url(#sim-gold)" stroke="#a8803c" strokeWidth="2" />
          <path d="M225 -106 Q236 -105 244 -99 Q232 -96 221 -99Z" fill="#3f121a" />
          <path d="M121 -139 Q135 -149 148 -138" fill="none" stroke="#3f121a" strokeWidth="3" />
          <ellipse cx="139" cy="-139" rx="4.5" ry="5.5" fill="#2f7f7a" stroke="#3f121a" strokeWidth="1.5" />
          <circle cx="140" cy="-140" r="1.7" fill="#e8dcc1" />
          <path d="M111 -151 Q127 -165 145 -159" fill="none" stroke="#e8dcc1" strokeWidth="2" />
          <path d="M121 -157 C108 -181 114 -202 132 -222 C131 -198 143 -180 151 -166Z" fill="url(#sim-burgundy)" stroke="#a8803c" strokeWidth="2" />
          <path d="M139 -160 C143 -187 160 -207 182 -214 C169 -191 171 -173 166 -157Z" fill="url(#sim-gold-light)" stroke="#a8803c" strokeWidth="2" />
          <path d="M157 -155 C176 -178 199 -187 220 -180 C197 -164 189 -148 176 -137Z" fill="url(#sim-turquoise)" stroke="#c6a15b" strokeWidth="2" />
          <path d="M108 -153 Q94 -170 96 -189" fill="none" stroke="#e3c588" strokeWidth="2" />
          <path d="M151 -114 Q162 -105 174 -108" fill="none" stroke="#8e682f" strokeWidth="2" />
        </g>
      </g>

      {/* Near wing: drawn in front of the torso. */}
      <g id="sim-wing-front" data-pivot="30 -20">
        <g id="sim-wing-front-arm" data-pivot="30 -20">
          <path d="M30 -22 C73 -58 115 -94 164 -119 C207 -141 255 -151 306 -137 C270 -121 245 -96 221 -68 C259 -81 293 -76 322 -55 C276 -48 240 -27 211 2 C244 1 274 16 293 41 C244 34 190 22 143 8 C99 -5 60 -18 30 -22Z" fill="url(#sim-burgundy)" stroke="#a8803c" strokeWidth="2.5" />
          <path d="M33 -25 C92 -75 162 -120 240 -137 C205 -105 159 -66 111 -39 C80 -22 53 -17 33 -25Z" fill="url(#sim-gold)" />
          <path d="M45 -12 C103 -38 175 -59 252 -59 C208 -35 157 -12 108 -3 C80 2 59 -3 45 -12Z" fill="url(#sim-gold-light)" />
          <path d="M49 0 C102 5 164 20 218 48 C166 43 119 31 80 17 C64 11 54 6 49 0Z" fill="url(#sim-burgundy)" />
          <path d="M53 -24 C117 -79 181 -117 252 -133 M58 -12 C124 -42 190 -56 253 -55 M65 1 C119 15 169 29 218 44" fill="none" stroke="#e3c588" strokeWidth="1.8" opacity=".8" />
        </g>
        <g id="sim-wing-front-hand" data-pivot="150 -60">
          <g className="sim-feather" data-pivot="72 -42">
            <path d="M72 -42 C121 -105 191 -169 267 -188 C245 -145 207 -101 166 -70 C130 -45 98 -37 72 -42Z" fill="url(#sim-gold-light)" stroke="#a8803c" strokeWidth="2" />
            <path d="M72 -42 Q173 -119 267 -188" fill="none" stroke="#f0dba6" strokeWidth="2" />
          </g>
          <g className="sim-feather" data-pivot="91 -30">
            <path d="M91 -30 C145 -80 222 -133 303 -145 C270 -109 225 -76 178 -53 C140 -35 111 -27 91 -30Z" fill="url(#sim-burgundy)" stroke="#a8803c" strokeWidth="2" />
            <path d="M91 -30 Q202 -100 303 -145" fill="none" stroke="#e3c588" strokeWidth="1.8" />
          </g>
          <g className="sim-feather" data-pivot="107 -17">
            <path d="M107 -17 C167 -48 244 -80 319 -83 C278 -58 228 -34 181 -22 C147 -13 121 -12 107 -17Z" fill="url(#sim-gold)" stroke="#a8803c" strokeWidth="2" />
          </g>
          <g className="sim-feather" data-pivot="117 -4">
            <path d="M117 -4 C177 -17 246 -29 309 -15 C263 -2 215 8 171 9 C145 9 126 4 117 -4Z" fill="url(#sim-gold-light)" stroke="#a8803c" strokeWidth="2" />
          </g>
          <g className="sim-feather" data-pivot="119 10">
            <path d="M119 10 C168 16 226 36 270 67 C221 57 177 43 144 27 C130 20 122 15 119 10Z" fill="url(#sim-burgundy)" stroke="#a8803c" strokeWidth="2" />
          </g>
          <g className="sim-feather" data-pivot="111 22">
            <path d="M111 22 C151 42 192 70 219 103 C181 84 146 61 124 40 C116 32 112 26 111 22Z" fill="url(#sim-gold)" stroke="#a8803c" strokeWidth="2" />
          </g>
          <g className="sim-feather" data-pivot="96 30">
            <path d="M96 30 C124 59 150 91 163 128 C137 101 115 72 102 48 C98 40 96 34 96 30Z" fill="url(#sim-gold-light)" stroke="#a8803c" strokeWidth="2" />
          </g>
        </g>
      </g>
    </g>
  );
}
