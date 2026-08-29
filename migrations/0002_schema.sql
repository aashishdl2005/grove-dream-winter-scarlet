-- NEPBEADS catalog, CMS, and contact schema (unowned public catalog)

create table if not exists settings (
  key text primary key,
  value text not null,
  updated_at timestamptz not null default now()
);

create table if not exists admin_users (
  user_id text primary key,
  email text,
  role text not null default 'admin',
  created_at timestamptz not null default now()
);

create table if not exists categories (
  id serial primary key,
  name text not null,
  slug text not null unique,
  description text,
  image_url text,
  display_order int not null default 0,
  published boolean not null default true
);

create table if not exists mukhi_categories (
  id serial primary key,
  slug text not null unique,
  name text not null,
  mukhi_number int,
  tagline text,
  description text,
  traditional_associations text,
  physical_characteristics text,
  authenticity_info text,
  deity text,
  planet text,
  hero_image_url text,
  seo_title text,
  seo_description text,
  display_order int not null default 0,
  published boolean not null default true,
  faq_json text not null default '[]'
);

create table if not exists products (
  id serial primary key,
  name text not null,
  slug text not null unique,
  sku text unique,
  category_id int references categories(id) on delete set null,
  mukhi_id int references mukhi_categories(id) on delete set null,
  description text,
  price numeric not null default 0,
  old_price numeric,
  stock int not null default 0,
  featured boolean not null default false,
  published boolean not null default true,
  size_label text,
  weight_label text,
  origin text,
  authenticity_info text,
  video_url text,
  display_order int not null default 0,
  seo_title text,
  seo_description text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists product_images (
  id serial primary key,
  product_id int not null references products(id) on delete cascade,
  url text not null,
  alt text,
  display_order int not null default 0
);

create table if not exists product_videos (
  id serial primary key,
  product_id int not null references products(id) on delete cascade,
  url text not null,
  poster_url text,
  display_order int not null default 0
);

create table if not exists media (
  id serial primary key,
  url text not null,
  filename text,
  mime_type text,
  size_bytes int,
  kind text not null default 'image',
  alt text,
  created_by text,
  created_at timestamptz not null default now()
);

create table if not exists homepage_sections (
  id serial primary key,
  key text not null unique,
  title text,
  subtitle text,
  body text,
  media_url text,
  cta_label text,
  cta_href text,
  enabled boolean not null default true,
  display_order int not null default 0,
  extra_json text not null default '{}'
);

create table if not exists faqs (
  id serial primary key,
  question text not null,
  answer text not null,
  category text,
  display_order int not null default 0,
  published boolean not null default true
);

create table if not exists reviews (
  id serial primary key,
  product_id int references products(id) on delete set null,
  author_name text not null,
  body text not null,
  rating int,
  published boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists contact_messages (
  id serial primary key,
  name text not null,
  email text not null,
  phone text,
  message text not null,
  read boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists admin_activity (
  id serial primary key,
  user_id text not null,
  action text not null,
  entity text,
  entity_id text,
  detail text,
  created_at timestamptz not null default now()
);

create table if not exists seo_metadata (
  id serial primary key,
  path text not null unique,
  title text,
  description text,
  og_image text
);

create table if not exists contact_rate (
  key text primary key,
  window_start timestamptz not null default now(),
  count int not null default 0
);

create index if not exists products_published_idx on products (published, featured, display_order);
create index if not exists products_slug_idx on products (slug);
create index if not exists products_mukhi_idx on products (mukhi_id);
create index if not exists products_category_idx on products (category_id);
create index if not exists mukhi_slug_idx on mukhi_categories (slug);
create index if not exists contact_messages_created_idx on contact_messages (created_at desc);
create index if not exists admin_activity_created_idx on admin_activity (created_at desc);
