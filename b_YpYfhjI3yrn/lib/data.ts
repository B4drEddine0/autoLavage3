export interface Service {
  id: string
  name: string
  slug: string
  description: string
  shortDescription: string
  price: number
  duration: string
  category: "lavage" | "detailing" | "traitements" | "premium"
  features: string[]
  image: string
  popular?: boolean
}

export interface Center {
  id: string
  name: string
  slug: string
  city: string
  address: string
  phone: string
  email: string
  openingHours: {
    weekdays: string
    saturday: string
    sunday: string
  }
  services: string[]
  image: string
  coordinates: { lat: number; lng: number }
}

export interface Testimonial {
  id: string
  name: string
  city: string
  rating: number
  comment: string
  service: string
  avatar: string
}

export interface FAQ {
  id: string
  question: string
  answer: string
}

export interface BookingSlot {
  time: string
  available: boolean
}

export const services: Service[] = [
  {
    id: "1",
    name: "Lavage Express",
    slug: "lavage-express",
    description: "Notre lavage express est parfait pour un nettoyage rapide et efficace de votre véhicule. En seulement 20 minutes, votre voiture retrouve son éclat avec un lavage extérieur complet, un séchage soigné et un nettoyage des vitres. Idéal pour les personnes pressées qui souhaitent maintenir leur véhicule propre au quotidien.",
    shortDescription: "Lavage extérieur rapide et efficace pour un véhicule impeccable en 20 minutes.",
    price: 80,
    duration: "20 min",
    category: "lavage",
    features: ["Lavage extérieur haute pression", "Séchage complet", "Nettoyage des vitres", "Brillance des pneus"],
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop",
    popular: true
  },
  {
    id: "2",
    name: "Lavage Premium",
    slug: "lavage-premium",
    description: "Le lavage premium offre une expérience complète pour votre véhicule. En plus du lavage extérieur, nous prenons soin de l'intérieur avec un aspirateur professionnel, le nettoyage des plastiques et un parfum d'ambiance raffiné. Votre voiture ressort comme neuve, à l'intérieur comme à l'extérieur.",
    shortDescription: "Lavage complet intérieur et extérieur pour une propreté irréprochable.",
    price: 150,
    duration: "45 min",
    category: "lavage",
    features: ["Lavage extérieur complet", "Aspirateur intérieur", "Nettoyage plastiques", "Parfum d'ambiance", "Brillance pneus et jantes"],
    image: "https://images.unsplash.com/photo-1601362840469-51e4d8d58785?w=800&h=600&fit=crop",
    popular: true
  },
  {
    id: "3",
    name: "Lavage Complet",
    slug: "lavage-complet",
    description: "Notre formule de lavage la plus complète. Elle inclut un lavage extérieur minutieux, un nettoyage intérieur approfondi, le traitement des cuirs, le nettoyage du moteur et une finition parfaite. Recommandé tous les 2-3 mois pour maintenir votre véhicule dans un état optimal.",
    shortDescription: "Notre formule la plus complète pour un véhicule parfaitement entretenu.",
    price: 250,
    duration: "1h30",
    category: "lavage",
    features: ["Lavage extérieur détaillé", "Nettoyage intérieur complet", "Traitement cuirs", "Nettoyage moteur", "Cire de protection", "Parfum premium"],
    image: "https://images.unsplash.com/photo-1507136566006-cfc505b114fc?w=800&h=600&fit=crop"
  },
  {
    id: "4",
    name: "Nettoyage Intérieur",
    slug: "nettoyage-interieur",
    description: "Spécialement conçu pour redonner vie à l'intérieur de votre véhicule. Nos experts nettoient en profondeur les sièges, les tapis, le tableau de bord et tous les recoins. Parfait pour éliminer les odeurs, les taches et la poussière accumulée.",
    shortDescription: "Nettoyage approfondi de l'habitacle pour un intérieur comme neuf.",
    price: 200,
    duration: "1h",
    category: "detailing",
    features: ["Aspirateur professionnel", "Nettoyage sièges", "Traitement plastiques", "Nettoyage tapis", "Désinfection", "Parfum longue durée"],
    image: "https://images.unsplash.com/photo-1489824904134-891ab64532f1?w=800&h=600&fit=crop"
  },
  {
    id: "5",
    name: "Polissage & Lustrage",
    slug: "polissage-lustrage",
    description: "Redonnez à votre carrosserie son éclat d'origine grâce à notre service de polissage et lustrage professionnel. Nous éliminons les micro-rayures, les traces de calcaire et restaurons la brillance de la peinture. Résultat garanti : une carrosserie éclatante et protégée.",
    shortDescription: "Restauration de l'éclat de votre carrosserie avec un polissage professionnel.",
    price: 450,
    duration: "3h",
    category: "detailing",
    features: ["Décontamination carrosserie", "Polissage machine", "Lustrage haute brillance", "Protection cire", "Traitement anti-UV"],
    image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&h=600&fit=crop",
    popular: true
  },
  {
    id: "6",
    name: "Traitement Céramique",
    slug: "traitement-ceramique",
    description: "Le traitement céramique est la protection ultime pour votre véhicule. Cette nano-couche protectrice offre une résistance exceptionnelle contre les UV, l'eau, la pollution et les micro-rayures. Durée de protection jusqu'à 2 ans avec un entretien approprié.",
    shortDescription: "Protection longue durée avec revêtement céramique professionnel.",
    price: 2500,
    duration: "1 jour",
    category: "traitements",
    features: ["Préparation complète", "Application céramique", "Protection 2 ans", "Hydrophobie extrême", "Résistance UV", "Brillance permanente"],
    image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&h=600&fit=crop"
  },
  {
    id: "7",
    name: "Désinfection Ozone",
    slug: "desinfection-ozone",
    description: "Éliminez 99,9% des bactéries, virus et mauvaises odeurs grâce à notre traitement à l'ozone. Cette technologie professionnelle assainit l'air et toutes les surfaces de votre habitacle. Idéal après un achat de véhicule d'occasion ou en période sanitaire sensible.",
    shortDescription: "Assainissement complet de l'habitacle par traitement à l'ozone.",
    price: 180,
    duration: "45 min",
    category: "traitements",
    features: ["Génération d'ozone", "Élimination bactéries", "Neutralisation odeurs", "Assainissement air", "Certificat de traitement"],
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop"
  },
  {
    id: "8",
    name: "Rénovation Sièges",
    slug: "renovation-sieges",
    description: "Nos experts redonnent vie à vos sièges usés, tachés ou décolorés. Que vous ayez des sièges en tissu ou en cuir, nous utilisons des techniques et produits professionnels pour restaurer leur aspect d'origine. Un service qui transforme l'intérieur de votre véhicule.",
    shortDescription: "Restauration complète de vos sièges tissus ou cuir.",
    price: 600,
    duration: "4h",
    category: "premium",
    features: ["Nettoyage en profondeur", "Détachage professionnel", "Rénovation couleur", "Traitement protecteur", "Conditionnement cuir"],
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&h=600&fit=crop"
  },
  {
    id: "9",
    name: "Traitement Anti-Odeur",
    slug: "traitement-anti-odeur",
    description: "Dites adieu aux odeurs tenaces de tabac, animaux ou humidité. Notre traitement anti-odeur utilise des technologies avancées pour neutraliser définitivement les mauvaises odeurs et laisser un parfum frais et agréable dans votre véhicule.",
    shortDescription: "Élimination définitive des odeurs tenaces de votre véhicule.",
    price: 150,
    duration: "1h",
    category: "traitements",
    features: ["Diagnostic odeurs", "Traitement enzymatique", "Neutralisation sources", "Parfum longue durée", "Garantie résultat"],
    image: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800&h=600&fit=crop"
  }
]

