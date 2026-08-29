/** Original catalog copy for first-run seed. Traditional associations are cultural, not medical claims. */

export const DEFAULT_SETTINGS: Record<string, string> = {
  site_name: "NEPBEADS",
  tagline: "Ancient Himalayan Beads. Chosen for Your Journey.",
  announcement_text: "Hand-selected Nepali Rudraksha · Inquire on WhatsApp · Worldwide shipping",
  announcement_enabled: "true",
  whatsapp_number: "9779800000000",
  contact_email: "hello@nepbeads.com",
  contact_phone: "+977 9800000000",
  address: "Kathmandu, Nepal",
  instagram: "https://instagram.com/nepbeads",
  facebook: "https://facebook.com/nepbeads",
  youtube: "",
  currency: "USD",
  hero_video_url: "https://videos.pexels.com/video-files/3571264/3571264-hd_1920_1080_30fps.mp4",
  hero_video_enabled: "true",
  hero_video_poster: "/images/himalaya.jpg",
  hero_mobile_image: "/images/himalaya.jpg",
  footer_video_url: "https://videos.pexels.com/video-files/1093662/1093662-hd_1920_1080_30fps.mp4",
  footer_video_enabled: "true",
  footer_video_poster: "/images/forest.jpg",
  footer_mobile_image: "/images/forest.jpg",
};

export const CATEGORIES = [
  { name: "Rudraksha Beads", slug: "rudraksha", description: "Individual Nepali Rudraksha selected for form, density and natural mukhi lines.", image_url: "/images/texture.jpg", display_order: 1 },
  { name: "Malas", slug: "malas", description: "108-bead and compact malas knotted with care for daily japa and quiet wearing.", image_url: "/images/mala.jpg", display_order: 2 },
  { name: "Bracelets", slug: "bracelets", description: "Wrist malas and bracelets in Nepali Rudraksha, sized for everyday wear.", image_url: "/images/beads.jpg", display_order: 3 },
  { name: "Premium Rudraksha", slug: "premium-rudraksha", description: "Larger, well-defined beads reserved for collectors who value presence and proportion.", image_url: "/images/temple.jpg", display_order: 4 },
  { name: "Rare Rudraksha", slug: "rare-rudraksha", description: "Uncommon mukhi counts and naturally joined forms, offered in limited quantity.", image_url: "/images/mountains.jpg", display_order: 5 },
  { name: "Sacred Beads", slug: "sacred-beads", description: "Gauri Shankar, Ganesh, Garbha Gauri, Trijuti and other naturally formed relics.", image_url: "/images/prayer-flags.jpg", display_order: 6 },
];

type MukhiSeed = {
  slug: string;
  name: string;
  mukhi_number: number | null;
  tagline: string;
  description: string;
  traditional_associations: string;
  physical_characteristics: string;
  authenticity_info: string;
  deity: string;
  planet: string;
  hero_image_url: string;
  display_order: number;
};

