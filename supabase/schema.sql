-- Run this once in the Supabase SQL editor (Project -> SQL Editor -> New query).

create extension if not exists "pgcrypto";

create table if not exists products (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  description text not null,
  category text not null default 'collection' check (category in ('featured', 'collection')),
  image_url text not null,
  sort_order bigint not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- RLS is enabled with no policies: the app only ever talks to this table
-- through the Supabase service-role key from trusted server code, which
-- bypasses RLS. This just makes sure the anon/public API key (if one is
-- ever created for this project) can't read or write the table.
alter table products enable row level security;

-- Seed data matching the four product series already on the site.
-- Safe to re-run: it skips rows whose slug already exists.
insert into products (slug, title, description, category, image_url, sort_order)
values
  (
    'demeter',
    'Demeter Serisi',
    E'Yunan mitolojisinde Demeter; toprağın, bereketin ve hasadın tanrıçasıdır.\nBu serideki noktalar, toprağa bırakılan bereket tohumlarını simgeliyor. Her biri bir niyeti, bir hayali, cesaretle atılan küçük bir adımı temsil ediyor.\nToprağa bırakılan her tohum gibi, hayat da bize sabrı öğretir. Her şeyin kendi zamanı vardır. Bazı tohumlar hemen filizlenir, bazıları ise sessizce kök salar. Ama sevgiyle ve özenle beslenen hiçbir emek karşılıksız kalmaz.\nDemeter Serisi; hayatınızdaki bereketi fark etmenizi, yeni tohumlar ekmekten vazgeçmemenizi ve belki de uzun zamandır içinizde sessizce büyüyen güzellikleri gün ışığına çıkarmanızı hatırlatmak için tasarlandı.',
    'collection',
    '/images/hero/demeter/WhatsApp Image 2026-08-29 at 09.49.43.jpeg',
    0
  ),
  (
    'belen-hanim',
    'Belen Hanım Serisi',
    E'Türk mitolojisinde Pelen Ana olarak da anılan Belen Hanım, yolların, geçitlerin ve yolculukların koruyucusu olarak anlatılır.\nBu serideki çizgiler, yola çıkmayı simgeliyor.\nBazen daha ilk adımı atmadan vazgeçeriz hayallerimizden. Bazen de cesaret edemediğimiz için, bir yolun bize neler getirebileceğini hiç öğrenemeyiz.\nİşte tam o anda fısıldar Belen Hanım: "Cesaretle çık yola."\nBelki de en güzel yolculuklar; nereye varacağını bildiklerin değil, ilk adımı cesaretle attıklarındır.',
    'collection',
    '/images/hero/belenhanım/WhatsApp Image 2026-08-29 at 09.48.53.jpeg',
    1
  ),
  (
    'cakra',
    'Çakra Serisi',
    E'Yüzyıllardır çakralar, bedenimizdeki enerji merkezleri olarak anlatılır. Her biri farklı bir rengi, farklı bir duyguyu ve yaşamın başka bir alanını temsil eder.\nBu seri, bu kadim bilgiden ilham aldı.\nHer renk, kendimizle kurduğumuz bağın başka bir yönünü hatırlatıyor. Güvenmeyi, hissetmeyi, üretmeyi, sevmeyi, kendimizi ifade etmeyi ve sezgilerimize güvenmeyi…\nBelki de hayat, tam ihtiyacımız olanı bize bazen bir insanla, bazen bir cümleyle, bazen de bir renkle hatırlatıyordur.\nHangi renk sana göz kırpıyorsa, belki de hikâyen tam da oradan başlıyordur.',
    'collection',
    '/images/hero/çakra/WhatsApp Image 2026-08-29 at 09.48.07.jpeg',
    2
  ),
  (
    'artemis',
    'Artemis Serisi',
    E'Doğaya baktığımızda insanlığı da anlarız aslında. Hayvanlar da bu hikâyenin en eski sembollerinden biri. Cesareti, dönüşümü, yeniden başlamayı, akışa güvenmeyi ve daha nice şeyi hatırlatırlar bize.\nAdını doğanın, yaban hayatının ve hayvanların koruyucusu Artemis\'ten alan bu seride her hayvan, taşıdığı sembolik anlamdan ve doğadaki kendine özgü hâlinden ilhamla porselene dönüştü.\nBelki karşımıza çıktığı anda, tam da o gün duymaya ihtiyacımız olan şeyi sessizce hatırlatsın diye.',
    'collection',
    '/images/hero/artemis/WhatsApp Image 2026-08-29 at 10.30.30.jpeg',
    3
  ),
  (
    'gaia',
    'Gaia Serisi',
    E'Doğaya baktığımızda kendimizden bir şeyler buluruz aslında.\nToprağın tonlarında, bir çiçeğin açışında, yaprakların biçiminde, denizin mavisinde… Doğanın renkleri ve şekilleri, yüzyıllardır bize ilham veren en eski hikâyelerden biri.\nAdını, Yunan mitolojisinde yeryüzünün ve doğanın kendisi olarak kabul edilen Gaia\'dan alan bu seri; doğanın renklerinden, bitkilerinden ve onun içinde karşılaştığımız küçük figürlerden ilhamla porselene dönüştü.\nBazen bir çiçek, bazen bir yaprak, bazen yalnızca bir renk…\nDoğadan küçük bir parça, bize ait bir hikâyeye dönüşsün diye.',
    'collection',
    '/images/hero/gaia/WhatsApp Image 2026-08-30 at 11.04.54.jpeg',
    4
  )
on conflict (slug) do nothing;
