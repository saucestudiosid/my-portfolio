/** Belakang kartu: raja orisinal, atas-bawah seperti kartu remi */
const INK = "#131114", DARK = "#2a262c", MID = "#5F5D66", SOFT = "#8E8C94", LIGHT = "#B4B2B9";

const star = "M0-9 2.500-2.500 9 0 2.500 2.500 0 9-2.500 2.500-9 0-2.500-2.500Z";

function King() {
  return (
    <g stroke={INK} strokeWidth="2" strokeLinejoin="round">
      {/* jubah dan kerah */}
      <path d="M32 200V166Q58 126 112 120H188Q242 126 268 166V200Z" fill={DARK} />
      <path d="M78 132 150 200 222 132 196 122 150 168 104 122Z" fill={MID} />
      {[0, 1, 2, 3].map((i) => (
        <g key={i} fill={LIGHT} stroke="none">
          <circle cx={94 + i * 14} cy={139 + i * 14} r="3" />
          <circle cx={206 - i * 14} cy={139 + i * 14} r="3" />
        </g>
      ))}
      {/* rambut */}
      <path d="M118 62Q92 82 98 112Q90 128 108 132Q126 130 122 112V70ZM182 62Q208 82 202 112Q210 128 192 132Q174 130 178 112V70Z" fill={MID} />
      {/* wajah */}
      <path d="M120 62H180V100Q178 128 150 134Q122 128 120 100Z" fill={LIGHT} />
      <path d="M129 80q8-6 15 0M156 80q8-6 15 0M150 82v17h-6" fill="none" />
      <circle cx="137" cy="86" r="2.500" fill={INK} />
      <circle cx="163" cy="86" r="2.500" fill={INK} />
      {/* janggut dan kumis */}
      <path d="M120 98Q122 140 150 158Q178 140 180 98Q166 114 150 108Q134 114 120 98Z" fill={SOFT} />
      <path d="M150 106Q134 100 126 114Q140 120 150 110Q160 120 174 114Q166 100 150 106Z" fill={DARK} />
      <path d="M138 126q4 14 12 20M162 126q-4 14-12 20M150 122v20" fill="none" />
      {/* mahkota */}
      <path d="M116 62 110 26 132 44 150 18 168 44 190 26 184 62Z" fill={SOFT} />
      <path d="M116 52H184V64H116Z" fill={MID} />
      <path d="M150 52l6 6-6 6-6-6Z" fill={LIGHT} />
      {[[110, 24], [150, 16], [190, 24]].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="4" fill={LIGHT} />
      ))}
      {/* lencana bintang */}
      <circle cx="68" cy="166" r="17" fill={MID} />
      <path d={star} transform="translate(68 166)" fill={LIGHT} />
    </g>
  );
}

export default function CardBack() {
  return (
    <svg viewBox="0 0 300 400" className="absolute inset-0 h-full w-full" aria-hidden="true">
      <rect width="300" height="400" fill="#1A171C" />
      <rect x="20" y="10" width="260" height="380" rx="10" fill="none" stroke={MID} strokeWidth="2" />
      <King />
      <g transform="rotate(180 150 200)">
        <King />
      </g>
      <path d="M22 200H278" stroke={SOFT} strokeWidth="2" />
      <g fill={LIGHT} fontSize="24" fontWeight="600" textAnchor="middle">
        <text x="42" y="42">I</text>
        <text x="42" y="42" transform="rotate(180 150 200)">I</text>
      </g>
    </svg>
  );
}