export const MUKHI: MukhiSeed[] = [
  {
    slug: "1-mukhi", name: "1 Mukhi Rudraksha", mukhi_number: 1, tagline: "A single natural cleft. Rare, and treated with quiet care.",
    description: "One Mukhi Rudraksha is among the least common natural forms. In Himalayan tradition it is associated with Shiva and with undivided attention. We present it as a collector’s bead: origin, weight and surface are described plainly, without promises of outcome.",
    traditional_associations: "In Shaiva tradition, Ek Mukhi is linked with Lord Shiva and the sun. Practitioners have long regarded it as a companion for meditation and simplicity. These are cultural associations, not scientific claims.",
    physical_characteristics: "A genuine Nepali one-mukhi typically shows a single deep, natural cleft running from the head to the tail of the seed. Surface texture is dense and woody. Shape may be round, oval or slightly flattened. We do not offer artificially carved one-mukhi beads.",
    authenticity_info: "Inspect the cleft under raking light: it should be a natural groove, not a cut. X-ray or strong backlight can reveal whether the internal chambers match a single face. Each listed bead includes origin (Nepal) and measured size.",
    deity: "Shiva", planet: "Sun", hero_image_url: "/images/himalaya.jpg", display_order: 1,
  },
  {
    slug: "2-mukhi", name: "2 Mukhi Rudraksha", mukhi_number: 2, tagline: "Two faces. A traditional emblem of union.",
    description: "Do Mukhi carries two natural lines. In classical texts it is connected with Ardhanarishvara — the joined form of Shiva and Shakti. We offer it as a balanced, wearable seed for those drawn to that symbolism.",
    traditional_associations: "Traditionally associated with the moon and with harmony between complementary qualities. Worn in some households as a token of partnership. Belief, not a guarantee.",
    physical_characteristics: "Two well-separated mukhi lines, even body, natural mouth and tail. Nepali two-mukhi beads are typically smaller than five-mukhi of similar grade.",
    authenticity_info: "Confirm two complete, unforced clefts. Avoid beads with a sawn extra line. We photograph each face.",
    deity: "Ardhanarishvara", planet: "Moon", hero_image_url: "/images/valley.jpg", display_order: 2,
  },
  {
    slug: "3-mukhi", name: "3 Mukhi Rudraksha", mukhi_number: 3, tagline: "Three clefts. Fire in the old stories.",
    description: "Teen Mukhi is linked in Puranic lore with Agni. Collectors often choose it for its compact, triangular geometry and warm brown tone.",
    traditional_associations: "Associated with Agni and Mars in traditional jyotish lists. Some wearers keep it as a reminder of courage and clarity. Not a medical device.",
    physical_characteristics: "Three natural faces, often slightly elongated. Look for consistent depth of each mukhi and an intact natural hole or a carefully drilled channel.",
    authenticity_info: "Three complete lines meeting at the poles. No filled cracks presented as mukhi.",
    deity: "Agni", planet: "Mars", hero_image_url: "/images/temple.jpg", display_order: 3,
  },
  {
    slug: "4-mukhi", name: "4 Mukhi Rudraksha", mukhi_number: 4, tagline: "Four faces. Knowledge in the classical lists.",
    description: "Char Mukhi is traditionally tied to Brahma and to study. The bead itself is a four-sided seed with a calm, regular silhouette.",
    traditional_associations: "Linked with Brahma and Mercury. Students and teachers in some communities wear it as a study companion. Cultural practice only.",
    physical_characteristics: "Four even mukhi, medium size in Nepali harvests, dense feel in the hand.",
    authenticity_info: "Count four uninterrupted grooves. Surface should not show glue or paint in the lines.",
    deity: "Brahma", planet: "Mercury", hero_image_url: "/images/kathmandu.jpg", display_order: 4,
  },
  {
    slug: "5-mukhi", name: "5 Mukhi Rudraksha", mukhi_number: 5, tagline: "The everyday Himalayan bead.",
    description: "Panch Mukhi is the most widely worn Nepali Rudraksha. Five natural faces, a round or slightly oval body, and a weight that sits quietly on a mala or at the throat. It is the foundation of most of our malas and bracelets.",
    traditional_associations: "Classically associated with Kalagni Rudra and Jupiter, and with the five elements in popular telling. Many households use five-mukhi for daily japa. We do not claim planetary or health effects.",
    physical_characteristics: "Five distinct clefts, well-defined mouth, natural brown to deep umber colour. Nepali beads are typically larger and more deeply grooved than Indonesian counterparts of the same mukhi.",
    authenticity_info: "Five complete natural lines. We source from Nepal and describe size, weight and origin on every product. No dyed or plastic beads.",
    deity: "Kalagni Rudra", planet: "Jupiter", hero_image_url: "/images/texture.jpg", display_order: 5,
  },
  {
    slug: "6-mukhi", name: "6 Mukhi Rudraksha", mukhi_number: 6, tagline: "Six faces. Will and craft in the old lists.",
    description: "Chhah Mukhi is connected in tradition with Kartikeya. The extra face gives the seed a slightly more faceted outline than five-mukhi.",
    traditional_associations: "Kartikeya and Venus appear in classical correspondences. Some artisans keep it as a focus bead. Symbolic, not proven.",
    physical_characteristics: "Six natural mukhi, often a touch elongated. Check that the sixth line is a true groove, not a surface crack.",
    authenticity_info: "Six full clefts from pole to pole. Photographed from multiple angles.",
    deity: "Kartikeya", planet: "Venus", hero_image_url: "/images/forest.jpg", display_order: 6,
  },
  {
    slug: "7-mukhi", name: "7 Mukhi Rudraksha", mukhi_number: 7, tagline: "Seven faces. A household favourite in Nepal.",
    description: "Saat Mukhi is frequently chosen for its full, rounded body and the traditional association with Mahalakshmi. We list it with measured size and a clear photograph of each face.",
    traditional_associations: "Mahalakshmi and Saturn in many popular lists. Worn as a prosperity token in some families. Not a financial instrument and not a guarantee.",
    physical_characteristics: "Seven grooves, typically a generous Nepali diameter, deep colour.",
    authenticity_info: "Count seven natural lines. We reject beads with carved extra mukhi.",
    deity: "Mahalakshmi", planet: "Saturn", hero_image_url: "/images/prayer-flags.jpg", display_order: 7,
  },
  {
    slug: "8-mukhi", name: "8 Mukhi Rudraksha", mukhi_number: 8, tagline: "Eight faces. Ganesha in the traditional mapping.",
    description: "Aath Mukhi is mapped to Ganesha in many Shaiva lists. The bead is less common than five or seven mukhi and is offered as a single collector piece or in small lots.",
    traditional_associations: "Ganesha and Rahu. Kept by some as a threshold bead — beginnings, work, travel. Folklore, not science.",
    physical_characteristics: "Eight clefts, often a slightly irregular oval. Natural hole preferred.",
    authenticity_info: "Verify eight complete faces. Higher mukhi counts are frequently faked; we inspect under magnification.",
    deity: "Ganesha", planet: "Rahu", hero_image_url: "/images/temple.jpg", display_order: 8,
  },
  {
    slug: "9-mukhi", name: "9 Mukhi Rudraksha", mukhi_number: 9, tagline: "Nine faces. Durga in the classical lists.",
    description: "Nau Mukhi is associated with Durga. Nepali examples are scarce and usually reserved for the rare shelf.",
    traditional_associations: "Durga (Shakti) and Ketu. Worn in some lineages during Navaratri. Devotional context only.",
    physical_characteristics: "Nine natural lines, compact to medium size, dense seed wall.",
    authenticity_info: "Nine uninterrupted mukhi. We do not sell assembled or glued beads.",
    deity: "Durga", planet: "Ketu", hero_image_url: "/images/mountains.jpg", display_order: 9,
  },
  {
    slug: "10-mukhi", name: "10 Mukhi Rudraksha", mukhi_number: 10, tagline: "Ten faces. Vishnu in the old correspondences.",
    description: "Das Mukhi is linked with Vishnu. A ten-faced Nepali seed is uncommon; each piece is listed individually.",
    traditional_associations: "Vishnu, and in some lists a general protective emblem. Tradition, not a warranty.",
    physical_characteristics: "Ten grooves around a full body. Look for even spacing and natural poles.",
    authenticity_info: "Ten genuine clefts. Higher counts require careful counting from both poles.",
    deity: "Vishnu", planet: "None specified", hero_image_url: "/images/himalaya.jpg", display_order: 10,
  },
  {
    slug: "11-mukhi", name: "11 Mukhi Rudraksha", mukhi_number: 11, tagline: "Eleven faces. Hanuman in many tellings.",
    description: "Gyarah Mukhi is connected with Hanuman. Collectors look for a bold, well-separated set of lines.",
    traditional_associations: "Hanuman, courage and devotion in popular practice. Not a performance enhancer.",
    physical_characteristics: "Eleven mukhi, often a large Nepali bead with a strong woody scent when new.",
    authenticity_info: "Count from both ends. We photograph a rolled view of the equator.",
    deity: "Hanuman", planet: "None specified", hero_image_url: "/images/valley.jpg", display_order: 11,
  },
  {
    slug: "12-mukhi", name: "12 Mukhi Rudraksha", mukhi_number: 12, tagline: "Twelve faces. Surya in the classical map.",
    description: "Barah Mukhi is associated with the sun. A twelve-faced seed is a specialist piece.",
    traditional_associations: "Surya. Some wearers keep it as a daylight, leadership or vitality token. Symbolic only.",
    physical_characteristics: "Twelve lines, typically a substantial diameter in Nepali harvests.",
    authenticity_info: "Twelve complete faces. Beware of Indonesian beads recut to add lines.",
    deity: "Surya", planet: "Sun", hero_image_url: "/images/mountains.jpg", display_order: 12,
  },
  {
    slug: "13-mukhi", name: "13 Mukhi Rudraksha", mukhi_number: 13, tagline: "Thirteen faces. Indra in the lists.",
    description: "Terah Mukhi is scarce. Traditional lists place it with Indra. We offer only beads whose lines we have counted twice.",
    traditional_associations: "Indra and, in some texts, Venus. Charm and presence in folklore. Not a social guarantee.",
    physical_characteristics: "Thirteen natural clefts, full body, careful drilling if a hole is added.",
    authenticity_info: "Documented face count. Individual listing with scale photo.",
    deity: "Indra", planet: "Venus", hero_image_url: "/images/forest.jpg", display_order: 13,
  },
  {
    slug: "14-mukhi", name: "14 Mukhi Rudraksha", mukhi_number: 14, tagline: "Fourteen faces. A collector’s threshold.",
    description: "Chaudah Mukhi is highly sought. Tradition links it with Hanuman and with Saturn. Availability is limited.",
    traditional_associations: "Hanuman / Shiva in various sources; Saturn in jyotish lists. Presented as heritage, not as a planetary remedy we certify.",
    physical_characteristics: "Fourteen deep Nepali grooves, often a large, heavy seed.",
    authenticity_info: "Magnified inspection of every line. We decline beads with tool marks in the clefts.",
    deity: "Hanuman", planet: "Saturn", hero_image_url: "/images/texture.jpg", display_order: 14,
  },
  {
    slug: "15-mukhi", name: "15 Mukhi Rudraksha", mukhi_number: 15, tagline: "Fifteen faces. Pashupati in some lineages.",
    description: "Pandrah Mukhi is rare. Some traditions name Pashupati. Each bead is a single listing.",
    traditional_associations: "Pashupati / Shiva. Heart and compassion appear in later popular writing. We do not medicalise this.",
    physical_characteristics: "Fifteen lines on a dense seed. Size varies; we publish millimetres.",
    authenticity_info: "Independent face count. Origin Nepal.",
    deity: "Pashupati", planet: "None specified", hero_image_url: "/images/temple.jpg", display_order: 15,
  },
  {
    slug: "16-mukhi", name: "16 Mukhi Rudraksha", mukhi_number: 16, tagline: "Sixteen faces. Mahamrityunjaya in later lists.",
    description: "Solah Mukhi is uncommon. Later manuals associate it with the Mahamrityunjaya aspect of Shiva.",
    traditional_associations: "Mahamrityunjaya Shiva. Protective folklore exists; we do not promise safety or health.",
    physical_characteristics: "Sixteen mukhi, large body, natural brown.",
    authenticity_info: "Counted and photographed. No assembled seeds.",
    deity: "Mahamrityunjaya Shiva", planet: "None specified", hero_image_url: "/images/himalaya.jpg", display_order: 16,
  },
  {
    slug: "17-mukhi", name: "17 Mukhi Rudraksha", mukhi_number: 17, tagline: "Seventeen faces. Vishvakarma in some lists.",
    description: "Satrah Mukhi is a specialist collector bead. Some sources name Vishvakarma, the divine artisan.",
    traditional_associations: "Vishvakarma. Creativity and making in popular association. Symbolic.",
    physical_characteristics: "Seventeen natural faces. Expect irregular spacing; nature is not a grid.",
    authenticity_info: "High-mukhi fraud is common. We inspect internally where possible and describe any repair.",
    deity: "Vishvakarma", planet: "None specified", hero_image_url: "/images/kathmandu.jpg", display_order: 17,
  },
  {
    slug: "18-mukhi", name: "18 Mukhi Rudraksha", mukhi_number: 18, tagline: "Eighteen faces. Bhumi in later manuals.",
    description: "Atharah Mukhi is rare. Later lists connect it with Bhumi, the earth.",
    traditional_associations: "Bhumi Devi. Grounding and land in folklore. Not a property charm we endorse as fact.",
    physical_characteristics: "Eighteen clefts, typically a heavy Nepali seed.",
    authenticity_info: "Individual certificate of count on request via WhatsApp. Photographs from poles and equator.",
    deity: "Bhumi", planet: "None specified", hero_image_url: "/images/valley.jpg", display_order: 18,
  },
  {
    slug: "19-mukhi", name: "19 Mukhi Rudraksha", mukhi_number: 19, tagline: "Nineteen faces. Narayana in some accounts.",
    description: "Unnis Mukhi is seldom seen. Some accounts name Narayana.",
    traditional_associations: "Narayana / Vishnu. Abundance folklore exists. We sell the bead, not a result.",
    physical_characteristics: "Nineteen lines. Very limited harvest.",
    authenticity_info: "Counted twice. Listed only when we are satisfied the faces are natural.",
    deity: "Narayana", planet: "None specified", hero_image_url: "/images/prayer-flags.jpg", display_order: 19,
  },
  {
    slug: "20-mukhi", name: "20 Mukhi Rudraksha", mukhi_number: 20, tagline: "Twenty faces. Brahma in collector lore.",
    description: "Bees Mukhi is an advanced collector piece. Tradition sometimes places Brahma here.",
    traditional_associations: "Brahma. Knowledge and making in later writing. Cultural only.",
    physical_characteristics: "Twenty mukhi. Expect a large, complex surface.",
    authenticity_info: "We decline any bead with tool-cut grooves. WhatsApp for current stock photographs.",
    deity: "Brahma", planet: "None specified", hero_image_url: "/images/mountains.jpg", display_order: 20,
  },
  {
    slug: "21-mukhi", name: "21 Mukhi Rudraksha", mukhi_number: 21, tagline: "Twenty-one faces. Kubera in collector lore.",
    description: "Ikkis Mukhi is among the rarest counts we handle. Popular lists name Kubera. Stock, when it exists, is a single bead.",
    traditional_associations: "Kubera. Prosperity folklore is widespread. We do not guarantee wealth, luck or returns.",
    physical_characteristics: "Twenty-one natural faces on a substantial seed. Documented with scale.",
    authenticity_info: "Highest scrutiny. If we cannot stand behind the count, we do not list it.",
    deity: "Kubera", planet: "None specified", hero_image_url: "/images/himalaya.jpg", display_order: 21,
  },
  {
    slug: "gauri-shankar", name: "Gauri Shankar Rudraksha", mukhi_number: null, tagline: "Two beads, naturally joined.",
    description: "Gauri Shankar is a naturally fused pair — two Rudraksha seeds grown as one. Tradition reads it as Shiva and Parvati. Each piece is unique in the angle and size of the join.",
    traditional_associations: "Shiva–Parvati, household harmony in popular practice. A symbol, not a relationship therapy.",
    physical_characteristics: "Two distinct bodies sharing a natural bridge. Mukhi counts on each half are noted on the product.",
    authenticity_info: "The join must be grown, not glued. We photograph the bridge closely.",
    deity: "Shiva and Parvati", planet: "Moon", hero_image_url: "/images/prayer-flags.jpg", display_order: 22,
  },
  {
    slug: "ganesh-rudraksha", name: "Ganesh Rudraksha", mukhi_number: null, tagline: "A natural trunk-like protrusion.",
    description: "Ganesh Rudraksha is identified by a natural raised formation resembling a trunk. It is a selection based on form, not a separate species.",
    traditional_associations: "Ganesha. Beginnings and obstacle-lore in bhakti practice. Devotional, not diagnostic.",
    physical_characteristics: "A clear, natural projection on an otherwise regular Rudraksha. Mukhi count varies and is listed per bead.",
    authenticity_info: "The ‘trunk’ must be growth, not a carved add-on. We reject tooled pieces.",
    deity: "Ganesha", planet: "None specified", hero_image_url: "/images/temple.jpg", display_order: 23,
  },
  {
    slug: "garbha-gauri", name: "Garbha Gauri Rudraksha", mukhi_number: null, tagline: "A smaller bead held on a larger one.",
    description: "Garbha Gauri shows a smaller seed naturally attached to a larger one. In tradition it is linked with Gauri and the child.",
    traditional_associations: "Parvati and the child. Family and care in folklore. We make no fertility or medical claims.",
    physical_characteristics: "Clear size difference between the two joined bodies, natural fusion.",
    authenticity_info: "Grown join, not adhesive. Close-up of the attachment is provided.",
    deity: "Gauri", planet: "Moon", hero_image_url: "/images/valley.jpg", display_order: 24,
  },
  {
    slug: "trijuti", name: "Trijuti Rudraksha", mukhi_number: null, tagline: "Three seeds, one natural body.",
    description: "Trijuti (or Trijuti) is three Rudraksha seeds naturally united. It is among the scarcest Himalayan forms we list.",
    traditional_associations: "Brahma, Vishnu and Shiva in some readings. A trinity emblem. Symbolic.",
    physical_characteristics: "Three fused bodies. Orientation and mukhi on each lobe are described per piece.",
    authenticity_info: "Natural triple fusion. Glued assemblies are refused.",
    deity: "Trimurti", planet: "None specified", hero_image_url: "/images/mountains.jpg", display_order: 25,
  },
  {
    slug: "rudraksha-mala", name: "Rudraksha Mala", mukhi_number: null, tagline: "Knotted strands for japa and wearing.",
    description: "Malas of Nepali Rudraksha, typically 108 beads plus a meru, knotted between beads. We use five-mukhi unless a listing says otherwise.",
    traditional_associations: "Japa, remembrance, and daily wearing in Himalayan Shaiva practice.",
    physical_characteristics: "Matched size, consistent mukhi, cotton or silk thread, knotting that allows the beads to turn.",
    authenticity_info: "Nepali beads, not mixed plastic. Thread and knot style are described on each mala.",
    deity: "Shiva", planet: "Jupiter", hero_image_url: "/images/mala.jpg", display_order: 26,
  },
];

