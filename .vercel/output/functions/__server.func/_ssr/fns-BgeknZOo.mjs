import { r as createServerFn } from "./ssr.mjs";
import { t as createServerRpc } from "./createServerRpc-CcvdN_gc.mjs";
import { A as boolean, D as _enum, F as object, P as number, R as string, k as array } from "../_libs/@better-auth/core+[...].mjs";
import { r as getSql } from "./db-BJrCxSoC.mjs";
import { t as authMiddleware } from "./middleware-36osR-2D.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/fns-BgeknZOo.js
/** Original catalog copy for first-run seed. Traditional associations are cultural, not medical claims. */
var DEFAULT_SETTINGS = {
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
	footer_mobile_image: "/images/forest.jpg"
};
var CATEGORIES = [
	{
		name: "Rudraksha Beads",
		slug: "rudraksha",
		description: "Individual Nepali Rudraksha selected for form, density and natural mukhi lines.",
		image_url: "/images/texture.jpg",
		display_order: 1
	},
	{
		name: "Malas",
		slug: "malas",
		description: "108-bead and compact malas knotted with care for daily japa and quiet wearing.",
		image_url: "/images/mala.jpg",
		display_order: 2
	},
	{
		name: "Bracelets",
		slug: "bracelets",
		description: "Wrist malas and bracelets in Nepali Rudraksha, sized for everyday wear.",
		image_url: "/images/beads.jpg",
		display_order: 3
	},
	{
		name: "Premium Rudraksha",
		slug: "premium-rudraksha",
		description: "Larger, well-defined beads reserved for collectors who value presence and proportion.",
		image_url: "/images/temple.jpg",
		display_order: 4
	},
	{
		name: "Rare Rudraksha",
		slug: "rare-rudraksha",
		description: "Uncommon mukhi counts and naturally joined forms, offered in limited quantity.",
		image_url: "/images/mountains.jpg",
		display_order: 5
	},
	{
		name: "Sacred Beads",
		slug: "sacred-beads",
		description: "Gauri Shankar, Ganesh, Garbha Gauri, Trijuti and other naturally formed relics.",
		image_url: "/images/prayer-flags.jpg",
		display_order: 6
	}
];
var MUKHI = [
	{
		slug: "1-mukhi",
		name: "1 Mukhi Rudraksha",
		mukhi_number: 1,
		tagline: "A single natural cleft. Rare, and treated with quiet care.",
		description: "One Mukhi Rudraksha is among the least common natural forms. In Himalayan tradition it is associated with Shiva and with undivided attention. We present it as a collector’s bead: origin, weight and surface are described plainly, without promises of outcome.",
		traditional_associations: "In Shaiva tradition, Ek Mukhi is linked with Lord Shiva and the sun. Practitioners have long regarded it as a companion for meditation and simplicity. These are cultural associations, not scientific claims.",
		physical_characteristics: "A genuine Nepali one-mukhi typically shows a single deep, natural cleft running from the head to the tail of the seed. Surface texture is dense and woody. Shape may be round, oval or slightly flattened. We do not offer artificially carved one-mukhi beads.",
		authenticity_info: "Inspect the cleft under raking light: it should be a natural groove, not a cut. X-ray or strong backlight can reveal whether the internal chambers match a single face. Each listed bead includes origin (Nepal) and measured size.",
		deity: "Shiva",
		planet: "Sun",
		hero_image_url: "/images/himalaya.jpg",
		display_order: 1
	},
	{
		slug: "2-mukhi",
		name: "2 Mukhi Rudraksha",
		mukhi_number: 2,
		tagline: "Two faces. A traditional emblem of union.",
		description: "Do Mukhi carries two natural lines. In classical texts it is connected with Ardhanarishvara — the joined form of Shiva and Shakti. We offer it as a balanced, wearable seed for those drawn to that symbolism.",
		traditional_associations: "Traditionally associated with the moon and with harmony between complementary qualities. Worn in some households as a token of partnership. Belief, not a guarantee.",
		physical_characteristics: "Two well-separated mukhi lines, even body, natural mouth and tail. Nepali two-mukhi beads are typically smaller than five-mukhi of similar grade.",
		authenticity_info: "Confirm two complete, unforced clefts. Avoid beads with a sawn extra line. We photograph each face.",
		deity: "Ardhanarishvara",
		planet: "Moon",
		hero_image_url: "/images/valley.jpg",
		display_order: 2
	},
	{
		slug: "3-mukhi",
		name: "3 Mukhi Rudraksha",
		mukhi_number: 3,
		tagline: "Three clefts. Fire in the old stories.",
		description: "Teen Mukhi is linked in Puranic lore with Agni. Collectors often choose it for its compact, triangular geometry and warm brown tone.",
		traditional_associations: "Associated with Agni and Mars in traditional jyotish lists. Some wearers keep it as a reminder of courage and clarity. Not a medical device.",
		physical_characteristics: "Three natural faces, often slightly elongated. Look for consistent depth of each mukhi and an intact natural hole or a carefully drilled channel.",
		authenticity_info: "Three complete lines meeting at the poles. No filled cracks presented as mukhi.",
		deity: "Agni",
		planet: "Mars",
		hero_image_url: "/images/temple.jpg",
		display_order: 3
	},
	{
		slug: "4-mukhi",
		name: "4 Mukhi Rudraksha",
		mukhi_number: 4,
		tagline: "Four faces. Knowledge in the classical lists.",
		description: "Char Mukhi is traditionally tied to Brahma and to study. The bead itself is a four-sided seed with a calm, regular silhouette.",
		traditional_associations: "Linked with Brahma and Mercury. Students and teachers in some communities wear it as a study companion. Cultural practice only.",
		physical_characteristics: "Four even mukhi, medium size in Nepali harvests, dense feel in the hand.",
		authenticity_info: "Count four uninterrupted grooves. Surface should not show glue or paint in the lines.",
		deity: "Brahma",
		planet: "Mercury",
		hero_image_url: "/images/kathmandu.jpg",
		display_order: 4
	},
	{
		slug: "5-mukhi",
		name: "5 Mukhi Rudraksha",
		mukhi_number: 5,
		tagline: "The everyday Himalayan bead.",
		description: "Panch Mukhi is the most widely worn Nepali Rudraksha. Five natural faces, a round or slightly oval body, and a weight that sits quietly on a mala or at the throat. It is the foundation of most of our malas and bracelets.",
		traditional_associations: "Classically associated with Kalagni Rudra and Jupiter, and with the five elements in popular telling. Many households use five-mukhi for daily japa. We do not claim planetary or health effects.",
		physical_characteristics: "Five distinct clefts, well-defined mouth, natural brown to deep umber colour. Nepali beads are typically larger and more deeply grooved than Indonesian counterparts of the same mukhi.",
		authenticity_info: "Five complete natural lines. We source from Nepal and describe size, weight and origin on every product. No dyed or plastic beads.",
		deity: "Kalagni Rudra",
		planet: "Jupiter",
		hero_image_url: "/images/texture.jpg",
		display_order: 5
	},
	{
		slug: "6-mukhi",
		name: "6 Mukhi Rudraksha",
		mukhi_number: 6,
		tagline: "Six faces. Will and craft in the old lists.",
		description: "Chhah Mukhi is connected in tradition with Kartikeya. The extra face gives the seed a slightly more faceted outline than five-mukhi.",
		traditional_associations: "Kartikeya and Venus appear in classical correspondences. Some artisans keep it as a focus bead. Symbolic, not proven.",
		physical_characteristics: "Six natural mukhi, often a touch elongated. Check that the sixth line is a true groove, not a surface crack.",
		authenticity_info: "Six full clefts from pole to pole. Photographed from multiple angles.",
		deity: "Kartikeya",
		planet: "Venus",
		hero_image_url: "/images/forest.jpg",
		display_order: 6
	},
	{
		slug: "7-mukhi",
		name: "7 Mukhi Rudraksha",
		mukhi_number: 7,
		tagline: "Seven faces. A household favourite in Nepal.",
		description: "Saat Mukhi is frequently chosen for its full, rounded body and the traditional association with Mahalakshmi. We list it with measured size and a clear photograph of each face.",
		traditional_associations: "Mahalakshmi and Saturn in many popular lists. Worn as a prosperity token in some families. Not a financial instrument and not a guarantee.",
		physical_characteristics: "Seven grooves, typically a generous Nepali diameter, deep colour.",
		authenticity_info: "Count seven natural lines. We reject beads with carved extra mukhi.",
		deity: "Mahalakshmi",
		planet: "Saturn",
		hero_image_url: "/images/prayer-flags.jpg",
		display_order: 7
	},
	{
		slug: "8-mukhi",
		name: "8 Mukhi Rudraksha",
		mukhi_number: 8,
		tagline: "Eight faces. Ganesha in the traditional mapping.",
		description: "Aath Mukhi is mapped to Ganesha in many Shaiva lists. The bead is less common than five or seven mukhi and is offered as a single collector piece or in small lots.",
		traditional_associations: "Ganesha and Rahu. Kept by some as a threshold bead — beginnings, work, travel. Folklore, not science.",
		physical_characteristics: "Eight clefts, often a slightly irregular oval. Natural hole preferred.",
		authenticity_info: "Verify eight complete faces. Higher mukhi counts are frequently faked; we inspect under magnification.",
		deity: "Ganesha",
		planet: "Rahu",
		hero_image_url: "/images/temple.jpg",
		display_order: 8
	},
	{
		slug: "9-mukhi",
		name: "9 Mukhi Rudraksha",
		mukhi_number: 9,
		tagline: "Nine faces. Durga in the classical lists.",
		description: "Nau Mukhi is associated with Durga. Nepali examples are scarce and usually reserved for the rare shelf.",
		traditional_associations: "Durga (Shakti) and Ketu. Worn in some lineages during Navaratri. Devotional context only.",
		physical_characteristics: "Nine natural lines, compact to medium size, dense seed wall.",
		authenticity_info: "Nine uninterrupted mukhi. We do not sell assembled or glued beads.",
		deity: "Durga",
		planet: "Ketu",
		hero_image_url: "/images/mountains.jpg",
		display_order: 9
	},
	{
		slug: "10-mukhi",
		name: "10 Mukhi Rudraksha",
		mukhi_number: 10,
		tagline: "Ten faces. Vishnu in the old correspondences.",
		description: "Das Mukhi is linked with Vishnu. A ten-faced Nepali seed is uncommon; each piece is listed individually.",
		traditional_associations: "Vishnu, and in some lists a general protective emblem. Tradition, not a warranty.",
		physical_characteristics: "Ten grooves around a full body. Look for even spacing and natural poles.",
		authenticity_info: "Ten genuine clefts. Higher counts require careful counting from both poles.",
		deity: "Vishnu",
		planet: "None specified",
		hero_image_url: "/images/himalaya.jpg",
		display_order: 10
	},
	{
		slug: "11-mukhi",
		name: "11 Mukhi Rudraksha",
		mukhi_number: 11,
		tagline: "Eleven faces. Hanuman in many tellings.",
		description: "Gyarah Mukhi is connected with Hanuman. Collectors look for a bold, well-separated set of lines.",
		traditional_associations: "Hanuman, courage and devotion in popular practice. Not a performance enhancer.",
		physical_characteristics: "Eleven mukhi, often a large Nepali bead with a strong woody scent when new.",
		authenticity_info: "Count from both ends. We photograph a rolled view of the equator.",
		deity: "Hanuman",
		planet: "None specified",
		hero_image_url: "/images/valley.jpg",
		display_order: 11
	},
	{
		slug: "12-mukhi",
		name: "12 Mukhi Rudraksha",
		mukhi_number: 12,
		tagline: "Twelve faces. Surya in the classical map.",
		description: "Barah Mukhi is associated with the sun. A twelve-faced seed is a specialist piece.",
		traditional_associations: "Surya. Some wearers keep it as a daylight, leadership or vitality token. Symbolic only.",
		physical_characteristics: "Twelve lines, typically a substantial diameter in Nepali harvests.",
		authenticity_info: "Twelve complete faces. Beware of Indonesian beads recut to add lines.",
		deity: "Surya",
		planet: "Sun",
		hero_image_url: "/images/mountains.jpg",
		display_order: 12
	},
	{
		slug: "13-mukhi",
		name: "13 Mukhi Rudraksha",
		mukhi_number: 13,
		tagline: "Thirteen faces. Indra in the lists.",
		description: "Terah Mukhi is scarce. Traditional lists place it with Indra. We offer only beads whose lines we have counted twice.",
		traditional_associations: "Indra and, in some texts, Venus. Charm and presence in folklore. Not a social guarantee.",
		physical_characteristics: "Thirteen natural clefts, full body, careful drilling if a hole is added.",
		authenticity_info: "Documented face count. Individual listing with scale photo.",
		deity: "Indra",
		planet: "Venus",
		hero_image_url: "/images/forest.jpg",
		display_order: 13
	},
	{
		slug: "14-mukhi",
		name: "14 Mukhi Rudraksha",
		mukhi_number: 14,
		tagline: "Fourteen faces. A collector’s threshold.",
		description: "Chaudah Mukhi is highly sought. Tradition links it with Hanuman and with Saturn. Availability is limited.",
		traditional_associations: "Hanuman / Shiva in various sources; Saturn in jyotish lists. Presented as heritage, not as a planetary remedy we certify.",
		physical_characteristics: "Fourteen deep Nepali grooves, often a large, heavy seed.",
		authenticity_info: "Magnified inspection of every line. We decline beads with tool marks in the clefts.",
		deity: "Hanuman",
		planet: "Saturn",
		hero_image_url: "/images/texture.jpg",
		display_order: 14
	},
	{
		slug: "15-mukhi",
		name: "15 Mukhi Rudraksha",
		mukhi_number: 15,
		tagline: "Fifteen faces. Pashupati in some lineages.",
		description: "Pandrah Mukhi is rare. Some traditions name Pashupati. Each bead is a single listing.",
		traditional_associations: "Pashupati / Shiva. Heart and compassion appear in later popular writing. We do not medicalise this.",
		physical_characteristics: "Fifteen lines on a dense seed. Size varies; we publish millimetres.",
		authenticity_info: "Independent face count. Origin Nepal.",
		deity: "Pashupati",
		planet: "None specified",
		hero_image_url: "/images/temple.jpg",
		display_order: 15
	},
	{
		slug: "16-mukhi",
		name: "16 Mukhi Rudraksha",
		mukhi_number: 16,
		tagline: "Sixteen faces. Mahamrityunjaya in later lists.",
		description: "Solah Mukhi is uncommon. Later manuals associate it with the Mahamrityunjaya aspect of Shiva.",
		traditional_associations: "Mahamrityunjaya Shiva. Protective folklore exists; we do not promise safety or health.",
		physical_characteristics: "Sixteen mukhi, large body, natural brown.",
		authenticity_info: "Counted and photographed. No assembled seeds.",
		deity: "Mahamrityunjaya Shiva",
		planet: "None specified",
		hero_image_url: "/images/himalaya.jpg",
		display_order: 16
	},
	{
		slug: "17-mukhi",
		name: "17 Mukhi Rudraksha",
		mukhi_number: 17,
		tagline: "Seventeen faces. Vishvakarma in some lists.",
		description: "Satrah Mukhi is a specialist collector bead. Some sources name Vishvakarma, the divine artisan.",
		traditional_associations: "Vishvakarma. Creativity and making in popular association. Symbolic.",
		physical_characteristics: "Seventeen natural faces. Expect irregular spacing; nature is not a grid.",
		authenticity_info: "High-mukhi fraud is common. We inspect internally where possible and describe any repair.",
		deity: "Vishvakarma",
		planet: "None specified",
		hero_image_url: "/images/kathmandu.jpg",
		display_order: 17
	},
	{
		slug: "18-mukhi",
		name: "18 Mukhi Rudraksha",
		mukhi_number: 18,
		tagline: "Eighteen faces. Bhumi in later manuals.",
		description: "Atharah Mukhi is rare. Later lists connect it with Bhumi, the earth.",
		traditional_associations: "Bhumi Devi. Grounding and land in folklore. Not a property charm we endorse as fact.",
		physical_characteristics: "Eighteen clefts, typically a heavy Nepali seed.",
		authenticity_info: "Individual certificate of count on request via WhatsApp. Photographs from poles and equator.",
		deity: "Bhumi",
		planet: "None specified",
		hero_image_url: "/images/valley.jpg",
		display_order: 18
	},
	{
		slug: "19-mukhi",
		name: "19 Mukhi Rudraksha",
		mukhi_number: 19,
		tagline: "Nineteen faces. Narayana in some accounts.",
		description: "Unnis Mukhi is seldom seen. Some accounts name Narayana.",
		traditional_associations: "Narayana / Vishnu. Abundance folklore exists. We sell the bead, not a result.",
		physical_characteristics: "Nineteen lines. Very limited harvest.",
		authenticity_info: "Counted twice. Listed only when we are satisfied the faces are natural.",
		deity: "Narayana",
		planet: "None specified",
		hero_image_url: "/images/prayer-flags.jpg",
		display_order: 19
	},
	{
		slug: "20-mukhi",
		name: "20 Mukhi Rudraksha",
		mukhi_number: 20,
		tagline: "Twenty faces. Brahma in collector lore.",
		description: "Bees Mukhi is an advanced collector piece. Tradition sometimes places Brahma here.",
		traditional_associations: "Brahma. Knowledge and making in later writing. Cultural only.",
		physical_characteristics: "Twenty mukhi. Expect a large, complex surface.",
		authenticity_info: "We decline any bead with tool-cut grooves. WhatsApp for current stock photographs.",
		deity: "Brahma",
		planet: "None specified",
		hero_image_url: "/images/mountains.jpg",
		display_order: 20
	},
	{
		slug: "21-mukhi",
		name: "21 Mukhi Rudraksha",
		mukhi_number: 21,
		tagline: "Twenty-one faces. Kubera in collector lore.",
		description: "Ikkis Mukhi is among the rarest counts we handle. Popular lists name Kubera. Stock, when it exists, is a single bead.",
		traditional_associations: "Kubera. Prosperity folklore is widespread. We do not guarantee wealth, luck or returns.",
		physical_characteristics: "Twenty-one natural faces on a substantial seed. Documented with scale.",
		authenticity_info: "Highest scrutiny. If we cannot stand behind the count, we do not list it.",
		deity: "Kubera",
		planet: "None specified",
		hero_image_url: "/images/himalaya.jpg",
		display_order: 21
	},
	{
		slug: "gauri-shankar",
		name: "Gauri Shankar Rudraksha",
		mukhi_number: null,
		tagline: "Two beads, naturally joined.",
		description: "Gauri Shankar is a naturally fused pair — two Rudraksha seeds grown as one. Tradition reads it as Shiva and Parvati. Each piece is unique in the angle and size of the join.",
		traditional_associations: "Shiva–Parvati, household harmony in popular practice. A symbol, not a relationship therapy.",
		physical_characteristics: "Two distinct bodies sharing a natural bridge. Mukhi counts on each half are noted on the product.",
		authenticity_info: "The join must be grown, not glued. We photograph the bridge closely.",
		deity: "Shiva and Parvati",
		planet: "Moon",
		hero_image_url: "/images/prayer-flags.jpg",
		display_order: 22
	},
	{
		slug: "ganesh-rudraksha",
		name: "Ganesh Rudraksha",
		mukhi_number: null,
		tagline: "A natural trunk-like protrusion.",
		description: "Ganesh Rudraksha is identified by a natural raised formation resembling a trunk. It is a selection based on form, not a separate species.",
		traditional_associations: "Ganesha. Beginnings and obstacle-lore in bhakti practice. Devotional, not diagnostic.",
		physical_characteristics: "A clear, natural projection on an otherwise regular Rudraksha. Mukhi count varies and is listed per bead.",
		authenticity_info: "The ‘trunk’ must be growth, not a carved add-on. We reject tooled pieces.",
		deity: "Ganesha",
		planet: "None specified",
		hero_image_url: "/images/temple.jpg",
		display_order: 23
	},
	{
		slug: "garbha-gauri",
		name: "Garbha Gauri Rudraksha",
		mukhi_number: null,
		tagline: "A smaller bead held on a larger one.",
		description: "Garbha Gauri shows a smaller seed naturally attached to a larger one. In tradition it is linked with Gauri and the child.",
		traditional_associations: "Parvati and the child. Family and care in folklore. We make no fertility or medical claims.",
		physical_characteristics: "Clear size difference between the two joined bodies, natural fusion.",
		authenticity_info: "Grown join, not adhesive. Close-up of the attachment is provided.",
		deity: "Gauri",
		planet: "Moon",
		hero_image_url: "/images/valley.jpg",
		display_order: 24
	},
	{
		slug: "trijuti",
		name: "Trijuti Rudraksha",
		mukhi_number: null,
		tagline: "Three seeds, one natural body.",
		description: "Trijuti (or Trijuti) is three Rudraksha seeds naturally united. It is among the scarcest Himalayan forms we list.",
		traditional_associations: "Brahma, Vishnu and Shiva in some readings. A trinity emblem. Symbolic.",
		physical_characteristics: "Three fused bodies. Orientation and mukhi on each lobe are described per piece.",
		authenticity_info: "Natural triple fusion. Glued assemblies are refused.",
		deity: "Trimurti",
		planet: "None specified",
		hero_image_url: "/images/mountains.jpg",
		display_order: 25
	},
	{
		slug: "rudraksha-mala",
		name: "Rudraksha Mala",
		mukhi_number: null,
		tagline: "Knotted strands for japa and wearing.",
		description: "Malas of Nepali Rudraksha, typically 108 beads plus a meru, knotted between beads. We use five-mukhi unless a listing says otherwise.",
		traditional_associations: "Japa, remembrance, and daily wearing in Himalayan Shaiva practice.",
		physical_characteristics: "Matched size, consistent mukhi, cotton or silk thread, knotting that allows the beads to turn.",
		authenticity_info: "Nepali beads, not mixed plastic. Thread and knot style are described on each mala.",
		deity: "Shiva",
		planet: "Jupiter",
		hero_image_url: "/images/mala.jpg",
		display_order: 26
	}
];
var FAQS = [
	{
		question: "What is Rudraksha?",
		answer: "Rudraksha is the seed of several species of Elaeocarpus, most famously Elaeocarpus ganitrus. In Himalayan Shaiva culture the seed has been worn and counted for centuries. Nepbeads works with beads sourced from Nepal.",
		category: "general",
		display_order: 1
	},
	{
		question: "How do you confirm a bead is Nepali?",
		answer: "Nepali Rudraksha are typically larger, with deeper natural mukhi lines and a denser feel than many Indonesian beads of the same face count. We buy through known collectors in Nepal and describe origin on every product. If a piece is not Nepali, we say so.",
		category: "authenticity",
		display_order: 2
	},
	{
		question: "Do you certify spiritual or medical results?",
		answer: "No. Traditional associations (deities, planets, qualities) are part of living culture. They are not laboratory results, and we do not sell health, wealth or relationship outcomes.",
		category: "general",
		display_order: 3
	},
	{
		question: "How should I inquire about a bead?",
		answer: "There is no cart. Open WhatsApp from any product page. The message includes the product name and link so we can answer with current photographs, size and availability.",
		category: "orders",
		display_order: 4
	},
	{
		question: "Can I see more photographs?",
		answer: "Yes. WhatsApp us the product link. We send additional angles, scale shots and, for rare beads, a short video.",
		category: "orders",
		display_order: 5
	},
	{
		question: "How do you pack and ship?",
		answer: "Beads are wrapped to protect the surface, then boxed. We ship from Kathmandu. Transit times depend on destination and courier. See the Shipping page for the current outline.",
		category: "shipping",
		display_order: 6
	},
	{
		question: "What if the bead is not as described?",
		answer: "Contact us with photographs within the window on our Returns page. We will review the listing against what you received. We do not take beads back that have been worn, oiled or altered, except where we made an error.",
		category: "shipping",
		display_order: 7
	},
	{
		question: "How do I care for Rudraksha?",
		answer: "Keep the bead dry after wearing, avoid prolonged soaking in soap or perfume, and oil very lightly with a natural oil if the surface looks thirsty. Do not boil, bleach or varnish.",
		category: "care",
		display_order: 8
	},
	{
		question: "What does mukhi mean?",
		answer: "Mukhi are the natural clefts or faces running from one pole of the seed to the other. The count is a botanical feature that tradition later mapped to stories and planets.",
		category: "guide",
		display_order: 9
	},
	{
		question: "Do you offer 1 Mukhi regularly?",
		answer: "Genuine Nepali one-mukhi is scarce. When we have one, it appears under Rare Rudraksha and 1 Mukhi. We do not keep a standing stock of carved or sawn one-mukhi beads.",
		category: "products",
		display_order: 10
	}
];
var HOMEPAGE_SECTIONS = [
	{
		key: "hero",
		title: "AUTHENTIC NEPALI RUDRAKSHA",
		subtitle: "Ancient Himalayan Beads.\nChosen for Your Journey.",
		body: "Authentic Rudraksha beads carefully selected from Nepal and presented with transparency, craftsmanship and care.",
		media_url: "/images/himalaya.jpg",
		cta_label: "EXPLORE RUDRAKSHA",
		cta_href: "/rudraksha",
		display_order: 1
	},
	{
		key: "trust",
		title: "The Triad",
		subtitle: "Origin, selection, presence.",
		body: "Sourced in Nepal, chosen for natural mukhi and density, offered without theatre.",
		media_url: "",
		cta_label: "",
		cta_href: "",
		display_order: 2
	},
	{
		key: "story",
		title: "The Sacred Forest",
		subtitle: "Rooted in Himalayan soil.",
		body: "Every seed holds a tactile memory of elevation and weather. We work with collectors who gather fallen fruit and dry it with patience — never a factory gloss.",
		media_url: "/images/forest.jpg",
		cta_label: "Our story",
		cta_href: "/our-story",
		display_order: 3
	},
	{
		key: "why",
		title: "Why Nepbeads",
		subtitle: "A quiet house for serious beads.",
		body: "We would rather list fewer pieces than blur origin, mukhi count or condition. WhatsApp is the conversation. There is no checkout maze.",
		media_url: "/images/temple.jpg",
		cta_label: "Authenticity",
		cta_href: "/authenticity",
		display_order: 4
	},
	{
		key: "cta",
		title: "Speak with us",
		subtitle: "A short message is enough.",
		body: "Tell us the bead, the size you prefer, or the mala you have in mind. We reply with what we actually have.",
		media_url: "/images/prayer-flags.jpg",
		cta_label: "CHAT ON WHATSAPP",
		cta_href: "/contact",
		display_order: 5
	}
];
var PRODUCTS = [
	{
		name: "Panch Mukhi Collector Bead",
		slug: "panch-mukhi-collector-bead",
		sku: "NB-5M-001",
		category_slug: "rudraksha",
		mukhi_slug: "5-mukhi",
		description: "A well-defined Nepali five-mukhi bead with deep natural clefts and a round silhouette. Suitable as a pendant or as the meru of a small mala. Size and weight are listed; traditional associations with Kalagni Rudra are cultural, not medical.",
		price: 48,
		old_price: null,
		stock: 14,
		featured: true,
		size_label: "18–20 mm",
		weight_label: "2.4–2.8 g",
		origin: "Nepal",
		authenticity_info: "Five natural faces, Nepali origin, undyed.",
		image: "/images/texture.jpg",
		display_order: 1
	},
	{
		name: "Panch Mukhi Japa Mala — 108",
		slug: "panch-mukhi-japa-mala-108",
		sku: "NB-MALA-108",
		category_slug: "malas",
		mukhi_slug: "rudraksha-mala",
		description: "One hundred and eight matched five-mukhi Nepali beads, knotted on cotton with a meru. Intended for japa and daily wearing. Beads are selected for even size rather than for spectacle.",
		price: 165,
		old_price: 190,
		stock: 8,
		featured: true,
		size_label: "7–8 mm beads",
		weight_label: "Full mala",
		origin: "Nepal",
		authenticity_info: "Nepali five-mukhi throughout. No plastic spacers.",
		image: "/images/mala.jpg",
		display_order: 2
	},
	{
		name: "Panch Mukhi Wrist Mala",
		slug: "panch-mukhi-wrist-mala",
		sku: "NB-BR-5M",
		category_slug: "bracelets",
		mukhi_slug: "5-mukhi",
		description: "A compact wrist mala of Nepali five-mukhi beads on elastic or knotted cord (specify on WhatsApp). Quiet enough for daily wear.",
		price: 42,
		old_price: null,
		stock: 20,
		featured: true,
		size_label: "Fits 16–18 cm wrist",
		weight_label: "Light",
		origin: "Nepal",
		authenticity_info: "Nepali five-mukhi, undyed.",
		image: "/images/beads.jpg",
		display_order: 3
	},
	{
		name: "Gauri Shankar — Natural Join",
		slug: "gauri-shankar-natural-join",
		sku: "NB-GS-001",
		category_slug: "sacred-beads",
		mukhi_slug: "gauri-shankar",
		description: "A naturally fused pair of Rudraksha seeds. The bridge is grown, not glued. Mukhi on each half is confirmed before listing. A household emblem in Shaiva tradition — offered as a form, not as a promise.",
		price: 320,
		old_price: null,
		stock: 3,
		featured: true,
		size_label: "28–34 mm overall",
		weight_label: "4.5–6 g",
		origin: "Nepal",
		authenticity_info: "Natural fusion photographed at the join.",
		image: "/images/prayer-flags.jpg",
		display_order: 4
	},
	{
		name: "Ganesh Rudraksha — Trunk Form",
		slug: "ganesh-rudraksha-trunk-form",
		sku: "NB-GN-001",
		category_slug: "sacred-beads",
		mukhi_slug: "ganesh-rudraksha",
		description: "Selected for a natural trunk-like projection. Face count is listed per bead on inquiry. Devotional association with Ganesha is traditional.",
		price: 210,
		old_price: null,
		stock: 4,
		featured: true,
		size_label: "20–24 mm",
		weight_label: "3–4 g",
		origin: "Nepal",
		authenticity_info: "Natural protrusion, not carved.",
		image: "/images/temple.jpg",
		display_order: 5
	},
	{
		name: "Trijuti — Triple Fusion",
		slug: "trijuti-triple-fusion",
		sku: "NB-TR-001",
		category_slug: "rare-rudraksha",
		mukhi_slug: "trijuti",
		description: "Three seeds naturally united. Extremely limited. Photographs of all three lobes are sent on WhatsApp before you decide.",
		price: 980,
		old_price: null,
		stock: 1,
		featured: true,
		size_label: "Unique",
		weight_label: "Listed per piece",
		origin: "Nepal",
		authenticity_info: "Grown triple join. No adhesive.",
		image: "/images/mountains.jpg",
		display_order: 6
	},
	{
		name: "Ek Mukhi — Nepali Collector",
		slug: "ek-mukhi-nepali-collector",
		sku: "NB-1M-001",
		category_slug: "rare-rudraksha",
		mukhi_slug: "1-mukhi",
		description: "A scarce Nepali one-mukhi with a single natural cleft. Listed only when we are satisfied the face is unforced. High-resolution images on request.",
		price: 2400,
		old_price: null,
		stock: 1,
		featured: true,
		size_label: "Listed per bead",
		weight_label: "Listed per bead",
		origin: "Nepal",
		authenticity_info: "Single natural mukhi. Not sawn.",
		image: "/images/himalaya.jpg",
		display_order: 7
	},
	{
		name: "Do Mukhi Pair Bead",
		slug: "do-mukhi-pair-bead",
		sku: "NB-2M-001",
		category_slug: "rudraksha",
		mukhi_slug: "2-mukhi",
		description: "Two natural faces. A modest, wearable Nepali seed associated in tradition with union.",
		price: 95,
		old_price: null,
		stock: 6,
		featured: false,
		size_label: "14–16 mm",
		weight_label: "1.6–2.0 g",
		origin: "Nepal",
		authenticity_info: "Two complete natural lines.",
		image: "/images/valley.jpg",
		display_order: 8
	},
	{
		name: "Teen Mukhi Fire Bead",
		slug: "teen-mukhi-fire-bead",
		sku: "NB-3M-001",
		category_slug: "rudraksha",
		mukhi_slug: "3-mukhi",
		description: "Three-faced Nepali Rudraksha with a compact triangular geometry.",
		price: 58,
		old_price: null,
		stock: 9,
		featured: false,
		size_label: "15–17 mm",
		weight_label: "1.8–2.2 g",
		origin: "Nepal",
		authenticity_info: "Three natural faces.",
		image: "/images/texture.jpg",
		display_order: 9
	},
	{
		name: "Char Mukhi Study Bead",
		slug: "char-mukhi-study-bead",
		sku: "NB-4M-001",
		category_slug: "rudraksha",
		mukhi_slug: "4-mukhi",
		description: "Four-faced bead, even body, suitable as a pendant.",
		price: 64,
		old_price: null,
		stock: 7,
		featured: false,
		size_label: "16–18 mm",
		weight_label: "2.0–2.4 g",
		origin: "Nepal",
		authenticity_info: "Four natural faces.",
		image: "/images/kathmandu.jpg",
		display_order: 10
	},
	{
		name: "Chhah Mukhi Facet Bead",
		slug: "chhah-mukhi-facet-bead",
		sku: "NB-6M-001",
		category_slug: "rudraksha",
		mukhi_slug: "6-mukhi",
		description: "Six natural faces, slightly elongated Nepali seed.",
		price: 72,
		old_price: null,
		stock: 5,
		featured: false,
		size_label: "17–19 mm",
		weight_label: "2.2–2.6 g",
		origin: "Nepal",
		authenticity_info: "Six complete clefts.",
		image: "/images/forest.jpg",
		display_order: 11
	},
	{
		name: "Saat Mukhi Household Bead",
		slug: "saat-mukhi-household-bead",
		sku: "NB-7M-001",
		category_slug: "premium-rudraksha",
		mukhi_slug: "7-mukhi",
		description: "A generous seven-mukhi with deep colour. Popular in Nepali households as a prosperity token — folklore, not a forecast.",
		price: 128,
		old_price: 148,
		stock: 5,
		featured: true,
		size_label: "20–22 mm",
		weight_label: "3.0–3.6 g",
		origin: "Nepal",
		authenticity_info: "Seven natural faces, Nepali.",
		image: "/images/prayer-flags.jpg",
		display_order: 12
	},
	{
		name: "Aath Mukhi Ganesha Bead",
		slug: "aath-mukhi-ganesha-bead",
		sku: "NB-8M-001",
		category_slug: "premium-rudraksha",
		mukhi_slug: "8-mukhi",
		description: "Eight-faced Nepali Rudraksha. Traditional mapping to Ganesha.",
		price: 186,
		old_price: null,
		stock: 3,
		featured: false,
		size_label: "19–21 mm",
		weight_label: "2.8–3.4 g",
		origin: "Nepal",
		authenticity_info: "Eight natural faces.",
		image: "/images/temple.jpg",
		display_order: 13
	},
	{
		name: "Nau Mukhi Durga Bead",
		slug: "nau-mukhi-durga-bead",
		sku: "NB-9M-001",
		category_slug: "rare-rudraksha",
		mukhi_slug: "9-mukhi",
		description: "Nine-faced collector bead. Limited.",
		price: 340,
		old_price: null,
		stock: 2,
		featured: false,
		size_label: "18–21 mm",
		weight_label: "2.6–3.2 g",
		origin: "Nepal",
		authenticity_info: "Nine natural faces.",
		image: "/images/mountains.jpg",
		display_order: 14
	},
	{
		name: "Das Mukhi Vishnu Bead",
		slug: "das-mukhi-vishnu-bead",
		sku: "NB-10M-001",
		category_slug: "rare-rudraksha",
		mukhi_slug: "10-mukhi",
		description: "Ten-faced Nepali seed, individually listed.",
		price: 410,
		old_price: null,
		stock: 2,
		featured: false,
		size_label: "19–22 mm",
		weight_label: "3.0–3.8 g",
		origin: "Nepal",
		authenticity_info: "Ten natural faces.",
		image: "/images/himalaya.jpg",
		display_order: 15
	},
	{
		name: "Gyarah Mukhi Hanuman Bead",
		slug: "gyarah-mukhi-hanuman-bead",
		sku: "NB-11M-001",
		category_slug: "rare-rudraksha",
		mukhi_slug: "11-mukhi",
		description: "Eleven-faced bead with bold lines.",
		price: 520,
		old_price: null,
		stock: 1,
		featured: false,
		size_label: "20–23 mm",
		weight_label: "3.2–4.0 g",
		origin: "Nepal",
		authenticity_info: "Eleven natural faces.",
		image: "/images/valley.jpg",
		display_order: 16
	},
	{
		name: "Barah Mukhi Surya Bead",
		slug: "barah-mukhi-surya-bead",
		sku: "NB-12M-001",
		category_slug: "rare-rudraksha",
		mukhi_slug: "12-mukhi",
		description: "Twelve-faced collector Rudraksha.",
		price: 640,
		old_price: null,
		stock: 1,
		featured: false,
		size_label: "21–24 mm",
		weight_label: "3.5–4.4 g",
		origin: "Nepal",
		authenticity_info: "Twelve natural faces.",
		image: "/images/mountains.jpg",
		display_order: 17
	},
	{
		name: "Chaudah Mukhi Collector",
		slug: "chaudah-mukhi-collector",
		sku: "NB-14M-001",
		category_slug: "rare-rudraksha",
		mukhi_slug: "14-mukhi",
		description: "Fourteen-faced Nepali Rudraksha. High scrutiny on every line.",
		price: 1120,
		old_price: null,
		stock: 1,
		featured: true,
		size_label: "22–25 mm",
		weight_label: "4.0–5.2 g",
		origin: "Nepal",
		authenticity_info: "Fourteen natural faces, magnified inspection.",
		image: "/images/texture.jpg",
		display_order: 18
	},
	{
		name: "Garbha Gauri — Natural Pair",
		slug: "garbha-gauri-natural-pair",
		sku: "NB-GG-001",
		category_slug: "sacred-beads",
		mukhi_slug: "garbha-gauri",
		description: "Smaller seed naturally held on a larger one. No fertility claims — form and tradition only.",
		price: 290,
		old_price: null,
		stock: 2,
		featured: false,
		size_label: "Unique",
		weight_label: "Listed per piece",
		origin: "Nepal",
		authenticity_info: "Grown attachment, not glue.",
		image: "/images/valley.jpg",
		display_order: 19
	},
	{
		name: "Premium Panch Mukhi — Large",
		slug: "premium-panch-mukhi-large",
		sku: "NB-5M-PREM",
		category_slug: "premium-rudraksha",
		mukhi_slug: "5-mukhi",
		description: "An oversized five-mukhi with unusually deep clefts. For collectors who want presence in a single bead.",
		price: 96,
		old_price: null,
		stock: 6,
		featured: true,
		size_label: "22–24 mm",
		weight_label: "3.4–4.0 g",
		origin: "Nepal",
		authenticity_info: "Five natural faces, large Nepali grade.",
		image: "/images/texture.jpg",
		display_order: 20
	},
	{
		name: "Kantha Mala — 32 Beads",
		slug: "kantha-mala-32",
		sku: "NB-KANTHA-32",
		category_slug: "malas",
		mukhi_slug: "rudraksha-mala",
		description: "A shorter kantha of large five-mukhi beads, traditionally worn at the chest. Knotted, with a simple thread finish.",
		price: 220,
		old_price: null,
		stock: 4,
		featured: false,
		size_label: "32 beads, 12–14 mm",
		weight_label: "Medium",
		origin: "Nepal",
		authenticity_info: "Nepali five-mukhi, knotted.",
		image: "/images/mala.jpg",
		display_order: 21
	},
	{
		name: "Himalayan Mix Mala",
		slug: "himalayan-mix-mala",
		sku: "NB-MALA-MIX",
		category_slug: "malas",
		mukhi_slug: "rudraksha-mala",
		description: "A 108-bead mala centred on five-mukhi, with a Gauri Shankar or seven-mukhi meru when stock allows. Confirm the meru on WhatsApp.",
		price: 245,
		old_price: null,
		stock: 3,
		featured: false,
		size_label: "8 mm average",
		weight_label: "Full mala",
		origin: "Nepal",
		authenticity_info: "Nepali beads, meru identified on listing.",
		image: "/images/mala.jpg",
		display_order: 22
	},
	{
		name: "Ikkis Mukhi — When Available",
		slug: "ikkis-mukhi-when-available",
		sku: "NB-21M-001",
		category_slug: "rare-rudraksha",
		mukhi_slug: "21-mukhi",
		description: "Twenty-one-faced Rudraksha is listed only when a bead passes count. Price is indicative; final offer follows photographs.",
		price: 4800,
		old_price: null,
		stock: 0,
		featured: false,
		size_label: "On request",
		weight_label: "On request",
		origin: "Nepal",
		authenticity_info: "Highest scrutiny. Inquire for current availability.",
		image: "/images/himalaya.jpg",
		display_order: 23
	},
	{
		name: "Seven Mukhi Bracelet",
		slug: "seven-mukhi-bracelet",
		sku: "NB-BR-7M",
		category_slug: "bracelets",
		mukhi_slug: "7-mukhi",
		description: "Wrist strand of smaller seven-mukhi beads. Confirm wrist size on WhatsApp.",
		price: 88,
		old_price: null,
		stock: 6,
		featured: false,
		size_label: "Fits 16–18 cm",
		weight_label: "Light",
		origin: "Nepal",
		authenticity_info: "Nepali seven-mukhi.",
		image: "/images/beads.jpg",
		display_order: 24
	}
];
var SEO_PAGES = [
	{
		path: "/",
		title: "NEPBEADS — Authentic Nepali Rudraksha",
		description: "Ancient Himalayan beads, chosen for your journey. Nepali Rudraksha selected with care. Inquire on WhatsApp."
	},
	{
		path: "/shop",
		title: "Shop Rudraksha — NEPBEADS",
		description: "Browse Nepali Rudraksha beads, malas, bracelets, premium and rare forms. WhatsApp inquiry, no cart."
	},
	{
		path: "/rudraksha",
		title: "Rudraksha Mukhi Guide — NEPBEADS",
		description: "From 1 Mukhi to 21 Mukhi, plus Gauri Shankar, Ganesh, Garbha Gauri and Trijuti."
	},
	{
		path: "/about",
		title: "About NEPBEADS",
		description: "A Kathmandu house for authentic Nepali Rudraksha. Origin, selection, and honest description."
	},
	{
		path: "/authenticity",
		title: "Authenticity — NEPBEADS",
		description: "How we look at mukhi lines, origin and condition. What we will not sell."
	},
	{
		path: "/contact",
		title: "Contact NEPBEADS",
		description: "Write to us or continue on WhatsApp. Kathmandu, Nepal."
	}
];
var globalRef = globalThis;
async function ensureSeeded() {
	if (!globalRef.__nepbeadsSeed__) globalRef.__nepbeadsSeed__ = runSeed().catch((err) => {
		globalRef.__nepbeadsSeed__ = void 0;
		throw err;
	});
	await globalRef.__nepbeadsSeed__;
}
async function runSeed() {
	const sql = await getSql();
	if (((await sql`select count(*)::int as n from settings`)[0]?.n ?? 0) > 0) return;
	await sql`insert into settings (key, value) values ('seeded', '1') on conflict (key) do nothing`;
	for (const [key, value] of Object.entries(DEFAULT_SETTINGS)) await sql`insert into settings (key, value) values (${key}, ${value}) on conflict (key) do nothing`;
	for (const c of CATEGORIES) await sql`
      insert into categories (name, slug, description, image_url, display_order, published)
      values (${c.name}, ${c.slug}, ${c.description}, ${c.image_url}, ${c.display_order}, true)
      on conflict (slug) do nothing
    `;
	for (const m of MUKHI) {
		const faqs = JSON.stringify([
			{
				q: `What is ${m.name}?`,
				a: m.description
			},
			{
				q: "Are traditional associations proven?",
				a: "No. They belong to Himalayan Shaiva culture and later manuals. Nepbeads does not sell medical, financial or spiritual results."
			},
			{
				q: "How do I buy this mukhi?",
				a: "Open WhatsApp from this page or a product listing. We confirm current stock, size and photographs before you decide."
			}
		]);
		await sql`
      insert into mukhi_categories (
        slug, name, mukhi_number, tagline, description, traditional_associations,
        physical_characteristics, authenticity_info, deity, planet, hero_image_url,
        seo_title, seo_description, display_order, published, faq_json
      ) values (
        ${m.slug}, ${m.name}, ${m.mukhi_number}, ${m.tagline}, ${m.description},
        ${m.traditional_associations}, ${m.physical_characteristics}, ${m.authenticity_info},
        ${m.deity}, ${m.planet}, ${m.hero_image_url},
        ${m.name + " | NEPBEADS"},
        ${m.tagline + " Authentic Nepali Rudraksha from Nepbeads."},
        ${m.display_order}, true, ${faqs}
      )
      on conflict (slug) do nothing
    `;
	}
	const cats = await sql`select id, slug from categories`;
	const mukhis = await sql`select id, slug from mukhi_categories`;
	const catMap = Object.fromEntries(cats.map((c) => [c.slug, c.id]));
	const mukhiMap = Object.fromEntries(mukhis.map((m) => [m.slug, m.id]));
	for (const p of PRODUCTS) {
		const categoryId = catMap[p.category_slug] ?? null;
		const mukhiId = mukhiMap[p.mukhi_slug] ?? null;
		await sql`
      insert into products (
        name, slug, sku, category_id, mukhi_id, description, price, old_price, stock,
        featured, published, size_label, weight_label, origin, authenticity_info,
        display_order, seo_title, seo_description
      ) values (
        ${p.name}, ${p.slug}, ${p.sku}, ${categoryId}, ${mukhiId}, ${p.description},
        ${p.price}, ${p.old_price}, ${p.stock}, ${p.featured}, true,
        ${p.size_label}, ${p.weight_label}, ${p.origin}, ${p.authenticity_info},
        ${p.display_order}, ${p.name + " | NEPBEADS"}, ${p.description.slice(0, 160)}
      )
      on conflict (slug) do nothing
    `;
		const id = (await sql`select id from products where slug = ${p.slug}`)[0]?.id;
		if (id) {
			if (((await sql`select count(*)::int as n from product_images where product_id = ${id}`)[0]?.n ?? 0) === 0) {
				await sql`
          insert into product_images (product_id, url, alt, display_order)
          values (${id}, ${p.image}, ${p.name}, 0)
        `;
				await sql`
          insert into product_images (product_id, url, alt, display_order)
          values (${id}, ${"/images/himalaya.jpg"}, ${p.name + " in Himalayan context"}, 1)
        `;
			}
		}
	}
	for (const f of FAQS) await sql`
      insert into faqs (question, answer, category, display_order, published)
      values (${f.question}, ${f.answer}, ${f.category}, ${f.display_order}, true)
    `;
	for (const s of HOMEPAGE_SECTIONS) await sql`
      insert into homepage_sections (key, title, subtitle, body, media_url, cta_label, cta_href, enabled, display_order)
      values (${s.key}, ${s.title}, ${s.subtitle}, ${s.body}, ${s.media_url}, ${s.cta_label}, ${s.cta_href}, true, ${s.display_order})
      on conflict (key) do nothing
    `;
	for (const s of SEO_PAGES) await sql`
      insert into seo_metadata (path, title, description)
      values (${s.path}, ${s.title}, ${s.description})
      on conflict (path) do nothing
    `;
	for (const [url, filename, kind] of [
		[
			"/images/himalaya.jpg",
			"himalaya.jpg",
			"image"
		],
		[
			"/images/mountains.jpg",
			"mountains.jpg",
			"image"
		],
		[
			"/images/temple.jpg",
			"temple.jpg",
			"image"
		],
		[
			"/images/prayer-flags.jpg",
			"prayer-flags.jpg",
			"image"
		],
		[
			"/images/forest.jpg",
			"forest.jpg",
			"image"
		],
		[
			"/images/mala.jpg",
			"mala.jpg",
			"image"
		],
		[
			"/images/texture.jpg",
			"texture.jpg",
			"image"
		],
		[
			"/images/beads.jpg",
			"beads.jpg",
			"image"
		],
		[
			"/images/valley.jpg",
			"valley.jpg",
			"image"
		],
		[
			"/images/kathmandu.jpg",
			"kathmandu.jpg",
			"image"
		],
		[
			"/images/meditation.jpg",
			"meditation.jpg",
			"image"
		]
	]) await sql`
      insert into media (url, filename, mime_type, kind, alt)
      values (${url}, ${filename}, ${"image/jpeg"}, ${kind}, ${filename})
    `;
}
var PRODUCT_SELECT = `
  p.id, p.name, p.slug, p.sku, p.category_id, p.mukhi_id, p.description,
  p.price::text as price, p.old_price::text as old_price, p.stock, p.featured, p.published,
  p.size_label, p.weight_label, p.origin, p.authenticity_info, p.video_url,
  p.display_order, p.seo_title, p.seo_description,
  p.created_at::text as created_at, p.updated_at::text as updated_at,
  c.name as category_name, c.slug as category_slug,
  m.name as mukhi_name, m.slug as mukhi_slug
`;
async function loadSettings() {
	await ensureSeeded();
	const rows = await (await getSql())`select key, value from settings`;
	const map = {};
	for (const r of rows) map[r.key] = r.value;
	return map;
}
async function loadCategories(all = false) {
	await ensureSeeded();
	const sql = await getSql();
	if (all) return sql`select * from categories order by display_order, id`;
	return sql`select * from categories where published = true order by display_order, id`;
}
async function loadMukhi(all = false) {
	await ensureSeeded();
	const sql = await getSql();
	if (all) return sql`select * from mukhi_categories order by display_order, id`;
	return sql`select * from mukhi_categories where published = true order by display_order, id`;
}
async function loadMukhiBySlug(slug) {
	await ensureSeeded();
	return (await (await getSql())`select * from mukhi_categories where slug = ${slug} limit 1`)[0] ?? null;
}
async function attachMedia(products) {
	if (products.length === 0) return products;
	const sql = await getSql();
	const ids = products.map((p) => p.id);
	const placeholders = ids.map((_, i) => `$${i + 1}`).join(",");
	const images = await sql.query(`select * from product_images where product_id in (${placeholders}) order by display_order, id`, ids);
	const videos = await sql.query(`select * from product_videos where product_id in (${placeholders}) order by display_order, id`, ids);
	const byP = /* @__PURE__ */ new Map();
	const byV = /* @__PURE__ */ new Map();
	for (const img of images) {
		const list = byP.get(img.product_id) ?? [];
		list.push(img);
		byP.set(img.product_id, list);
	}
	for (const v of videos) {
		const list = byV.get(v.product_id) ?? [];
		list.push(v);
		byV.set(v.product_id, list);
	}
	return products.map((p) => ({
		...p,
		images: byP.get(p.id) ?? [],
		videos: byV.get(p.id) ?? []
	}));
}
async function loadProducts(opts = {}) {
	await ensureSeeded();
	const sql = await getSql();
	const publishedOnly = opts.publishedOnly !== false;
	const clauses = [];
	const params = [];
	let i = 1;
	if (publishedOnly) clauses.push("p.published = true");
	if (opts.featured) clauses.push("p.featured = true");
	if (opts.categorySlug) {
		clauses.push(`c.slug = $${i++}`);
		params.push(opts.categorySlug);
	}
	if (opts.mukhiSlug) {
		clauses.push(`m.slug = $${i++}`);
		params.push(opts.mukhiSlug);
	}
	if (opts.search) {
		clauses.push(`(p.name ilike $${i} or p.description ilike $${i} or p.sku ilike $${i})`);
		params.push(`%${opts.search}%`);
		i += 1;
	}
	const where = clauses.length ? `where ${clauses.join(" and ")}` : "";
	const limit = opts.limit ? `limit ${Number(opts.limit)}` : "";
	return attachMedia(await sql.query(`select ${PRODUCT_SELECT}
     from products p
     left join categories c on c.id = p.category_id
     left join mukhi_categories m on m.id = p.mukhi_id
     ${where}
     order by p.display_order, p.id
     ${limit}`, params));
}
async function loadProductBySlug(slug) {
	await ensureSeeded();
	const rows = await (await getSql()).query(`select ${PRODUCT_SELECT}
     from products p
     left join categories c on c.id = p.category_id
     left join mukhi_categories m on m.id = p.mukhi_id
     where p.slug = $1
     limit 1`, [slug]);
	if (!rows[0]) return null;
	const [withMedia] = await attachMedia(rows);
	return withMedia ?? null;
}
async function loadFaqs(all = false) {
	await ensureSeeded();
	const sql = await getSql();
	if (all) return sql`select * from faqs order by display_order, id`;
	return sql`select * from faqs where published = true order by display_order, id`;
}
async function loadSections() {
	await ensureSeeded();
	return (await getSql())`select * from homepage_sections order by display_order, id`;
}
async function loadSiteBundle() {
	const [settings, categories, mukhi, featured, faqs, sections] = await Promise.all([
		loadSettings(),
		loadCategories(),
		loadMukhi(),
		loadProducts({
			featured: true,
			limit: 8
		}),
		loadFaqs(),
		loadSections()
	]);
	return {
		settings,
		categories,
		mukhi,
		featured,
		faqs,
		sections
	};
}
async function loadRelated(product, limit = 4) {
	return attachMedia(await (await getSql()).query(`select ${PRODUCT_SELECT}
     from products p
     left join categories c on c.id = p.category_id
     left join mukhi_categories m on m.id = p.mukhi_id
     where p.published = true and p.id <> $1
       and (p.mukhi_id = $2 or p.category_id = $3)
     order by p.featured desc, p.display_order
     limit $4`, [
		product.id,
		product.mukhi_id,
		product.category_id,
		limit
	]));
}
var ForbiddenError = class extends Error {
	status = 403;
	constructor() {
		super("Forbidden");
		this.name = "ForbiddenError";
	}
};
async function requireAdmin(userId, email) {
	const sql = await getSql();
	await ensureSeeded();
	if (((await sql`select count(*)::int as n from admin_users`)[0]?.n ?? 0) === 0) {
		await sql`
      insert into admin_users (user_id, email, role)
      values (${userId}, ${email ?? null}, ${"owner"})
    `;
		await sql`
      insert into admin_activity (user_id, action, entity, detail)
      values (${userId}, ${"first-admin"}, ${"admin_users"}, ${"First administrator created"})
    `;
		return { role: "owner" };
	}
	const me = await sql`select role from admin_users where user_id = ${userId}`;
	if (!me[0]) throw new ForbiddenError();
	return { role: me[0].role };
}
async function logActivity(userId, action, entity, entityId, detail) {
	await (await getSql())`
    insert into admin_activity (user_id, action, entity, entity_id, detail)
    values (${userId}, ${action}, ${entity ?? null}, ${entityId ?? null}, ${detail ?? null})
  `;
}
var getSiteBundle_createServerFn_handler = createServerRpc({
	id: "a49eebe8f9647be9082ac71d0f5acea1ba530e3aeb8be1d3cd073615332b27a7",
	name: "getSiteBundle",
	filename: "src/lib/server/fns.ts"
}, (opts) => getSiteBundle.__executeServer(opts));
var getSiteBundle = createServerFn({ method: "GET" }).handler(getSiteBundle_createServerFn_handler, async () => {
	return loadSiteBundle();
});
var getSettingsFn_createServerFn_handler = createServerRpc({
	id: "29af915e796386ae9afb9813731406882eff662ab8e03707e47dc3645e5a7794",
	name: "getSettingsFn",
	filename: "src/lib/server/fns.ts"
}, (opts) => getSettingsFn.__executeServer(opts));
var getSettingsFn = createServerFn({ method: "GET" }).handler(getSettingsFn_createServerFn_handler, async () => {
	return loadSettings();
});
var getProductsFn_createServerFn_handler = createServerRpc({
	id: "b437004f9be2af8445b165ac3c311eb70ae8460e29b35276a0f90963d4530d7a",
	name: "getProductsFn",
	filename: "src/lib/server/fns.ts"
}, (opts) => getProductsFn.__executeServer(opts));
var getProductsFn = createServerFn({ method: "GET" }).validator(object({
	featured: boolean().optional(),
	categorySlug: string().optional(),
	mukhiSlug: string().optional(),
	search: string().optional(),
	limit: number().optional()
})).handler(getProductsFn_createServerFn_handler, async ({ data }) => loadProducts(data));
var getProductFn_createServerFn_handler = createServerRpc({
	id: "1d3f384b776082dfad0427a4573a2da6d76b8e38a842975a956e62af81b092b3",
	name: "getProductFn",
	filename: "src/lib/server/fns.ts"
}, (opts) => getProductFn.__executeServer(opts));
var getProductFn = createServerFn({ method: "GET" }).validator(object({ slug: string() })).handler(getProductFn_createServerFn_handler, async ({ data }) => {
	const product = await loadProductBySlug(data.slug);
	if (!product || !product.published) return {
		product: null,
		related: []
	};
	return {
		product,
		related: await loadRelated(product)
	};
});
var getMukhiPageFn_createServerFn_handler = createServerRpc({
	id: "7e98817b3aaad57bbff25bff87add6386b9c9b4b56053b14894ff2c147319024",
	name: "getMukhiPageFn",
	filename: "src/lib/server/fns.ts"
}, (opts) => getMukhiPageFn.__executeServer(opts));
var getMukhiPageFn = createServerFn({ method: "GET" }).validator(object({ slug: string() })).handler(getMukhiPageFn_createServerFn_handler, async ({ data }) => {
	const mukhi = await loadMukhiBySlug(data.slug);
	if (!mukhi || !mukhi.published) return {
		mukhi: null,
		products: []
	};
	return {
		mukhi,
		products: await loadProducts({ mukhiSlug: data.slug })
	};
});
var getMukhiIndexFn_createServerFn_handler = createServerRpc({
	id: "eb51779f16e1c5d7dec93a6a99125a6cc13e058c28b5cb395f4aa7a26384bc60",
	name: "getMukhiIndexFn",
	filename: "src/lib/server/fns.ts"
}, (opts) => getMukhiIndexFn.__executeServer(opts));
var getMukhiIndexFn = createServerFn({ method: "GET" }).handler(getMukhiIndexFn_createServerFn_handler, async () => {
	return loadMukhi();
});
var getCategoriesFn_createServerFn_handler = createServerRpc({
	id: "21c3f9e01751b9c0c08065f939fda80ea9ff10141c5c11e1aa9a0c767c897e28",
	name: "getCategoriesFn",
	filename: "src/lib/server/fns.ts"
}, (opts) => getCategoriesFn.__executeServer(opts));
var getCategoriesFn = createServerFn({ method: "GET" }).handler(getCategoriesFn_createServerFn_handler, async () => {
	return loadCategories();
});
var getFaqsFn_createServerFn_handler = createServerRpc({
	id: "f019ee5885eb73c50cf6a5aeaefc571238c0f131824bdd7743901e26b77ddf2d",
	name: "getFaqsFn",
	filename: "src/lib/server/fns.ts"
}, (opts) => getFaqsFn.__executeServer(opts));
var getFaqsFn = createServerFn({ method: "GET" }).handler(getFaqsFn_createServerFn_handler, async () => loadFaqs());
var getCollectionFn_createServerFn_handler = createServerRpc({
	id: "6c3345efb64d61b1ca21e21f77ebcbd470ab3c11de3dfc06a71280f39d52f4bd",
	name: "getCollectionFn",
	filename: "src/lib/server/fns.ts"
}, (opts) => getCollectionFn.__executeServer(opts));
var getCollectionFn = createServerFn({ method: "GET" }).validator(object({ slug: string() })).handler(getCollectionFn_createServerFn_handler, async ({ data }) => {
	const category = (await loadCategories()).find((c) => c.slug === data.slug) ?? null;
	return {
		category,
		products: category ? await loadProducts({ categorySlug: data.slug }) : []
	};
});
var searchProductsFn_createServerFn_handler = createServerRpc({
	id: "f1d3291d9463fb7092727f03c57b174efcae05f8f7022487e7a2ced574c944cb",
	name: "searchProductsFn",
	filename: "src/lib/server/fns.ts"
}, (opts) => searchProductsFn.__executeServer(opts));
var searchProductsFn = createServerFn({ method: "GET" }).validator(object({ q: string() })).handler(searchProductsFn_createServerFn_handler, async ({ data }) => {
	const q = data.q.trim();
	if (q.length < 2) return [];
	return loadProducts({
		search: q,
		limit: 24
	});
});
var submitContactFn_createServerFn_handler = createServerRpc({
	id: "68b2961b089815514bf1ab85bba858e3494edc80534e0ba33a9767b80b75ea10",
	name: "submitContactFn",
	filename: "src/lib/server/fns.ts"
}, (opts) => submitContactFn.__executeServer(opts));
var submitContactFn = createServerFn({ method: "POST" }).validator(object({
	name: string().min(2).max(120),
	email: string().email().max(200),
	phone: string().max(40).optional(),
	message: string().min(10).max(4e3),
	website: string().optional()
})).handler(submitContactFn_createServerFn_handler, async ({ data }) => {
	if (data.website) return { ok: true };
	await ensureSeeded();
	const sql = await getSql();
	const key = data.email.toLowerCase();
	const window = await sql`
      select count, window_start::text as window_start from contact_rate where key = ${key}
    `;
	const now = Date.now();
	if (window[0]) {
		const start = Date.parse(window[0].window_start);
		if (now - start < 6e5 && window[0].count >= 5) return {
			ok: false,
			error: "Please wait before sending another message."
		};
		if (now - start >= 6e5) await sql`update contact_rate set count = 1, window_start = now() where key = ${key}`;
		else await sql`update contact_rate set count = count + 1 where key = ${key}`;
	} else await sql`insert into contact_rate (key, count) values (${key}, 1)`;
	await sql`
      insert into contact_messages (name, email, phone, message)
      values (${data.name.trim()}, ${data.email.trim()}, ${data.phone?.trim() || null}, ${data.message.trim()})
    `;
	return { ok: true };
});
var getAdminMeFn_createServerFn_handler = createServerRpc({
	id: "cb29a1ee0abb5524480c311f378a33f766a3b7420f64ea7d95778f2e71b1e9ab",
	name: "getAdminMeFn",
	filename: "src/lib/server/fns.ts"
}, (opts) => getAdminMeFn.__executeServer(opts));
var getAdminMeFn = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(getAdminMeFn_createServerFn_handler, async ({ context }) => {
	try {
		const admin = await requireAdmin(context.userId);
		return {
			ok: true,
			userId: context.userId,
			role: admin.role
		};
	} catch (err) {
		if (err instanceof ForbiddenError) return {
			ok: false,
			userId: context.userId,
			role: null
		};
		throw err;
	}
});
var getAdminDashboardFn_createServerFn_handler = createServerRpc({
	id: "2a36365f69932697006721f39939cfa4c49994c268a32685bbde770401b6f71d",
	name: "getAdminDashboardFn",
	filename: "src/lib/server/fns.ts"
}, (opts) => getAdminDashboardFn.__executeServer(opts));
var getAdminDashboardFn = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(getAdminDashboardFn_createServerFn_handler, async ({ context }) => {
	await requireAdmin(context.userId);
	const sql = await getSql();
	const products = await sql`select count(*)::int as n from products`;
	const published = await sql`select count(*)::int as n from products where published = true`;
	const messages = await sql`select count(*)::int as n from contact_messages where read = false`;
	const media = await sql`select count(*)::int as n from media`;
	const low = await sql`select count(*)::int as n from products where stock <= 2`;
	return {
		products: products[0]?.n ?? 0,
		published: published[0]?.n ?? 0,
		unread: messages[0]?.n ?? 0,
		media: media[0]?.n ?? 0,
		lowStock: low[0]?.n ?? 0
	};
});
var adminListProductsFn_createServerFn_handler = createServerRpc({
	id: "7ad13956e2dbe0cd85a79e82d06b65b59c16e18aa22030be83c36d69d5d486f9",
	name: "adminListProductsFn",
	filename: "src/lib/server/fns.ts"
}, (opts) => adminListProductsFn.__executeServer(opts));
var adminListProductsFn = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(adminListProductsFn_createServerFn_handler, async ({ context }) => {
	await requireAdmin(context.userId);
	return loadProducts({ publishedOnly: false });
});
var adminSaveProductFn_createServerFn_handler = createServerRpc({
	id: "ccc6a4d3f9ec64a461ce216068158a91d50f5c1897c56cfda81de056eb67e3dc",
	name: "adminSaveProductFn",
	filename: "src/lib/server/fns.ts"
}, (opts) => adminSaveProductFn.__executeServer(opts));
var adminSaveProductFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(object({
	id: number().optional(),
	name: string().min(2),
	slug: string().min(2),
	sku: string().optional(),
	category_id: number().nullable().optional(),
	mukhi_id: number().nullable().optional(),
	description: string().optional(),
	price: number(),
	old_price: number().nullable().optional(),
	stock: number().int(),
	featured: boolean(),
	published: boolean(),
	size_label: string().optional(),
	weight_label: string().optional(),
	origin: string().optional(),
	authenticity_info: string().optional(),
	video_url: string().optional(),
	display_order: number().int().optional(),
	seo_title: string().optional(),
	seo_description: string().optional(),
	images: array(object({
		url: string(),
		alt: string().optional()
	})).optional()
})).handler(adminSaveProductFn_createServerFn_handler, async ({ context, data }) => {
	await requireAdmin(context.userId);
	const sql = await getSql();
	let id = data.id;
	if (id) await sql`
        update products set
          name = ${data.name}, slug = ${data.slug}, sku = ${data.sku || null},
          category_id = ${data.category_id ?? null}, mukhi_id = ${data.mukhi_id ?? null},
          description = ${data.description ?? null}, price = ${data.price},
          old_price = ${data.old_price ?? null}, stock = ${data.stock},
          featured = ${data.featured}, published = ${data.published},
          size_label = ${data.size_label ?? null}, weight_label = ${data.weight_label ?? null},
          origin = ${data.origin ?? null}, authenticity_info = ${data.authenticity_info ?? null},
          video_url = ${data.video_url || null}, display_order = ${data.display_order ?? 0},
          seo_title = ${data.seo_title ?? null}, seo_description = ${data.seo_description ?? null},
          updated_at = now()
        where id = ${id}
      `;
	else id = (await sql`
        insert into products (
          name, slug, sku, category_id, mukhi_id, description, price, old_price, stock,
          featured, published, size_label, weight_label, origin, authenticity_info,
          video_url, display_order, seo_title, seo_description
        ) values (
          ${data.name}, ${data.slug}, ${data.sku || null}, ${data.category_id ?? null},
          ${data.mukhi_id ?? null}, ${data.description ?? null}, ${data.price},
          ${data.old_price ?? null}, ${data.stock}, ${data.featured}, ${data.published},
          ${data.size_label ?? null}, ${data.weight_label ?? null}, ${data.origin ?? null},
          ${data.authenticity_info ?? null}, ${data.video_url || null}, ${data.display_order ?? 0},
          ${data.seo_title ?? null}, ${data.seo_description ?? null}
        ) returning id
      `)[0].id;
	if (data.images && id) {
		await sql`delete from product_images where product_id = ${id}`;
		let order = 0;
		for (const img of data.images) {
			if (!img.url) continue;
			await sql`
          insert into product_images (product_id, url, alt, display_order)
          values (${id}, ${img.url}, ${img.alt ?? data.name}, ${order++})
        `;
		}
	}
	await logActivity(context.userId, data.id ? "update" : "create", "product", String(id), data.name);
	return { id };
});
var adminDeleteProductFn_createServerFn_handler = createServerRpc({
	id: "65fdb2481970764687f8eea09f8f32c51e21009424f1bee969e389db9998ae8c",
	name: "adminDeleteProductFn",
	filename: "src/lib/server/fns.ts"
}, (opts) => adminDeleteProductFn.__executeServer(opts));
var adminDeleteProductFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(object({ id: number() })).handler(adminDeleteProductFn_createServerFn_handler, async ({ context, data }) => {
	await requireAdmin(context.userId);
	await (await getSql())`delete from products where id = ${data.id}`;
	await logActivity(context.userId, "delete", "product", String(data.id));
	return { ok: true };
});
var adminListMukhiFn_createServerFn_handler = createServerRpc({
	id: "d6028e4dcaad0b8208b0cac9f0049c3a6b91747a46d1e5ed2df56f474992cfdc",
	name: "adminListMukhiFn",
	filename: "src/lib/server/fns.ts"
}, (opts) => adminListMukhiFn.__executeServer(opts));
var adminListMukhiFn = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(adminListMukhiFn_createServerFn_handler, async ({ context }) => {
	await requireAdmin(context.userId);
	return loadMukhi(true);
});
var adminSaveMukhiFn_createServerFn_handler = createServerRpc({
	id: "11843bb959cee6130ec3cf2b70c5d5d3b1230b814f7e89492cc995919a666ca7",
	name: "adminSaveMukhiFn",
	filename: "src/lib/server/fns.ts"
}, (opts) => adminSaveMukhiFn.__executeServer(opts));
var adminSaveMukhiFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(object({
	id: number().optional(),
	slug: string().min(1),
	name: string().min(1),
	mukhi_number: number().nullable().optional(),
	tagline: string().optional(),
	description: string().optional(),
	traditional_associations: string().optional(),
	physical_characteristics: string().optional(),
	authenticity_info: string().optional(),
	deity: string().optional(),
	planet: string().optional(),
	hero_image_url: string().optional(),
	seo_title: string().optional(),
	seo_description: string().optional(),
	display_order: number().optional(),
	published: boolean(),
	faq_json: string().optional()
})).handler(adminSaveMukhiFn_createServerFn_handler, async ({ context, data }) => {
	await requireAdmin(context.userId);
	const sql = await getSql();
	if (data.id) {
		await sql`
        update mukhi_categories set
          slug = ${data.slug}, name = ${data.name}, mukhi_number = ${data.mukhi_number ?? null},
          tagline = ${data.tagline ?? null}, description = ${data.description ?? null},
          traditional_associations = ${data.traditional_associations ?? null},
          physical_characteristics = ${data.physical_characteristics ?? null},
          authenticity_info = ${data.authenticity_info ?? null},
          deity = ${data.deity ?? null}, planet = ${data.planet ?? null},
          hero_image_url = ${data.hero_image_url ?? null},
          seo_title = ${data.seo_title ?? null}, seo_description = ${data.seo_description ?? null},
          display_order = ${data.display_order ?? 0}, published = ${data.published},
          faq_json = ${data.faq_json ?? "[]"}
        where id = ${data.id}
      `;
		await logActivity(context.userId, "update", "mukhi", String(data.id), data.name);
		return { id: data.id };
	}
	const rows = await sql`
      insert into mukhi_categories (
        slug, name, mukhi_number, tagline, description, traditional_associations,
        physical_characteristics, authenticity_info, deity, planet, hero_image_url,
        seo_title, seo_description, display_order, published, faq_json
      ) values (
        ${data.slug}, ${data.name}, ${data.mukhi_number ?? null}, ${data.tagline ?? null},
        ${data.description ?? null}, ${data.traditional_associations ?? null},
        ${data.physical_characteristics ?? null}, ${data.authenticity_info ?? null},
        ${data.deity ?? null}, ${data.planet ?? null}, ${data.hero_image_url ?? null},
        ${data.seo_title ?? null}, ${data.seo_description ?? null}, ${data.display_order ?? 0},
        ${data.published}, ${data.faq_json ?? "[]"}
      ) returning id
    `;
	await logActivity(context.userId, "create", "mukhi", String(rows[0].id), data.name);
	return { id: rows[0].id };
});
var adminListCategoriesFn_createServerFn_handler = createServerRpc({
	id: "1d46d092e37f6bd5b7bad11c86a8981be2f59b8233901808e317a66bbd46aa83",
	name: "adminListCategoriesFn",
	filename: "src/lib/server/fns.ts"
}, (opts) => adminListCategoriesFn.__executeServer(opts));
var adminListCategoriesFn = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(adminListCategoriesFn_createServerFn_handler, async ({ context }) => {
	await requireAdmin(context.userId);
	return loadCategories(true);
});
var adminSaveCategoryFn_createServerFn_handler = createServerRpc({
	id: "4103a73376509af1515808aa1b0ce4f509a638092b65498211c1aad7b575efda",
	name: "adminSaveCategoryFn",
	filename: "src/lib/server/fns.ts"
}, (opts) => adminSaveCategoryFn.__executeServer(opts));
var adminSaveCategoryFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(object({
	id: number().optional(),
	name: string().min(1),
	slug: string().min(1),
	description: string().optional(),
	image_url: string().optional(),
	display_order: number().optional(),
	published: boolean()
})).handler(adminSaveCategoryFn_createServerFn_handler, async ({ context, data }) => {
	await requireAdmin(context.userId);
	const sql = await getSql();
	if (data.id) {
		await sql`
        update categories set name = ${data.name}, slug = ${data.slug},
          description = ${data.description ?? null}, image_url = ${data.image_url ?? null},
          display_order = ${data.display_order ?? 0}, published = ${data.published}
        where id = ${data.id}
      `;
		return { id: data.id };
	}
	const rows = await sql`
      insert into categories (name, slug, description, image_url, display_order, published)
      values (${data.name}, ${data.slug}, ${data.description ?? null}, ${data.image_url ?? null},
        ${data.display_order ?? 0}, ${data.published})
      returning id
    `;
	await logActivity(context.userId, "save", "category", String(rows[0].id), data.name);
	return { id: rows[0].id };
});
var adminListMediaFn_createServerFn_handler = createServerRpc({
	id: "5d57297da1b8fc157a2866e350b46f261fce8dc9f11442b0cb5d45e5fa8ed8e3",
	name: "adminListMediaFn",
	filename: "src/lib/server/fns.ts"
}, (opts) => adminListMediaFn.__executeServer(opts));
var adminListMediaFn = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(adminListMediaFn_createServerFn_handler, async ({ context }) => {
	await requireAdmin(context.userId);
	return (await getSql())`
      select id, url, filename, mime_type, size_bytes, kind, alt, created_by, created_at::text as created_at
      from media order by id desc
    `;
});
var adminAddMediaFn_createServerFn_handler = createServerRpc({
	id: "312dc958c7efae0b0b9b94df23fb36c301b076623877a933999b384716f50286",
	name: "adminAddMediaFn",
	filename: "src/lib/server/fns.ts"
}, (opts) => adminAddMediaFn.__executeServer(opts));
var adminAddMediaFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(object({
	url: string().min(1),
	filename: string().optional(),
	mime_type: string().optional(),
	size_bytes: number().optional(),
	kind: _enum(["image", "video"]),
	alt: string().optional()
})).handler(adminAddMediaFn_createServerFn_handler, async ({ context, data }) => {
	await requireAdmin(context.userId);
	if (data.url.startsWith("data:") && data.url.length > 18e5) return {
		ok: false,
		error: "File too large. Use a URL for large media."
	};
	if (data.mime_type && ![
		"image/jpeg",
		"image/png",
		"image/webp",
		"image/avif",
		"image/jpg",
		"video/mp4",
		"video/webm"
	].includes(data.mime_type) && !data.url.startsWith("http") && !data.url.startsWith("/")) return {
		ok: false,
		error: "Unsupported file type."
	};
	const rows = await (await getSql())`
      insert into media (url, filename, mime_type, size_bytes, kind, alt, created_by)
      values (${data.url}, ${data.filename ?? null}, ${data.mime_type ?? null},
        ${data.size_bytes ?? null}, ${data.kind}, ${data.alt ?? null}, ${context.userId})
      returning id
    `;
	await logActivity(context.userId, "create", "media", String(rows[0].id), data.filename);
	return {
		ok: true,
		id: rows[0].id
	};
});
var adminDeleteMediaFn_createServerFn_handler = createServerRpc({
	id: "83828cdef00f4ec623618f29eeabb865565ca7068b7f0f554b514fb657a8b60a",
	name: "adminDeleteMediaFn",
	filename: "src/lib/server/fns.ts"
}, (opts) => adminDeleteMediaFn.__executeServer(opts));
var adminDeleteMediaFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(object({ id: number() })).handler(adminDeleteMediaFn_createServerFn_handler, async ({ context, data }) => {
	await requireAdmin(context.userId);
	await (await getSql())`delete from media where id = ${data.id}`;
	await logActivity(context.userId, "delete", "media", String(data.id));
	return { ok: true };
});
var adminSaveSettingsFn_createServerFn_handler = createServerRpc({
	id: "ad7dbb771a50c9ab104befcead58b1d303ab42864f23f94e6f6284d1f713039c",
	name: "adminSaveSettingsFn",
	filename: "src/lib/server/fns.ts"
}, (opts) => adminSaveSettingsFn.__executeServer(opts));
var adminSaveSettingsFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((data) => data).handler(adminSaveSettingsFn_createServerFn_handler, async ({ context, data }) => {
	await requireAdmin(context.userId);
	const sql = await getSql();
	for (const [key, value] of Object.entries(data)) await sql`
        insert into settings (key, value, updated_at) values (${key}, ${value}, now())
        on conflict (key) do update set value = excluded.value, updated_at = now()
      `;
	await logActivity(context.userId, "update", "settings", void 0, Object.keys(data).join(","));
	return { ok: true };
});
var adminListFaqsFn_createServerFn_handler = createServerRpc({
	id: "30332d7eb2819966a6e1a63acf0ae696e7094c27a6e2532a7d43b65135b030bc",
	name: "adminListFaqsFn",
	filename: "src/lib/server/fns.ts"
}, (opts) => adminListFaqsFn.__executeServer(opts));
var adminListFaqsFn = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(adminListFaqsFn_createServerFn_handler, async ({ context }) => {
	await requireAdmin(context.userId);
	return loadFaqs(true);
});
var adminSaveFaqFn_createServerFn_handler = createServerRpc({
	id: "9e3efb4fd040131331eb5474da741aa390b02e3936033ad68c8aa1975b638029",
	name: "adminSaveFaqFn",
	filename: "src/lib/server/fns.ts"
}, (opts) => adminSaveFaqFn.__executeServer(opts));
var adminSaveFaqFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(object({
	id: number().optional(),
	question: string().min(4),
	answer: string().min(4),
	category: string().optional(),
	display_order: number().optional(),
	published: boolean()
})).handler(adminSaveFaqFn_createServerFn_handler, async ({ context, data }) => {
	await requireAdmin(context.userId);
	const sql = await getSql();
	if (data.id) {
		await sql`
        update faqs set question = ${data.question}, answer = ${data.answer},
          category = ${data.category ?? null}, display_order = ${data.display_order ?? 0},
          published = ${data.published}
        where id = ${data.id}
      `;
		return { id: data.id };
	}
	return { id: (await sql`
      insert into faqs (question, answer, category, display_order, published)
      values (${data.question}, ${data.answer}, ${data.category ?? null}, ${data.display_order ?? 0}, ${data.published})
      returning id
    `)[0].id };
});
var adminDeleteFaqFn_createServerFn_handler = createServerRpc({
	id: "851ff225aa4cea62167a5d48fd9253c3bca23da31c68facb7ebf8c8bd7f19c1b",
	name: "adminDeleteFaqFn",
	filename: "src/lib/server/fns.ts"
}, (opts) => adminDeleteFaqFn.__executeServer(opts));
var adminDeleteFaqFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(object({ id: number() })).handler(adminDeleteFaqFn_createServerFn_handler, async ({ context, data }) => {
	await requireAdmin(context.userId);
	await (await getSql())`delete from faqs where id = ${data.id}`;
	return { ok: true };
});
var adminListSectionsFn_createServerFn_handler = createServerRpc({
	id: "e30643226bb19b354248367fa66e67a5aeb28ee9d122de9c75b5a788d57ec3dd",
	name: "adminListSectionsFn",
	filename: "src/lib/server/fns.ts"
}, (opts) => adminListSectionsFn.__executeServer(opts));
var adminListSectionsFn = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(adminListSectionsFn_createServerFn_handler, async ({ context }) => {
	await requireAdmin(context.userId);
	return loadSections();
});
var adminSaveSectionFn_createServerFn_handler = createServerRpc({
	id: "d8978ee51a2f05bfebefb402bceaffbe1c5c243f4fb4fbe4c3984cb17d59af8e",
	name: "adminSaveSectionFn",
	filename: "src/lib/server/fns.ts"
}, (opts) => adminSaveSectionFn.__executeServer(opts));
var adminSaveSectionFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(object({
	id: number(),
	title: string().optional(),
	subtitle: string().optional(),
	body: string().optional(),
	media_url: string().optional(),
	cta_label: string().optional(),
	cta_href: string().optional(),
	enabled: boolean()
})).handler(adminSaveSectionFn_createServerFn_handler, async ({ context, data }) => {
	await requireAdmin(context.userId);
	await (await getSql())`
      update homepage_sections set
        title = ${data.title ?? null}, subtitle = ${data.subtitle ?? null},
        body = ${data.body ?? null}, media_url = ${data.media_url ?? null},
        cta_label = ${data.cta_label ?? null}, cta_href = ${data.cta_href ?? null},
        enabled = ${data.enabled}
      where id = ${data.id}
    `;
	await logActivity(context.userId, "update", "homepage", String(data.id));
	return { ok: true };
});
var adminListMessagesFn_createServerFn_handler = createServerRpc({
	id: "805e05c840253853528243b67f0f258544a054f7034735a70080a8c395a7dd83",
	name: "adminListMessagesFn",
	filename: "src/lib/server/fns.ts"
}, (opts) => adminListMessagesFn.__executeServer(opts));
var adminListMessagesFn = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(adminListMessagesFn_createServerFn_handler, async ({ context }) => {
	await requireAdmin(context.userId);
	return (await getSql())`
      select id, name, email, phone, message, read, created_at::text as created_at
      from contact_messages order by created_at desc
    `;
});
var adminMarkMessageFn_createServerFn_handler = createServerRpc({
	id: "93a21ffcfa4e676aac78e3a6ff300ed6a1e4b26591dbdabc395eb979b028fe05",
	name: "adminMarkMessageFn",
	filename: "src/lib/server/fns.ts"
}, (opts) => adminMarkMessageFn.__executeServer(opts));
var adminMarkMessageFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(object({
	id: number(),
	read: boolean()
})).handler(adminMarkMessageFn_createServerFn_handler, async ({ context, data }) => {
	await requireAdmin(context.userId);
	await (await getSql())`update contact_messages set read = ${data.read} where id = ${data.id}`;
	return { ok: true };
});
var adminDeleteMessageFn_createServerFn_handler = createServerRpc({
	id: "79446ab373e13816e1616bddc5a78642b0e87d20a56b10aad84a4d911b76e7f5",
	name: "adminDeleteMessageFn",
	filename: "src/lib/server/fns.ts"
}, (opts) => adminDeleteMessageFn.__executeServer(opts));
var adminDeleteMessageFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(object({ id: number() })).handler(adminDeleteMessageFn_createServerFn_handler, async ({ context, data }) => {
	await requireAdmin(context.userId);
	await (await getSql())`delete from contact_messages where id = ${data.id}`;
	return { ok: true };
});
var adminListReviewsFn_createServerFn_handler = createServerRpc({
	id: "64ac82d6c55f18d79e4bacf648056a1ffd41098f91f5a40217c50e4b6be7b787",
	name: "adminListReviewsFn",
	filename: "src/lib/server/fns.ts"
}, (opts) => adminListReviewsFn.__executeServer(opts));
var adminListReviewsFn = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(adminListReviewsFn_createServerFn_handler, async ({ context }) => {
	await requireAdmin(context.userId);
	return (await getSql())`
      select id, product_id, author_name, body, rating, published, created_at::text as created_at
      from reviews order by id desc
    `;
});
var adminSaveReviewFn_createServerFn_handler = createServerRpc({
	id: "467f7cf48e0b4217979fa0eea6c36fda13bbbc9495e9cd7e482c140982faf6fe",
	name: "adminSaveReviewFn",
	filename: "src/lib/server/fns.ts"
}, (opts) => adminSaveReviewFn.__executeServer(opts));
var adminSaveReviewFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(object({
	id: number().optional(),
	author_name: string().min(2),
	body: string().min(8),
	rating: number().min(1).max(5).optional(),
	product_id: number().nullable().optional(),
	published: boolean()
})).handler(adminSaveReviewFn_createServerFn_handler, async ({ context, data }) => {
	await requireAdmin(context.userId);
	const sql = await getSql();
	if (data.id) {
		await sql`
        update reviews set author_name = ${data.author_name}, body = ${data.body},
          rating = ${data.rating ?? null}, product_id = ${data.product_id ?? null},
          published = ${data.published}
        where id = ${data.id}
      `;
		return { id: data.id };
	}
	return { id: (await sql`
      insert into reviews (author_name, body, rating, product_id, published)
      values (${data.author_name}, ${data.body}, ${data.rating ?? null}, ${data.product_id ?? null}, ${data.published})
      returning id
    `)[0].id };
});
var adminListSeoFn_createServerFn_handler = createServerRpc({
	id: "9128746c37dca265dd2930b0bbfdad22d7d25f5b3fcf9b1caeefa7b8cbc0b0bb",
	name: "adminListSeoFn",
	filename: "src/lib/server/fns.ts"
}, (opts) => adminListSeoFn.__executeServer(opts));
var adminListSeoFn = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(adminListSeoFn_createServerFn_handler, async ({ context }) => {
	await requireAdmin(context.userId);
	return (await getSql())`select * from seo_metadata order by path`;
});
var adminSaveSeoFn_createServerFn_handler = createServerRpc({
	id: "5a976ac1b5ac804dd81e88795dc28d964a65dd691ea5ba8df50d7279b75a1cf5",
	name: "adminSaveSeoFn",
	filename: "src/lib/server/fns.ts"
}, (opts) => adminSaveSeoFn.__executeServer(opts));
var adminSaveSeoFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(object({
	path: string().min(1),
	title: string().optional(),
	description: string().optional(),
	og_image: string().optional()
})).handler(adminSaveSeoFn_createServerFn_handler, async ({ context, data }) => {
	await requireAdmin(context.userId);
	await (await getSql())`
      insert into seo_metadata (path, title, description, og_image)
      values (${data.path}, ${data.title ?? null}, ${data.description ?? null}, ${data.og_image ?? null})
      on conflict (path) do update set
        title = excluded.title, description = excluded.description, og_image = excluded.og_image
    `;
	return { ok: true };
});
var adminListUsersFn_createServerFn_handler = createServerRpc({
	id: "256207d72b1f638d17a0f02e6ffe8fde66e1ee0d80570a7483ed2f0491cc1f08",
	name: "adminListUsersFn",
	filename: "src/lib/server/fns.ts"
}, (opts) => adminListUsersFn.__executeServer(opts));
var adminListUsersFn = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(adminListUsersFn_createServerFn_handler, async ({ context }) => {
	await requireAdmin(context.userId);
	return (await getSql())`
      select user_id, email, role, created_at::text as created_at from admin_users order by created_at
    `;
});
var adminAddUserFn_createServerFn_handler = createServerRpc({
	id: "70e9d69fcfd85ba33f6c1352e4543ca371f416f1d920943939b588f4ef019ea3",
	name: "adminAddUserFn",
	filename: "src/lib/server/fns.ts"
}, (opts) => adminAddUserFn.__executeServer(opts));
var adminAddUserFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(object({
	user_id: string().min(1),
	email: string().optional(),
	role: string().optional()
})).handler(adminAddUserFn_createServerFn_handler, async ({ context, data }) => {
	if ((await requireAdmin(context.userId)).role !== "owner") throw new ForbiddenError();
	await (await getSql())`
      insert into admin_users (user_id, email, role)
      values (${data.user_id}, ${data.email ?? null}, ${data.role ?? "admin"})
      on conflict (user_id) do update set email = excluded.email, role = excluded.role
    `;
	return { ok: true };
});
var adminRemoveUserFn_createServerFn_handler = createServerRpc({
	id: "ddf50224ca8b8e6c1033a07fef042aab006a1d9b5d9ddc31cebdc32621317c1f",
	name: "adminRemoveUserFn",
	filename: "src/lib/server/fns.ts"
}, (opts) => adminRemoveUserFn.__executeServer(opts));
var adminRemoveUserFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator(object({ user_id: string() })).handler(adminRemoveUserFn_createServerFn_handler, async ({ context, data }) => {
	if ((await requireAdmin(context.userId)).role !== "owner") throw new ForbiddenError();
	if (data.user_id === context.userId) return {
		ok: false,
		error: "You cannot remove yourself."
	};
	await (await getSql())`delete from admin_users where user_id = ${data.user_id}`;
	return { ok: true };
});
var adminListActivityFn_createServerFn_handler = createServerRpc({
	id: "eac1d7d40ba42607594568bd5550e574f4dfe1dafc3bf92c689afc225968b0e6",
	name: "adminListActivityFn",
	filename: "src/lib/server/fns.ts"
}, (opts) => adminListActivityFn.__executeServer(opts));
var adminListActivityFn = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(adminListActivityFn_createServerFn_handler, async ({ context }) => {
	await requireAdmin(context.userId);
	return (await getSql())`
      select id, user_id, action, entity, entity_id, detail, created_at::text as created_at
      from admin_activity order by id desc limit 100
    `;
});
var getSitemapDataFn_createServerFn_handler = createServerRpc({
	id: "8cbc7522a1138930ef6f4016b68969afccff2609d3dddb66ed538621d497dc1d",
	name: "getSitemapDataFn",
	filename: "src/lib/server/fns.ts"
}, (opts) => getSitemapDataFn.__executeServer(opts));
var getSitemapDataFn = createServerFn({ method: "GET" }).handler(getSitemapDataFn_createServerFn_handler, async () => {
	const [products, mukhi, cats] = await Promise.all([
		loadProducts({ publishedOnly: true }),
		loadMukhi(),
		loadCategories()
	]);
	return {
		products: products.map((p) => p.slug),
		mukhi: mukhi.map((m) => m.slug),
		categories: cats.map((c) => c.slug)
	};
});
//#endregion
export { adminAddMediaFn_createServerFn_handler, adminAddUserFn_createServerFn_handler, adminDeleteFaqFn_createServerFn_handler, adminDeleteMediaFn_createServerFn_handler, adminDeleteMessageFn_createServerFn_handler, adminDeleteProductFn_createServerFn_handler, adminListActivityFn_createServerFn_handler, adminListCategoriesFn_createServerFn_handler, adminListFaqsFn_createServerFn_handler, adminListMediaFn_createServerFn_handler, adminListMessagesFn_createServerFn_handler, adminListMukhiFn_createServerFn_handler, adminListProductsFn_createServerFn_handler, adminListReviewsFn_createServerFn_handler, adminListSectionsFn_createServerFn_handler, adminListSeoFn_createServerFn_handler, adminListUsersFn_createServerFn_handler, adminMarkMessageFn_createServerFn_handler, adminRemoveUserFn_createServerFn_handler, adminSaveCategoryFn_createServerFn_handler, adminSaveFaqFn_createServerFn_handler, adminSaveMukhiFn_createServerFn_handler, adminSaveProductFn_createServerFn_handler, adminSaveReviewFn_createServerFn_handler, adminSaveSectionFn_createServerFn_handler, adminSaveSeoFn_createServerFn_handler, adminSaveSettingsFn_createServerFn_handler, getAdminDashboardFn_createServerFn_handler, getAdminMeFn_createServerFn_handler, getCategoriesFn_createServerFn_handler, getCollectionFn_createServerFn_handler, getFaqsFn_createServerFn_handler, getMukhiIndexFn_createServerFn_handler, getMukhiPageFn_createServerFn_handler, getProductFn_createServerFn_handler, getProductsFn_createServerFn_handler, getSettingsFn_createServerFn_handler, getSiteBundle_createServerFn_handler, getSitemapDataFn_createServerFn_handler, searchProductsFn_createServerFn_handler, submitContactFn_createServerFn_handler };
