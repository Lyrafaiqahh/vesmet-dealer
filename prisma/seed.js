const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const initialProducts = [
  {
    name: "Vespa GTS 300 HPE",
    price: 52000000,
    category: "TOURING",
    colorName: "Red Passione",
    colorHex: "#D63A2F",
    image: "",
    year: "2025",
    engine: "HPE (High Performance Engine), Single Cylinder, 4 Valves",
    capacity: "278 cc",
    transmission: "Automatic CVT",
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
    name: "Vespa Primavera",
    price: 38500000,
    category: "URBAN",
    colorName: "Matte Black",
    colorHex: "#1E1E1E",
    image: "",
    year: "2025",
    engine: "i-get, Single Cylinder, 3 Valves",
    capacity: "154.8 cc",
    transmission: "Automatic CVT",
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
    name: "Vespa Sprint S",
    price: 41000000,
    category: "SPORT",
    colorName: "Sage Green",
    colorHex: "#8FA89B",
    image: "",
    year: "2025",
    engine: "i-get, Single Cylinder, 3 Valves",
    capacity: "154.8 cc",
    transmission: "Automatic CVT",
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

const initialTestimonials = [
  {
    reviewerName: "Budi Santoso",
    reviewerCity: "Surabaya",
    rating: 5,
    quote: "Proses pembelian GTS 300 sangat mudah dan cepat. Pelayanan dari sales representative VESMET sangat profesional dan informatif dari awal hingga unit dikirim ke rumah.",
    isApproved: true
  },
  {
    reviewerName: "Sari Dewi",
    reviewerCity: "Sidoarjo",
    rating: 5,
    quote: "Servis rutin berkala di sini selalu memuaskan. Mekaniknya sangat teliti, pengerjaan transparan, dan keaslian suku cadang Piaggio orisinalnya sangat terjamin bergaransi.",
    isApproved: true
  },
  {
    reviewerName: "Rizal Hakim",
    reviewerCity: "Gresik",
    rating: 5,
    quote: "Kemudahan booking test ride secara online sangat membantu. Begitu dicoba langsung mantap, beli unit Vespa Sprint S di VESMET Surabaya sama sekali tidak menyesal.",
    isApproved: true
  }
];

async function main() {
  console.log('Clearing old database records...');
  await prisma.product.deleteMany({});
  await prisma.testimonial.deleteMany({});

  console.log('Seeding products...');
  for (const prod of initialProducts) {
    await prisma.product.create({
      data: prod
    });
  }

  console.log('Seeding testimonials...');
  for (const test of initialTestimonials) {
    await prisma.testimonial.create({
      data: test
    });
  }

  console.log('Database seeding finished.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