export const centers: Center[] = [
  {
    id: "1",
    name: "AutoSpa Casablanca - Maarif",
    slug: "casablanca-maarif",
    city: "Casablanca",
    address: "123 Boulevard Zerktouni, Maarif, Casablanca",
    phone: "+212 522 123 456",
    email: "maarif@autospa.ma",
    openingHours: {
      weekdays: "08h00 - 20h00",
      saturday: "08h00 - 18h00",
      sunday: "09h00 - 14h00"
    },
    services: ["1", "2", "3", "4", "5", "6", "7", "8", "9"],
    image: "https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?w=800&h=600&fit=crop",
    coordinates: { lat: 33.5731, lng: -7.5898 }
  },
  {
    id: "2",
    name: "AutoSpa Rabat - Agdal",
    slug: "rabat-agdal",
    city: "Rabat",
    address: "45 Avenue Fal Ould Oumeir, Agdal, Rabat",
    phone: "+212 537 987 654",
    email: "agdal@autospa.ma",
    openingHours: {
      weekdays: "08h00 - 20h00",
      saturday: "08h00 - 18h00",
      sunday: "Fermé"
    },
    services: ["1", "2", "3", "4", "5", "7", "9"],
    image: "https://images.unsplash.com/photo-1597766659426-67e7e5c89d5b?w=800&h=600&fit=crop",
    coordinates: { lat: 34.0209, lng: -6.8416 }
  },
  {
    id: "3",
    name: "AutoSpa Marrakech - Guéliz",
    slug: "marrakech-gueliz",
    city: "Marrakech",
    address: "78 Avenue Mohammed V, Guéliz, Marrakech",
    phone: "+212 524 456 789",
    email: "gueliz@autospa.ma",
    openingHours: {
      weekdays: "08h00 - 19h00",
      saturday: "08h00 - 17h00",
      sunday: "Fermé"
    },
    services: ["1", "2", "3", "4", "5", "6", "7", "8", "9"],
    image: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=800&h=600&fit=crop",
    coordinates: { lat: 31.6295, lng: -7.9811 }
  },
  {
    id: "4",
    name: "AutoSpa Tanger - Centre Ville",
    slug: "tanger-centre",
    city: "Tanger",
    address: "156 Boulevard Pasteur, Centre Ville, Tanger",
    phone: "+212 539 321 654",
    email: "tanger@autospa.ma",
    openingHours: {
      weekdays: "08h30 - 19h30",
      saturday: "09h00 - 17h00",
      sunday: "Fermé"
    },
    services: ["1", "2", "3", "4", "5", "7"],
    image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&h=600&fit=crop",
    coordinates: { lat: 35.7595, lng: -5.8340 }
  }
]

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Karim Bennani",
    city: "Casablanca",
    rating: 5,
    comment: "Service exceptionnel ! Ma BMW est ressortie comme neuve après le traitement céramique. L'équipe est professionnelle et le résultat dépasse mes attentes. Je recommande vivement AutoSpa.",
    service: "Traitement Céramique",
    avatar: "KB"
  },
  {
    id: "2",
    name: "Fatima Zahra El Amrani",
    city: "Rabat",
    rating: 5,
    comment: "Je suis cliente fidèle depuis 2 ans. Le lavage premium est parfait et le personnel est toujours souriant et attentionné. Le meilleur rapport qualité-prix de Rabat !",
    service: "Lavage Premium",
    avatar: "FZ"
  },
  {
    id: "3",
    name: "Omar Tazi",
    city: "Marrakech",
    rating: 5,
    comment: "Après avoir essayé plusieurs car wash, j'ai enfin trouvé le bon. Le polissage a complètement transformé ma voiture. Les micro-rayures ont disparu et la brillance est incroyable.",
    service: "Polissage & Lustrage",
    avatar: "OT"
  },
  {
    id: "4",
    name: "Sarah Idrissi",
    city: "Casablanca",
    rating: 5,
    comment: "J'avais des odeurs de tabac impossibles à éliminer dans ma voiture d'occasion. Le traitement ozone a fait des miracles ! Plus aucune odeur, c'est magique.",
    service: "Désinfection Ozone",
    avatar: "SI"
  },
  {
    id: "5",
    name: "Youssef Alami",
    city: "Tanger",
    rating: 5,
    comment: "Réservation en ligne simple et rapide. Service ponctuel et résultat impeccable. L'équipe de Tanger est au top. Je ne vais plus ailleurs !",
    service: "Lavage Complet",
    avatar: "YA"
  },
  {
    id: "6",
    name: "Amina Berrada",
    city: "Rabat",
    rating: 5,
    comment: "Mes sièges en cuir étaient vraiment abîmés. Après la rénovation chez AutoSpa, ils sont comme neufs ! Un travail de professionnels, je suis ravie du résultat.",
    service: "Rénovation Sièges",
    avatar: "AB"
  }
]