export const FAQS = [
  { question: "What is Rudraksha?", answer: "Rudraksha is the seed of several species of Elaeocarpus, most famously Elaeocarpus ganitrus. In Himalayan Shaiva culture the seed has been worn and counted for centuries. Nepbeads works with beads sourced from Nepal.", category: "general", display_order: 1 },
  { question: "How do you confirm a bead is Nepali?", answer: "Nepali Rudraksha are typically larger, with deeper natural mukhi lines and a denser feel than many Indonesian beads of the same face count. We buy through known collectors in Nepal and describe origin on every product. If a piece is not Nepali, we say so.", category: "authenticity", display_order: 2 },
  { question: "Do you certify spiritual or medical results?", answer: "No. Traditional associations (deities, planets, qualities) are part of living culture. They are not laboratory results, and we do not sell health, wealth or relationship outcomes.", category: "general", display_order: 3 },
  { question: "How should I inquire about a bead?", answer: "There is no cart. Open WhatsApp from any product page. The message includes the product name and link so we can answer with current photographs, size and availability.", category: "orders", display_order: 4 },
  { question: "Can I see more photographs?", answer: "Yes. WhatsApp us the product link. We send additional angles, scale shots and, for rare beads, a short video.", category: "orders", display_order: 5 },
  { question: "How do you pack and ship?", answer: "Beads are wrapped to protect the surface, then boxed. We ship from Kathmandu. Transit times depend on destination and courier. See the Shipping page for the current outline.", category: "shipping", display_order: 6 },
  { question: "What if the bead is not as described?", answer: "Contact us with photographs within the window on our Returns page. We will review the listing against what you received. We do not take beads back that have been worn, oiled or altered, except where we made an error.", category: "shipping", display_order: 7 },
  { question: "How do I care for Rudraksha?", answer: "Keep the bead dry after wearing, avoid prolonged soaking in soap or perfume, and oil very lightly with a natural oil if the surface looks thirsty. Do not boil, bleach or varnish.", category: "care", display_order: 8 },
  { question: "What does mukhi mean?", answer: "Mukhi are the natural clefts or faces running from one pole of the seed to the other. The count is a botanical feature that tradition later mapped to stories and planets.", category: "guide", display_order: 9 },
  { question: "Do you offer 1 Mukhi regularly?", answer: "Genuine Nepali one-mukhi is scarce. When we have one, it appears under Rare Rudraksha and 1 Mukhi. We do not keep a standing stock of carved or sawn one-mukhi beads.", category: "products", display_order: 10 },
];

