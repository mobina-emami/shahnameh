type SimurghProps = { className?: string };

export function Simurgh({ className = "" }: SimurghProps) {
  return (
    <g id="sim-root" className={className}>
      <defs>
        <linearGradient id="sim-feather-gold" x1="0" y1="0" x2="0.8" y2="1">
          <stop offset="0" stopColor="#f3d99a" />
          <stop offset=".34" stopColor="#d5a94f" />
          <stop offset=".72" stopColor="#a97835" />
          <stop offset="1" stopColor="#54321f" />
        </linearGradient>
        <linearGradient id="sim-feather-copper" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e9b66a" />
          <stop offset=".42" stopColor="#9a482d" />
          <stop offset="1" stopColor="#3f121a" />
        </linearGradient>
        <linearGradient id="sim-feather-burgundy" x1="0" y1="0" x2=".9" y2="1">
          <stop offset="0" stopColor="#a94b3d" />
          <stop offset=".5" stopColor="#651d2a" />
          <stop offset="1" stopColor="#260e15" />
        </linearGradient>
        <linearGradient id="sim-body-gold" x1="0" y1="0" x2="1" y2=".8">
          <stop offset="0" stopColor="#f1d89a" />
          <stop offset=".3" stopColor="#c99a4b" />
          <stop offset=".68" stopColor="#76502d" />
          <stop offset="1" stopColor="#321c18" />
        </linearGradient>
        <linearGradient id="sim-ivory" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff0cf" />
          <stop offset="1" stopColor="#c6a15b" />
        </linearGradient>
        <linearGradient id="sim-teal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#9ac2a7" />
          <stop offset=".45" stopColor="#2f7f7a" />
          <stop offset="1" stopColor="#173f43" />
        </linearGradient>
        <linearGradient id="sim-wing-shadow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e8c47b" />
          <stop offset=".5" stopColor="#8b5934" />
          <stop offset="1" stopColor="#321a19" />
        </linearGradient>
      </defs>

      {/* Flowing tail: six independently pivoted plumes, trailing behind the body. */}
      <g id="sim-tail" data-pivot="8 72">
        <g className="sim-plume" data-pivot="24 83">
          <path d="M18 74 C66 100 108 129 157 143 C203 157 244 145 270 119 C287 101 283 78 264 73 C246 68 231 82 238 96 C243 105 254 105 260 99 C248 128 215 137 179 126 C122 109 77 72 39 53Z" fill="url(#sim-feather-gold)" stroke="#76502d" strokeWidth="2" />
          <path d="M38 76 C94 111 148 139 204 139" fill="none" stroke="#f0d69a" strokeWidth="2" opacity=".8" />
          <path d="M260 99 C248 80 231 81 220 95 C231 112 249 114 260 99Z" fill="url(#sim-teal)" stroke="#e3c588" strokeWidth="2" />
          <ellipse cx="241" cy="97" rx="5" ry="8" fill="#3f121a" />
          <circle cx="241" cy="97" r="2.2" fill="#e8dcc1" />
        </g>
        <g className="sim-plume" data-pivot="15 86">
          <path d="M12 82 C52 128 88 175 127 204 C169 235 216 231 242 207 C260 190 251 169 233 167 C215 165 204 181 214 194 C221 203 233 198 237 191 C228 219 191 224 157 204 C111 177 74 124 31 66Z" fill="url(#sim-feather-copper)" stroke="#5b3327" strokeWidth="2" />
          <path d="M32 91 C80 152 130 194 184 214" fill="none" stroke="#e7bd78" strokeWidth="2" />
          <path d="M237 191 C226 172 207 173 197 188 C208 205 226 207 237 191Z" fill="url(#sim-teal)" stroke="#e3c588" strokeWidth="2" />
          <ellipse cx="217" cy="189" rx="4.5" ry="7" fill="#3f121a" />
        </g>
        <g className="sim-plume" data-pivot="4 91">
          <path d="M4 88 C24 145 40 204 36 250 C32 290 -2 313 -35 300 C-57 284 -60 264 -42 255 C-25 244 -7 257 -14 273 C-18 284 -32 284 -39 275 C-30 302 2 299 17 270 C33 239 22 158 -13 78Z" fill="url(#sim-feather-gold)" stroke="#76502d" strokeWidth="2" />
          <path d="M-38 275 C-31 253 -11 246 2 262 C-7 283 -26 290 -38 275Z" fill="url(#sim-teal)" stroke="#e3c588" strokeWidth="2" />
          <ellipse cx="-18" cy="270" rx="4.5" ry="7" fill="#3f121a" />
        </g>
        <g className="sim-plume" data-pivot="25 78">
          <path d="M23 71 C75 91 132 103 181 96 C226 89 251 62 248 39 C246 20 226 13 212 27 C199 40 207 56 222 58 C194 83 153 82 112 70 C77 60 48 43 30 48Z" fill="url(#sim-feather-burgundy)" stroke="#6b3b2b" strokeWidth="2" />
          <path d="M38 63 C96 83 151 91 205 75" fill="none" stroke="#e8c47b" strokeWidth="2" />
          <path d="M222 58 C211 40 194 42 186 58 C199 73 215 72 222 58Z" fill="url(#sim-teal)" stroke="#e3c588" strokeWidth="2" />
          <ellipse cx="204" cy="57" rx="4.5" ry="7" fill="#3f121a" />
        </g>
        <g className="sim-plume" data-pivot="13 86">
          <path d="M12 83 C53 119 99 150 141 160 C183 171 214 157 223 135 C231 116 216 101 199 109 C184 116 184 132 197 140 C169 157 132 137 100 117 C65 95 39 68 25 62Z" fill="url(#sim-feather-gold)" stroke="#76502d" strokeWidth="2" />
          <path d="M28 78 C82 119 133 144 188 146" fill="none" stroke="#f1d89a" strokeWidth="2" />
          <path d="M197 140 C188 123 171 123 161 137 C172 153 189 155 197 140Z" fill="url(#sim-teal)" stroke="#e3c588" strokeWidth="2" />
        </g>
        <g className="sim-plume" data-pivot="5 83">
          <path d="M3 78 C30 116 55 149 69 185 C83 222 66 249 41 253 C22 256 11 239 21 225 C30 213 45 218 47 230 C61 205 42 172 24 143 C10 119 -4 93 -13 70Z" fill="url(#sim-feather-copper)" stroke="#5b3327" strokeWidth="2" />
          <path d="M-2 89 C22 146 47 188 53 225" fill="none" stroke="#e8c47b" strokeWidth="2" />
          <path d="M47 230 C32 217 17 224 15 240 C30 251 44 246 47 230Z" fill="url(#sim-teal)" stroke="#e3c588" strokeWidth="2" />
        </g>
      </g>

      {/* Far wing, behind body. The arm and hand are separate GSAP joints. */}
      <g id="sim-wing-back" data-pivot="-18 -18">
        <g id="sim-wing-back-arm" data-pivot="-18 -18">
          <path d="M-22 -23 C-61 -51 -98 -78 -133 -103 C-174 -132 -215 -154 -264 -153 C-231 -127 -209 -101 -188 -72 C-224 -90 -265 -88 -303 -67 C-258 -58 -224 -35 -197 -8 C-232 -13 -269 -1 -295 24 C-247 19 -204 15 -165 5 C-109 -9 -63 -22 -22 -23Z" fill="url(#sim-wing-shadow)" stroke="#5a3826" strokeWidth="2" />
          <path d="M-29 -27 C-84 -76 -154 -121 -231 -145 C-201 -112 -163 -80 -118 -51 C-83 -29 -52 -20 -29 -27Z" fill="url(#sim-feather-gold)" />
          <path d="M-43 -13 C-106 -48 -178 -71 -257 -70 C-213 -44 -165 -21 -116 -9 C-82 0 -57 -4 -43 -13Z" fill="url(#sim-feather-copper)" />
          <path d="M-58 1 C-115 7 -175 25 -228 52 C-176 48 -126 35 -86 19 C-69 12 -61 6 -58 1Z" fill="url(#sim-feather-burgundy)" />
          <path d="M-31 -27 Q-130 -111 -231 -145 M-45 -13 Q-148 -62 -257 -70 M-58 1 Q-143 31 -228 52" fill="none" stroke="#f0d69a" strokeWidth="1.7" opacity=".8" />
        </g>
        <g id="sim-wing-back-hand" data-pivot="-145 -57">
          <g className="sim-feather" data-pivot="-70 -42">
            <path d="M-70 -42 C-111 -99 -170 -160 -239 -194 C-221 -151 -191 -109 -154 -76 C-121 -49 -91 -38 -70 -42Z" fill="url(#sim-feather-gold)" stroke="#69452b" strokeWidth="1.8" />
            <path d="M-70 -42 Q-167 -132 -239 -194" fill="none" stroke="#f3d99a" strokeWidth="2" />
          </g>
          <g className="sim-feather" data-pivot="-88 -31">
            <path d="M-88 -31 C-137 -79 -209 -131 -286 -153 C-257 -115 -218 -81 -172 -54 C-135 -34 -106 -27 -88 -31Z" fill="url(#sim-feather-copper)" stroke="#69452b" strokeWidth="1.8" />
            <path d="M-88 -31 Q-193 -111 -286 -153" fill="none" stroke="#e8c47b" strokeWidth="1.7" />
          </g>
          <g className="sim-feather" data-pivot="-103 -18">
            <path d="M-103 -18 C-159 -48 -232 -83 -310 -91 C-273 -62 -226 -36 -179 -20 C-143 -9 -117 -12 -103 -18Z" fill="url(#sim-feather-gold)" stroke="#69452b" strokeWidth="1.8" />
          </g>
          <g className="sim-feather" data-pivot="-113 -5">
            <path d="M-113 -5 C-173 -22 -244 -34 -313 -23 C-267 -7 -220 5 -174 9 C-143 11 -122 4 -113 -5Z" fill="url(#sim-feather-burgundy)" stroke="#69452b" strokeWidth="1.8" />
          </g>
          <g className="sim-feather" data-pivot="-115 8">
            <path d="M-115 8 C-169 11 -229 28 -282 57 C-231 52 -183 40 -143 25 C-126 18 -118 12 -115 8Z" fill="url(#sim-feather-copper)" stroke="#69452b" strokeWidth="1.8" />
          </g>
          <g className="sim-feather" data-pivot="-106 20">
            <path d="M-106 20 C-151 38 -198 65 -235 99 C-191 82 -152 60 -122 39 C-112 31 -108 25 -106 20Z" fill="url(#sim-feather-gold)" stroke="#69452b" strokeWidth="1.8" />
          </g>
          <g className="sim-feather" data-pivot="-91 29">
            <path d="M-91 29 C-123 54 -157 88 -178 126 C-144 100 -116 72 -99 47 C-93 39 -91 33 -91 29Z" fill="url(#sim-feather-burgundy)" stroke="#69452b" strokeWidth="1.8" />
          </g>
          <path d="M-64 -34 C-115 -77 -172 -112 -227 -130 C-190 -91 -143 -59 -94 -38Z" fill="url(#sim-feather-gold)" opacity=".85" />
          <path d="M-75 -18 C-130 -44 -184 -59 -239 -61 C-195 -34 -147 -15 -99 -9Z" fill="url(#sim-feather-copper)" opacity=".9" />
        </g>
      </g>

      {/* Torso: strong breast, layered contour feathers and talons. */}
      <g id="sim-body" data-pivot="0 0">
        <path d="M-43 -25 C-58 -4 -50 36 -31 66 C-13 94 16 105 39 82 C59 61 60 20 39 -12 C18 -43 -23 -52 -43 -25Z" fill="url(#sim-body-gold)" stroke="#5a3826" strokeWidth="2.5" />
        <path d="M-34 -10 C-25 20 -8 53 15 83 C34 56 44 27 37 -2 C17 -19 -13 -22 -34 -10Z" fill="url(#sim-feather-copper)" opacity=".88" />
        <path d="M-34 7 C-19 20 -3 24 13 18 M-30 25 C-13 39 7 42 26 31 M-21 46 C-7 57 9 60 22 52 M-9 66 Q3 74 14 67" fill="none" stroke="#f0d69a" strokeWidth="2" opacity=".8" />
        <path d="M-38 -21 C-25 -37 -5 -42 16 -32" fill="none" stroke="#f3d99a" strokeWidth="2.5" />
        <path d="M-14 83 C-23 102 -29 119 -39 131 M16 87 C25 104 34 118 43 128" fill="none" stroke="#4b3024" strokeWidth="5" />
        <path d="M-39 130 Q-50 140 -57 132 M-39 130 Q-31 144 -24 136 M43 128 Q54 139 62 130 M43 128 Q35 143 28 135" fill="none" stroke="#c6a15b" strokeWidth="4" strokeLinecap="round" />
        <path d="M-5 -23 C-3 -5 3 7 12 16" fill="none" stroke="#e8c47b" strokeWidth="2" opacity=".8" />
      </g>

      {/* Neck and head: long arched neck, crested profile facing left. */}
      <g id="sim-neck" data-pivot="-25 -35">
        <path d="M-28 -22 C-55 -54 -91 -84 -116 -116 C-135 -141 -139 -168 -122 -187 C-107 -204 -81 -199 -69 -181 C-58 -164 -68 -146 -83 -142 C-98 -139 -110 -151 -105 -164 C-118 -148 -111 -126 -92 -105 C-67 -78 -34 -54 -7 -38Z" fill="url(#sim-body-gold)" stroke="#5a3826" strokeWidth="2.5" />
        <path d="M-93 -130 C-119 -158 -122 -183 -105 -192 C-88 -202 -71 -184 -76 -166 C-81 -149 -65 -139 -53 -130 C-67 -121 -81 -122 -93 -130Z" fill="url(#sim-feather-copper)" />
        <path d="M-111 -156 Q-96 -145 -83 -148 M-113 -170 Q-98 -161 -83 -165 M-105 -183 Q-91 -177 -80 -180" fill="none" stroke="#f0d69a" strokeWidth="2" />
        <path d="M-70 -117 C-54 -97 -37 -79 -19 -65 M-87 -130 C-67 -109 -52 -92 -39 -76" fill="none" stroke="#e8c47b" strokeWidth="2" />
        <g id="sim-head" data-pivot="-112 -167">
          <path d="M-128 -184 C-144 -199 -142 -222 -125 -236 C-108 -250 -82 -245 -68 -229 C-55 -214 -61 -193 -79 -182 C-96 -171 -115 -173 -128 -184Z" fill="url(#sim-feather-gold)" stroke="#5a3826" strokeWidth="2.5" />
          <path d="M-137 -202 C-158 -211 -174 -207 -190 -194 C-174 -191 -158 -185 -143 -174 C-134 -181 -131 -191 -137 -202Z" fill="url(#sim-feather-copper)" stroke="#5a3826" strokeWidth="2" />
          <path d="M-185 -195 Q-203 -188 -214 -176 Q-196 -180 -178 -178Z" fill="#3f121a" stroke="#a8803c" strokeWidth="1.5" />
          <path d="M-121 -211 Q-108 -221 -94 -213" fill="none" stroke="#3f121a" strokeWidth="3" />
          <ellipse cx="-105" cy="-214" rx="4.7" ry="5.5" fill="#2f7f7a" stroke="#3f121a" strokeWidth="1.5" />
          <circle cx="-106" cy="-215" r="1.7" fill="#e8dcc1" />
          <path d="M-128 -221 Q-111 -231 -94 -223" fill="none" stroke="#f5dfa8" strokeWidth="2" />
          {/* Flame-like crest plumes */}
          <path d="M-125 -236 C-151 -245 -158 -264 -149 -278 C-137 -264 -119 -252 -109 -244Z" fill="url(#sim-feather-burgundy)" stroke="#a8803c" strokeWidth="2" />
          <path d="M-111 -239 C-128 -252 -122 -271 -101 -279 C-100 -260 -87 -248 -88 -241Z" fill="url(#sim-feather-gold)" stroke="#a8803c" strokeWidth="2" />
          <path d="M-94 -239 C-99 -252 -83 -270 -59 -278 C-70 -258 -66 -245 -73 -235Z" fill="url(#sim-teal)" stroke="#a8803c" strokeWidth="2" />
          <path d="M-137 -230 C-158 -232 -171 -246 -176 -260 C-156 -252 -140 -246 -126 -237Z" fill="url(#sim-feather-copper)" stroke="#a8803c" strokeWidth="2" />
          <path d="M-77 -236 C-57 -251 -45 -268 -47 -284 C-64 -269 -78 -255 -87 -238Z" fill="url(#sim-feather-gold)" stroke="#a8803c" strokeWidth="2" />
          <path d="M-135 -185 Q-117 -174 -98 -180" fill="none" stroke="#8e682f" strokeWidth="2" />
          <path d="M-145 -201 Q-132 -194 -124 -186" fill="none" stroke="#e8c47b" strokeWidth="2" />
        </g>
      </g>

      {/* Near wing: front of body; larger, lifted, with visible primaries. */}
      <g id="sim-wing-front" data-pivot="20 -18">
        <g id="sim-wing-front-arm" data-pivot="20 -18">
          <path d="M20 -23 C58 -57 94 -91 132 -122 C174 -157 219 -184 273 -186 C243 -158 220 -127 200 -92 C240 -117 283 -119 322 -98 C279 -82 244 -54 217 -20 C252 -31 291 -23 319 1 C271 4 230 17 192 39 C148 63 92 27 20 -23Z" fill="url(#sim-wing-shadow)" stroke="#553426" strokeWidth="2.5" />
          <path d="M28 -28 C82 -83 151 -138 230 -174 C201 -134 163 -95 119 -63 C81 -36 50 -22 28 -28Z" fill="url(#sim-feather-gold)" />
          <path d="M43 -14 C105 -56 183 -92 265 -106 C226 -74 179 -42 129 -22 C91 -7 59 -5 43 -14Z" fill="url(#sim-feather-copper)" />
          <path d="M56 0 C122 -18 196 -31 273 -22 C228 0 179 18 131 27 C93 34 67 18 56 0Z" fill="url(#sim-feather-burgundy)" />
          <path d="M28 -28 Q137 -128 230 -174 M43 -14 Q157 -81 265 -106 M56 0 Q171 -28 273 -22" fill="none" stroke="#f3d99a" strokeWidth="1.8" opacity=".85" />
        </g>
        <g id="sim-wing-front-hand" data-pivot="145 -66">
          <g className="sim-feather" data-pivot="70 -46">
            <path d="M70 -46 C117 -119 184 -190 265 -224 C241 -174 207 -124 166 -83 C129 -54 96 -40 70 -46Z" fill="url(#sim-feather-gold)" stroke="#69452b" strokeWidth="1.8" />
            <path d="M70 -46 Q178 -155 265 -224" fill="none" stroke="#f6dfa6" strokeWidth="2" />
          </g>
          <g className="sim-feather" data-pivot="91 -34">
            <path d="M91 -34 C146 -91 224 -155 310 -181 C275 -135 231 -94 181 -59 C142 -35 111 -29 91 -34Z" fill="url(#sim-feather-copper)" stroke="#69452b" strokeWidth="1.8" />
            <path d="M91 -34 Q210 -130 310 -181" fill="none" stroke="#e8c47b" strokeWidth="1.7" />
          </g>
          <g className="sim-feather" data-pivot="107 -20">
            <path d="M107 -20 C169 -63 247 -107 326 -121 C286 -83 238 -49 189 -26 C151 -9 122 -12 107 -20Z" fill="url(#sim-feather-gold)" stroke="#69452b" strokeWidth="1.8" />
          </g>
          <g className="sim-feather" data-pivot="117 -5">
            <path d="M117 -5 C180 -29 252 -51 326 -48 C278 -20 228 3 181 13 C148 20 126 7 117 -5Z" fill="url(#sim-feather-burgundy)" stroke="#69452b" strokeWidth="1.8" />
          </g>
          <g className="sim-feather" data-pivot="119 10">
            <path d="M119 10 C177 2 239 2 304 23 C251 41 200 52 156 47 C133 44 121 25 119 10Z" fill="url(#sim-feather-copper)" stroke="#69452b" strokeWidth="1.8" />
          </g>
          <g className="sim-feather" data-pivot="111 24">
            <path d="M111 24 C159 26 215 42 265 75 C211 72 164 61 129 43 C117 37 112 30 111 24Z" fill="url(#sim-feather-gold)" stroke="#69452b" strokeWidth="1.8" />
          </g>
          <g className="sim-feather" data-pivot="95 34">
            <path d="M95 34 C129 52 170 82 200 121 C157 100 121 76 101 54 C96 46 94 39 95 34Z" fill="url(#sim-feather-burgundy)" stroke="#69452b" strokeWidth="1.8" />
          </g>
        </g>
      </g>

      {/* Small feather rows over the shoulders, painted like overlapping scales. */}
      <g fill="none" stroke="#5a3826" strokeWidth="1.2" opacity=".75">
        <path d="M-29 -31 Q-18 -44 -5 -35 Q-13 -23 -25 -22Z" fill="#e3c588" />
        <path d="M-13 -39 Q0 -50 12 -39 Q4 -27 -9 -28Z" fill="#c6a15b" />
        <path d="M3 -38 Q16 -47 27 -34 Q18 -23 6 -26Z" fill="#a8803c" />
        <path d="M-34 -18 Q-22 -30 -9 -20 Q-17 -8 -30 -9Z" fill="#a94b3d" />
        <path d="M-15 -22 Q-2 -34 11 -22 Q3 -10 -11 -11Z" fill="#e3c588" />
        <path d="M5 -20 Q18 -31 31 -18 Q23 -6 9 -8Z" fill="#651d2a" />
      </g>
    </g>
  );
}