export const faqs: FAQ[] = [
  {
    id: "1",
    question: "Comment puis-je réserver un rendez-vous ?",
    answer: "Vous pouvez réserver facilement en ligne via notre site web en quelques clics. Choisissez votre centre, votre service, la date et l'heure qui vous conviennent. Vous recevrez une confirmation par email et SMS."
  },
  {
    id: "2",
    question: "Combien de temps dure un lavage ?",
    answer: "La durée dépend du service choisi. Un lavage express prend environ 20 minutes, un lavage premium 45 minutes, et un lavage complet environ 1h30. Les services de detailing peuvent prendre plusieurs heures."
  },
  {
    id: "3",
    question: "Quels modes de paiement acceptez-vous ?",
    answer: "Nous acceptons les paiements en espèces, par carte bancaire (CMI) et par virement. Le paiement s'effectue sur place après la prestation."
  },
  {
    id: "4",
    question: "Proposez-vous des forfaits ou abonnements ?",
    answer: "Oui, nous proposons des forfaits mensuels et annuels très avantageux. Contactez votre centre AutoSpa pour découvrir nos offres d'abonnement personnalisées."
  },
  {
    id: "5",
    question: "Puis-je annuler ou modifier ma réservation ?",
    answer: "Oui, vous pouvez annuler ou modifier votre réservation jusqu'à 2 heures avant l'heure prévue. Contactez-nous par téléphone ou email pour toute modification."
  },
  {
    id: "6",
    question: "Utilisez-vous des produits écologiques ?",
    answer: "Oui, nous sommes engagés pour l'environnement. Nous utilisons des produits biodégradables et notre système de recyclage de l'eau permet d'économiser jusqu'à 80% d'eau par lavage."
  },
  {
    id: "7",
    question: "Le traitement céramique est-il vraiment efficace ?",
    answer: "Absolument ! Notre traitement céramique professionnel offre une protection de 2 ans contre les UV, la pluie, la pollution et les micro-rayures. Il facilite également le nettoyage quotidien de votre véhicule."
  },
  {
    id: "8",
    question: "Dois-je rester sur place pendant le lavage ?",
    answer: "Non, vous pouvez nous confier votre véhicule et vaquer à vos occupations. Nous vous contacterons dès que votre voiture sera prête. Nos centres disposent également d'un espace d'attente confortable."
  }
]

export const bookingSlots: BookingSlot[] = [
  { time: "08:00", available: true },
  { time: "08:30", available: true },
  { time: "09:00", available: false },
  { time: "09:30", available: true },
  { time: "10:00", available: true },
  { time: "10:30", available: true },
  { time: "11:00", available: false },
  { time: "11:30", available: true },
  { time: "12:00", available: true },
  { time: "14:00", available: true },
  { time: "14:30", available: false },
  { time: "15:00", available: true },
  { time: "15:30", available: true },
  { time: "16:00", available: true },
  { time: "16:30", available: true },
  { time: "17:00", available: false },
  { time: "17:30", available: true },
  { time: "18:00", available: true },
  { time: "18:30", available: true },
  { time: "19:00", available: true }
]

export const stats = {
  vehiclesServed: 50000,
  yearsExperience: 8,
  satisfactionRate: 98,
  centers: 4
}

export const categoryLabels: Record<Service["category"], string> = {
  lavage: "Lavage",
  detailing: "Detailing",
  traitements: "Traitements",
  premium: "Premium Care"
}