export const HOMEPAGE_SECTIONS = [
  { key: "hero", title: "AUTHENTIC NEPALI RUDRAKSHA", subtitle: "Ancient Himalayan Beads.\nChosen for Your Journey.", body: "Authentic Rudraksha beads carefully selected from Nepal and presented with transparency, craftsmanship and care.", media_url: "/images/himalaya.jpg", cta_label: "EXPLORE RUDRAKSHA", cta_href: "/rudraksha", display_order: 1 },
  { key: "trust", title: "The Triad", subtitle: "Origin, selection, presence.", body: "Sourced in Nepal, chosen for natural mukhi and density, offered without theatre.", media_url: "", cta_label: "", cta_href: "", display_order: 2 },
  { key: "story", title: "The Sacred Forest", subtitle: "Rooted in Himalayan soil.", body: "Every seed holds a tactile memory of elevation and weather. We work with collectors who gather fallen fruit and dry it with patience — never a factory gloss.", media_url: "/images/forest.jpg", cta_label: "Our story", cta_href: "/our-story", display_order: 3 },
  { key: "why", title: "Why Nepbeads", subtitle: "A quiet house for serious beads.", body: "We would rather list fewer pieces than blur origin, mukhi count or condition. WhatsApp is the conversation. There is no checkout maze.", media_url: "/images/temple.jpg", cta_label: "Authenticity", cta_href: "/authenticity", display_order: 4 },
  { key: "cta", title: "Speak with us", subtitle: "A short message is enough.", body: "Tell us the bead, the size you prefer, or the mala you have in mind. We reply with what we actually have.", media_url: "/images/prayer-flags.jpg", cta_label: "CHAT ON WHATSAPP", cta_href: "/contact", display_order: 5 },
];

