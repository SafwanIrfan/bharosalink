export interface PresetPhoto {
  id: string;
  label: string;
  url: string;
}

function svgDataUri(svg: string): string {
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export const PRESET_ITEM_PHOTOS: PresetPhoto[] = [
  {
    id: 'jacket',
    label: 'Denim Jacket',
    url: svgDataUri(
      `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300">
        <rect width="400" height="300" fill="#E2E8F0"/>
        <g transform="translate(125, 50)" fill="none" stroke="#1E3A5F" stroke-width="4.5" stroke-linejoin="round">
          <path d="M40 20 L65 8 L85 8 L110 20 L145 55 L122 80 L110 62 L110 175 L40 175 L40 62 L28 80 L5 55 Z" fill="#3B6998"/>
          <line x1="75" y1="35" x2="75" y2="175" stroke="#1E3A5F" stroke-width="3"/>
          <rect x="48" y="70" width="18" height="20" rx="2" fill="#2F557F" stroke="#1E3A5F" stroke-width="2.5"/>
          <rect x="84" y="70" width="18" height="20" rx="2" fill="#2F557F" stroke="#1E3A5F" stroke-width="2.5"/>
        </g>
        <text x="200" y="268" text-anchor="middle" font-family="system-ui, sans-serif" font-size="14" font-weight="600" fill="#334155">Vintage Denim</text>
      </svg>`
    ),
  },
  {
    id: 'earbuds',
    label: 'Wireless Earbuds',
    url: svgDataUri(
      `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300">
        <rect width="400" height="300" fill="#ECFDF5"/>
        <rect x="130" y="70" width="140" height="125" rx="34" fill="#FFFFFF" stroke="#0F172A" stroke-width="4"/>
        <line x1="130" y1="120" x2="270" y2="120" stroke="#CBD5E1" stroke-width="3"/>
        <circle cx="200" cy="142" r="5" fill="#059669"/>
        <rect x="176" y="102" width="48" height="8" rx="4" fill="#E2E8F0"/>
        <text x="200" y="255" text-anchor="middle" font-family="system-ui, sans-serif" font-size="14" font-weight="600" fill="#065F46">Audio &amp; Tech</text>
      </svg>`
    ),
  },
  {
    id: 'tote',
    label: 'Leather Tote',
    url: svgDataUri(
      `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300">
        <rect width="400" height="300" fill="#FEF3C7"/>
        <path d="M168 95 C168 58, 232 58, 232 95" fill="none" stroke="#78350F" stroke-width="5" stroke-linecap="round"/>
        <path d="M135 95 L265 95 L252 205 C251 212, 245 216, 238 216 L162 216 C155 216, 149 212, 148 205 Z" fill="#B45309" stroke="#78350F" stroke-width="4" stroke-linejoin="round"/>
        <rect x="184" y="118" width="32" height="10" rx="5" fill="#FDE68A"/>
        <text x="200" y="262" text-anchor="middle" font-family="system-ui, sans-serif" font-size="14" font-weight="600" fill="#78350F">Crafted Bag</text>
      </svg>`
    ),
  },
  {
    id: 'keyboard',
    label: 'Mechanical Keys',
    url: svgDataUri(
      `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300">
        <rect width="400" height="300" fill="#F1F5F9"/>
        <rect x="85" y="95" width="230" height="100" rx="14" fill="#0F172A"/>
        <g fill="#E2E8F0">
          <rect x="103" y="113" width="22" height="18" rx="3"/>
          <rect x="131" y="113" width="22" height="18" rx="3"/>
          <rect x="159" y="113" width="22" height="18" rx="3"/>
          <rect x="187" y="113" width="22" height="18" rx="3"/>
          <rect x="215" y="113" width="22" height="18" rx="3"/>
          <rect x="243" y="113" width="22" height="18" rx="3"/>
          <rect x="271" y="113" width="26" height="18" rx="3" fill="#10B981"/>
          <rect x="103" y="138" width="32" height="18" rx="3"/>
          <rect x="141" y="138" width="22" height="18" rx="3"/>
          <rect x="169" y="138" width="22" height="18" rx="3"/>
          <rect x="197" y="138" width="22" height="18" rx="3"/>
          <rect x="225" y="138" width="22" height="18" rx="3"/>
          <rect x="253" y="138" width="44" height="18" rx="3"/>
          <rect x="103" y="163" width="38" height="16" rx="3"/>
          <rect x="147" y="163" width="104" height="16" rx="3"/>
          <rect x="257" y="163" width="40" height="16" rx="3"/>
        </g>
        <text x="200" y="248" text-anchor="middle" font-family="system-ui, sans-serif" font-size="14" font-weight="600" fill="#334155">Desk Setup</text>
      </svg>`
    ),
  },
];

export const DELIVERY_WINDOWS = ['2 days', '3 days', '5 days', '7 days'] as const;

export const COURIER_OPTIONS = ['TCS', 'PostEx', 'Trax', 'Leopards'] as const;

export const DISPUTE_REASONS = [
  'Item damaged in transit',
  'Wrong item or size sent',
  'Not as described in DM',
  'Empty or tampered parcel',
] as const;

export const SAMPLE_RECEIPT_IMAGE = svgDataUri(
  `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="320" viewBox="0 0 480 320">
    <rect width="480" height="320" fill="#F8FAFC"/>
    <rect x="70" y="28" width="340" height="264" rx="12" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2"/>
    <rect x="70" y="28" width="340" height="54" rx="12" fill="#0F172A"/>
    <text x="95" y="61" font-family="system-ui, sans-serif" font-size="16" font-weight="700" fill="#FFFFFF">TCS EXPRESS • DISPATCH RECEIPT</text>
    <text x="95" y="114" font-family="monospace" font-size="13" fill="#475569">CN # : 7791-4820-9312</text>
    <text x="95" y="140" font-family="system-ui, sans-serif" font-size="13" fill="#475569">FROM : @sara.finds.khi (Karachi)</text>
    <text x="95" y="166" font-family="system-ui, sans-serif" font-size="13" fill="#475569">TO   : Ali (Lahore) • COD: Rs 0 (Escrow)</text>
    <line x1="95" y1="190" x2="385" y2="190" stroke="#E2E8F0" stroke-width="1.5" stroke-dasharray="4 4"/>
    <rect x="95" y="210" width="160" height="44" rx="8" fill="#ECFDF5" stroke="#A7F3D0" stroke-width="1.5"/>
    <text x="175" y="237" text-anchor="middle" font-family="system-ui, sans-serif" font-size="13" font-weight="600" fill="#059669">PARCEL ACCEPTED</text>
    <g fill="#0F172A" transform="translate(280, 212)">
      <rect x="0" y="0" width="4" height="40"/><rect x="8" y="0" width="2" height="40"/>
      <rect x="14" y="0" width="6" height="40"/><rect x="24" y="0" width="2" height="40"/>
      <rect x="30" y="0" width="5" height="40"/><rect x="40" y="0" width="3" height="40"/>
      <rect x="48" y="0" width="6" height="40"/><rect x="58" y="0" width="2" height="40"/>
      <rect x="64" y="0" width="4" height="40"/><rect x="74" y="0" width="5" height="40"/>
    </g>
  </svg>`
);

export const SAMPLE_ISSUE_IMAGE = svgDataUri(
  `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="320" viewBox="0 0 480 320">
    <rect width="480" height="320" fill="#FEF2F2"/>
    <rect x="60" y="34" width="360" height="252" rx="14" fill="#FFFFFF" stroke="#FECACA" stroke-width="2"/>
    <circle cx="240" cy="118" r="34" fill="#FEE2E2"/>
    <path d="M240 100 L240 122 M240 132 L240 134" stroke="#DC2626" stroke-width="5" stroke-linecap="round"/>
    <text x="240" y="182" text-anchor="middle" font-family="system-ui, sans-serif" font-size="16" font-weight="700" fill="#991B1B">Buyer Evidence Photo</text>
    <text x="240" y="208" text-anchor="middle" font-family="system-ui, sans-serif" font-size="13" fill="#B91C1C">Damaged seam &amp; torn packaging</text>
    <rect x="155" y="228" width="170" height="30" rx="15" fill="#FEF2F2" stroke="#FECACA"/>
    <text x="240" y="247" text-anchor="middle" font-family="monospace" font-size="11" font-weight="600" fill="#DC2626">TIMESTAMPED UPLOAD</text>
  </svg>`
);

