export interface VespaModel {
  id: string;
  name: string;
  category: 'TOURING' | 'URBAN' | 'SPORT';
  price: string;
  priceRaw: number;
  engine: string;
  capacity: string;
  transmission: string;
  year: string;
  colorName: string;
  colorHex: string;
  colors: { name: string; hex: string }[];
  tagline: string;
  description: string;
  specs: {
    [key: string]: string;
  };
}

export const VESPA_MODELS: VespaModel[] = [
  {
    id: "vespa-gts-300-hpe",
    name: "Vespa GTS 300 HPE",
    category: "TOURING",
    price: "Rp 52.000.000",
    priceRaw: 52000000,
    year: "2025",
    colorName: "Red Passione",
    colorHex: "#D63A2F",
    engine: "HPE (High Performance Engine), Single Cylinder, 4 Valves",
    capacity: "278 cc",
    transmission: "Automatic CVT",
    colors: [
      { name: "Red Passione", hex: "#D63A2F" },
      { name: "White Innocenza", hex: "#F3F3F3" }
    ],
    tagline: "The Pinnacle of Touring Power and Italian Elegance",
    description: "Vespa GTS 300 HPE didesain khusus bagi petualang yang mendambakan performa mesin terbesar Piaggio dipadukan dengan kenyamanan bodi kokoh klasik berkeliling Surabaya hingga jarak jauh.",
    specs: {
      "Tipe Mesin": "HPE Single Cylinder, 4-Valves, Liquid Cooled",
      "Kapasitas Mesin": "278 cc",
      "Daya Maksimal": "17.5 kW / 8,250 rpm",
      "Torsi Maksimal": "26.0 Nm / 5,250 rpm",
      "Sistem Bahan Bakar": "Electronic Injection",
      "Rem Depan": "Ø 220 mm disc brake with ABS/ASR",
      "Rem Belakang": "Ø 220 mm disc brake with ABS/ASR",
      "Kapasitas Tangki": "8.5 L (± 0.5 L)"
    }
  },
  {
    id: "vespa-primavera",
    name: "Vespa Primavera",
    category: "URBAN",
    price: "Rp 38.500.000",
    priceRaw: 38500000,
    year: "2025",
    colorName: "Matte Black",
    colorHex: "#1E1E1E",
    engine: "i-get, Single Cylinder, 3 Valves",
    capacity: "154.8 cc",
    transmission: "Automatic CVT",
    colors: [
      { name: "Matte Black", hex: "#1E1E1E" },
      { name: "Grey Materia", hex: "#7E8287" }
    ],
    tagline: "A Fresh and Vibrant Style Icon for Surabaya's Streets",
    description: "Vespa Primavera mewarisi kelincahan legendaris dengan siluet bulat klasik retro. Edisi warna Matte Black memancarkan kemewahan misterius bagi pengendara komuter perkotaan urban.",
    specs: {
      "Tipe Mesin": "i-get, Single Cylinder, 3-Valves, Air Cooled",
      "Kapasitas Mesin": "154.8 cc",
      "Daya Maksimal": "8.7 kW / 7,500 rpm",
      "Torsi Maksimal": "12.0 Nm / 5,000 rpm",
      "Sistem Bahan Bakar": "Electronic Injection",
      "Rem Depan": "Ø 200 mm disc brake with ABS",
      "Rem Belakang": "Ø 140 mm drum brake",
      "Kapasitas Tangki": "7.0 L (± 0.5 L)"
    }
  },
  {
    id: "vespa-sprint-s",
    name: "Vespa Sprint S",
    category: "SPORT",
    price: "Rp 41.000.000",
    priceRaw: 41000000,
    year: "2025",
    colorName: "Sage Green",
    colorHex: "#8FA89B",
    engine: "i-get, Single Cylinder, 3 Valves",
    capacity: "154.8 cc",
    transmission: "Automatic CVT",
    colors: [
      { name: "Sage Green", hex: "#8FA89B" },
      { name: "Yellow Sole", hex: "#ECC844" }
    ],
    tagline: "Dynamic, Bold and Built with Sporty Grit",
    description: "Vespa Sprint S menampilkan jiwa muda yang sporty dengan lampu heksagonal khas. Edisi warna Sage Green berpadu dengan aksen stiker minimalis hitam, menonjolkan kegesitan berkendara perkotaan.",
    specs: {
      "Tipe Mesin": "i-get, Single Cylinder, 3-Valves, Air Cooled",
      "Kapasitas Mesin": "154.8 cc",
      "Daya Maksimal": "8.7 kW / 7,500 rpm",
      "Torsi Maksimal": "12.0 Nm / 5,000 rpm",
      "Sistem Bahan Bakar": "Electronic Injection",
      "Rem Depan": "Ø 200 mm disc brake with ABS",
      "Rem Belakang": "Ø 140 mm drum brake",
      "Kapasitas Tangki": "7.0 L (± 0.5 L)"
    }
  }
];
