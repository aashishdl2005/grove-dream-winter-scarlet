export type SettingMap = Record<string, string>;

export type Category = {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  image_url: string | null;
  display_order: number;
  published: boolean;
};

export type Mukhi = {
  id: number;
  slug: string;
  name: string;
  mukhi_number: number | null;
  tagline: string | null;
  description: string | null;
  traditional_associations: string | null;
  physical_characteristics: string | null;
  authenticity_info: string | null;
  deity: string | null;
  planet: string | null;
  hero_image_url: string | null;
  seo_title: string | null;
  seo_description: string | null;
  display_order: number;
  published: boolean;
  faq_json: string;
};

export type ProductImage = {
  id: number;
  product_id: number;
  url: string;
  alt: string | null;
  display_order: number;
};

export type ProductVideo = {
  id: number;
  product_id: number;
  url: string;
  poster_url: string | null;
  display_order: number;
};

export type Product = {
  id: number;
  name: string;
  slug: string;
  sku: string | null;
  category_id: number | null;
  mukhi_id: number | null;
  description: string | null;
  price: string;
  old_price: string | null;
  stock: number;
  featured: boolean;
  published: boolean;
  size_label: string | null;
  weight_label: string | null;
  origin: string | null;
  authenticity_info: string | null;
  video_url: string | null;
  display_order: number;
  seo_title: string | null;
  seo_description: string | null;
  created_at: string;
  updated_at: string;
  category_name?: string | null;
  category_slug?: string | null;
  mukhi_name?: string | null;
  mukhi_slug?: string | null;
  images?: ProductImage[];
  videos?: ProductVideo[];
};

export type Faq = {
  id: number;
  question: string;
  answer: string;
  category: string | null;
  display_order: number;
  published: boolean;
};

export type HomepageSection = {
  id: number;
  key: string;
  title: string | null;
  subtitle: string | null;
  body: string | null;
  media_url: string | null;
  cta_label: string | null;
  cta_href: string | null;
  enabled: boolean;
  display_order: number;
  extra_json: string;
};

export type MediaItem = {
  id: number;
  url: string;
  filename: string | null;
  mime_type: string | null;
  size_bytes: number | null;
  kind: string;
  alt: string | null;
  created_by: string | null;
  created_at: string;
};

export type ContactMessage = {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  message: string;
  read: boolean;
  created_at: string;
};

export type Review = {
  id: number;
  product_id: number | null;
  author_name: string;
  body: string;
  rating: number | null;
  published: boolean;
  created_at: string;
};

export type SeoRow = {
  id: number;
  path: string;
  title: string | null;
  description: string | null;
  og_image: string | null;
};

export type AdminUserRow = {
  user_id: string;
  email: string | null;
  role: string;
  created_at: string;
};

export type ActivityRow = {
  id: number;
  user_id: string;
  action: string;
  entity: string | null;
  entity_id: string | null;
  detail: string | null;
  created_at: string;
};

export type SiteBundle = {
  settings: SettingMap;
  categories: Category[];
  mukhi: Mukhi[];
  featured: Product[];
  faqs: Faq[];
  sections: HomepageSection[];
};