export type ProductSeed = {
  name: string;
  slug: string;
  sku: string;
  category_slug: string;
  mukhi_slug: string;
  description: string;
  price: number;
  old_price: number | null;
  stock: number;
  featured: boolean;
  size_label: string;
  weight_label: string;
  origin: string;
  authenticity_info: string;
  image: string;
  display_order: number;
};

export const PRODUCTS: ProductSeed[] = [
  { name: "Panch Mukhi Collector Bead", slug: "panch-mukhi-collector-bead", sku: "NB-5M-001", category_slug: "rudraksha", mukhi_slug: "5-mukhi", description: "A well-defined Nepali five-mukhi bead with deep natural clefts and a round silhouette. Suitable as a pendant or as the meru of a small mala. Size and weight are listed; traditional associations with Kalagni Rudra are cultural, not medical.", price: 48, old_price: null, stock: 14, featured: true, size_label: "18–20 mm", weight_label: "2.4–2.8 g", origin: "Nepal", authenticity_info: "Five natural faces, Nepali origin, undyed.", image: "/images/texture.jpg", display_order: 1 },
  { name: "Panch Mukhi Japa Mala — 108", slug: "panch-mukhi-japa-mala-108", sku: "NB-MALA-108", category_slug: "malas", mukhi_slug: "rudraksha-mala", description: "One hundred and eight matched five-mukhi Nepali beads, knotted on cotton with a meru. Intended for japa and daily wearing. Beads are selected for even size rather than for spectacle.", price: 165, old_price: 190, stock: 8, featured: true, size_label: "7–8 mm beads", weight_label: "Full mala", origin: "Nepal", authenticity_info: "Nepali five-mukhi throughout. No plastic spacers.", image: "/images/mala.jpg", display_order: 2 },
  { name: "Panch Mukhi Wrist Mala", slug: "panch-mukhi-wrist-mala", sku: "NB-BR-5M", category_slug: "bracelets", mukhi_slug: "5-mukhi", description: "A compact wrist mala of Nepali five-mukhi beads on elastic or knotted cord (specify on WhatsApp). Quiet enough for daily wear.", price: 42, old_price: null, stock: 20, featured: true, size_label: "Fits 16–18 cm wrist", weight_label: "Light", origin: "Nepal", authenticity_info: "Nepali five-mukhi, undyed.", image: "/images/beads.jpg", display_order: 3 },
  { name: "Gauri Shankar — Natural Join", slug: "gauri-shankar-natural-join", sku: "NB-GS-001", category_slug: "sacred-beads", mukhi_slug: "gauri-shankar", description: "A naturally fused pair of Rudraksha seeds. The bridge is grown, not glued. Mukhi on each half is confirmed before listing. A household emblem in Shaiva tradition — offered as a form, not as a promise.", price: 320, old_price: null, stock: 3, featured: true, size_label: "28–34 mm overall", weight_label: "4.5–6 g", origin: "Nepal", authenticity_info: "Natural fusion photographed at the join.", image: "/images/prayer-flags.jpg", display_order: 4 },
  { name: "Ganesh Rudraksha — Trunk Form", slug: "ganesh-rudraksha-trunk-form", sku: "NB-GN-001", category_slug: "sacred-beads", mukhi_slug: "ganesh-rudraksha", description: "Selected for a natural trunk-like projection. Face count is listed per bead on inquiry. Devotional association with Ganesha is traditional.", price: 210, old_price: null, stock: 4, featured: true, size_label: "20–24 mm", weight_label: "3–4 g", origin: "Nepal", authenticity_info: "Natural protrusion, not carved.", image: "/images/temple.jpg", display_order: 5 },
  { name: "Trijuti — Triple Fusion", slug: "trijuti-triple-fusion", sku: "NB-TR-001", category_slug: "rare-rudraksha", mukhi_slug: "trijuti", description: "Three seeds naturally united. Extremely limited. Photographs of all three lobes are sent on WhatsApp before you decide.", price: 980, old_price: null, stock: 1, featured: true, size_label: "Unique", weight_label: "Listed per piece", origin: "Nepal", authenticity_info: "Grown triple join. No adhesive.", image: "/images/mountains.jpg", display_order: 6 },
  { name: "Ek Mukhi — Nepali Collector", slug: "ek-mukhi-nepali-collector", sku: "NB-1M-001", category_slug: "rare-rudraksha", mukhi_slug: "1-mukhi", description: "A scarce Nepali one-mukhi with a single natural cleft. Listed only when we are satisfied the face is unforced. High-resolution images on request.", price: 2400, old_price: null, stock: 1, featured: true, size_label: "Listed per bead", weight_label: "Listed per bead", origin: "Nepal", authenticity_info: "Single natural mukhi. Not sawn.", image: "/images/himalaya.jpg", display_order: 7 },
  { name: "Do Mukhi Pair Bead", slug: "do-mukhi-pair-bead", sku: "NB-2M-001", category_slug: "rudraksha", mukhi_slug: "2-mukhi", description: "Two natural faces. A modest, wearable Nepali seed associated in tradition with union.", price: 95, old_price: null, stock: 6, featured: false, size_label: "14–16 mm", weight_label: "1.6–2.0 g", origin: "Nepal", authenticity_info: "Two complete natural lines.", image: "/images/valley.jpg", display_order: 8 },
  { name: "Teen Mukhi Fire Bead", slug: "teen-mukhi-fire-bead", sku: "NB-3M-001", category_slug: "rudraksha", mukhi_slug: "3-mukhi", description: "Three-faced Nepali Rudraksha with a compact triangular geometry.", price: 58, old_price: null, stock: 9, featured: false, size_label: "15–17 mm", weight_label: "1.8–2.2 g", origin: "Nepal", authenticity_info: "Three natural faces.", image: "/images/texture.jpg", display_order: 9 },
  { name: "Char Mukhi Study Bead", slug: "char-mukhi-study-bead", sku: "NB-4M-001", category_slug: "rudraksha", mukhi_slug: "4-mukhi", description: "Four-faced bead, even body, suitable as a pendant.", price: 64, old_price: null, stock: 7, featured: false, size_label: "16–18 mm", weight_label: "2.0–2.4 g", origin: "Nepal", authenticity_info: "Four natural faces.", image: "/images/kathmandu.jpg", display_order: 10 },
  { name: "Chhah Mukhi Facet Bead", slug: "chhah-mukhi-facet-bead", sku: "NB-6M-001", category_slug: "rudraksha", mukhi_slug: "6-mukhi", description: "Six natural faces, slightly elongated Nepali seed.", price: 72, old_price: null, stock: 5, featured: false, size_label: "17–19 mm", weight_label: "2.2–2.6 g", origin: "Nepal", authenticity_info: "Six complete clefts.", image: "/images/forest.jpg", display_order: 11 },
  { name: "Saat Mukhi Household Bead", slug: "saat-mukhi-household-bead", sku: "NB-7M-001", category_slug: "premium-rudraksha", mukhi_slug: "7-mukhi", description: "A generous seven-mukhi with deep colour. Popular in Nepali households as a prosperity token — folklore, not a forecast.", price: 128, old_price: 148, stock: 5, featured: true, size_label: "20–22 mm", weight_label: "3.0–3.6 g", origin: "Nepal", authenticity_info: "Seven natural faces, Nepali.", image: "/images/prayer-flags.jpg", display_order: 12 },
  { name: "Aath Mukhi Ganesha Bead", slug: "aath-mukhi-ganesha-bead", sku: "NB-8M-001", category_slug: "premium-rudraksha", mukhi_slug: "8-mukhi", description: "Eight-faced Nepali Rudraksha. Traditional mapping to Ganesha.", price: 186, old_price: null, stock: 3, featured: false, size_label: "19–21 mm", weight_label: "2.8–3.4 g", origin: "Nepal", authenticity_info: "Eight natural faces.", image: "/images/temple.jpg", display_order: 13 },
  { name: "Nau Mukhi Durga Bead", slug: "nau-mukhi-durga-bead", sku: "NB-9M-001", category_slug: "rare-rudraksha", mukhi_slug: "9-mukhi", description: "Nine-faced collector bead. Limited.", price: 340, old_price: null, stock: 2, featured: false, size_label: "18–21 mm", weight_label: "2.6–3.2 g", origin: "Nepal", authenticity_info: "Nine natural faces.", image: "/images/mountains.jpg", display_order: 14 },
  { name: "Das Mukhi Vishnu Bead", slug: "das-mukhi-vishnu-bead", sku: "NB-10M-001", category_slug: "rare-rudraksha", mukhi_slug: "10-mukhi", description: "Ten-faced Nepali seed, individually listed.", price: 410, old_price: null, stock: 2, featured: false, size_label: "19–22 mm", weight_label: "3.0–3.8 g", origin: "Nepal", authenticity_info: "Ten natural faces.", image: "/images/himalaya.jpg", display_order: 15 },
  { name: "Gyarah Mukhi Hanuman Bead", slug: "gyarah-mukhi-hanuman-bead", sku: "NB-11M-001", category_slug: "rare-rudraksha", mukhi_slug: "11-mukhi", description: "Eleven-faced bead with bold lines.", price: 520, old_price: null, stock: 1, featured: false, size_label: "20–23 mm", weight_label: "3.2–4.0 g", origin: "Nepal", authenticity_info: "Eleven natural faces.", image: "/images/valley.jpg", display_order: 16 },
  { name: "Barah Mukhi Surya Bead", slug: "barah-mukhi-surya-bead", sku: "NB-12M-001", category_slug: "rare-rudraksha", mukhi_slug: "12-mukhi", description: "Twelve-faced collector Rudraksha.", price: 640, old_price: null, stock: 1, featured: false, size_label: "21–24 mm", weight_label: "3.5–4.4 g", origin: "Nepal", authenticity_info: "Twelve natural faces.", image: "/images/mountains.jpg", display_order: 17 },
  { name: "Chaudah Mukhi Collector", slug: "chaudah-mukhi-collector", sku: "NB-14M-001", category_slug: "rare-rudraksha", mukhi_slug: "14-mukhi", description: "Fourteen-faced Nepali Rudraksha. High scrutiny on every line.", price: 1120, old_price: null, stock: 1, featured: true, size_label: "22–25 mm", weight_label: "4.0–5.2 g", origin: "Nepal", authenticity_info: "Fourteen natural faces, magnified inspection.", image: "/images/texture.jpg", display_order: 18 },
  { name: "Garbha Gauri — Natural Pair", slug: "garbha-gauri-natural-pair", sku: "NB-GG-001", category_slug: "sacred-beads", mukhi_slug: "garbha-gauri", description: "Smaller seed naturally held on a larger one. No fertility claims — form and tradition only.", price: 290, old_price: null, stock: 2, featured: false, size_label: "Unique", weight_label: "Listed per piece", origin: "Nepal", authenticity_info: "Grown attachment, not glue.", image: "/images/valley.jpg", display_order: 19 },
  { name: "Premium Panch Mukhi — Large", slug: "premium-panch-mukhi-large", sku: "NB-5M-PREM", category_slug: "premium-rudraksha", mukhi_slug: "5-mukhi", description: "An oversized five-mukhi with unusually deep clefts. For collectors who want presence in a single bead.", price: 96, old_price: null, stock: 6, featured: true, size_label: "22–24 mm", weight_label: "3.4–4.0 g", origin: "Nepal", authenticity_info: "Five natural faces, large Nepali grade.", image: "/images/texture.jpg", display_order: 20 },
  { name: "Kantha Mala — 32 Beads", slug: "kantha-mala-32", sku: "NB-KANTHA-32", category_slug: "malas", mukhi_slug: "rudraksha-mala", description: "A shorter kantha of large five-mukhi beads, traditionally worn at the chest. Knotted, with a simple thread finish.", price: 220, old_price: null, stock: 4, featured: false, size_label: "32 beads, 12–14 mm", weight_label: "Medium", origin: "Nepal", authenticity_info: "Nepali five-mukhi, knotted.", image: "/images/mala.jpg", display_order: 21 },
  { name: "Himalayan Mix Mala", slug: "himalayan-mix-mala", sku: "NB-MALA-MIX", category_slug: "malas", mukhi_slug: "rudraksha-mala", description: "A 108-bead mala centred on five-mukhi, with a Gauri Shankar or seven-mukhi meru when stock allows. Confirm the meru on WhatsApp.", price: 245, old_price: null, stock: 3, featured: false, size_label: "8 mm average", weight_label: "Full mala", origin: "Nepal", authenticity_info: "Nepali beads, meru identified on listing.", image: "/images/mala.jpg", display_order: 22 },
  { name: "Ikkis Mukhi — When Available", slug: "ikkis-mukhi-when-available", sku: "NB-21M-001", category_slug: "rare-rudraksha", mukhi_slug: "21-mukhi", description: "Twenty-one-faced Rudraksha is listed only when a bead passes count. Price is indicative; final offer follows photographs.", price: 4800, old_price: null, stock: 0, featured: false, size_label: "On request", weight_label: "On request", origin: "Nepal", authenticity_info: "Highest scrutiny. Inquire for current availability.", image: "/images/himalaya.jpg", display_order: 23 },
  { name: "Seven Mukhi Bracelet", slug: "seven-mukhi-bracelet", sku: "NB-BR-7M", category_slug: "bracelets", mukhi_slug: "7-mukhi", description: "Wrist strand of smaller seven-mukhi beads. Confirm wrist size on WhatsApp.", price: 88, old_price: null, stock: 6, featured: false, size_label: "Fits 16–18 cm", weight_label: "Light", origin: "Nepal", authenticity_info: "Nepali seven-mukhi.", image: "/images/beads.jpg", display_order: 24 },
];

export const SEO_PAGES: { path: string; title: string; description: string }[] = [
  { path: "/", title: "NEPBEADS — Authentic Nepali Rudraksha", description: "Ancient Himalayan beads, chosen for your journey. Nepali Rudraksha selected with care. Inquire on WhatsApp." },
  { path: "/shop", title: "Shop Rudraksha — NEPBEADS", description: "Browse Nepali Rudraksha beads, malas, bracelets, premium and rare forms. WhatsApp inquiry, no cart." },
  { path: "/rudraksha", title: "Rudraksha Mukhi Guide — NEPBEADS", description: "From 1 Mukhi to 21 Mukhi, plus Gauri Shankar, Ganesh, Garbha Gauri and Trijuti." },
  { path: "/about", title: "About NEPBEADS", description: "A Kathmandu house for authentic Nepali Rudraksha. Origin, selection, and honest description." },
  { path: "/authenticity", title: "Authenticity — NEPBEADS", description: "How we look at mukhi lines, origin and condition. What we will not sell." },
  { path: "/contact", title: "Contact NEPBEADS", description: "Write to us or continue on WhatsApp. Kathmandu, Nepal." },
];
