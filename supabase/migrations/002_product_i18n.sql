-- Adds English translations for product title/description.
-- Run this once in the Supabase SQL editor, after supabase/migrations/001_phase1_status_audit_product_images.sql.
-- Safe to re-run: column adds are guarded, and the UPDATE below only
-- touches the four known series by slug (won't overwrite admin-entered
-- English text with something different — it sets the same content this
-- migration always sets).

alter table products
  add column if not exists title_en text,
  add column if not exists description_en text;

-- Backfill English copy for the four series already seeded by schema.sql,
-- matching the translations in data/products.ts (fallbackProducts).
update products set
  title_en = 'Demeter Collection',
  description_en = E'In Greek mythology, Demeter is the goddess of the earth, abundance, and the harvest.\nThe dots in this collection symbolize the seeds of abundance planted in the soil — each one an intention, a dream, a small step taken with courage.\nLike every seed entrusted to the earth, life teaches us patience too. Everything has its own time. Some seeds sprout right away, others take root quietly, in silence. But no effort nurtured with love and care ever goes unrewarded.\nThe Demeter Collection is designed to remind you to notice the abundance in your life, to keep planting new seeds, and to bring into the light the beauty that may have been quietly growing within you for a long time.'
where slug = 'demeter';

update products set
  title_en = 'Belen Hanım Collection',
  description_en = E'In Turkish mythology, Belen Hanım — also known as Pelen Ana — is told as the guardian of roads, mountain passes, and journeys.\nThe lines in this collection symbolize setting out on the road.\nSometimes we give up on our dreams before even taking the first step. Sometimes, because we can\'t find the courage, we never learn what a road might have brought us.\nThat is exactly the moment Belen Hanım whispers: "Set out with courage."\nPerhaps the most beautiful journeys aren\'t the ones whose destination you know, but the ones whose first step you dared to take.'
where slug = 'belen-hanim';

update products set
  title_en = 'Chakra Collection',
  description_en = E'For centuries, chakras have been described as the energy centers within our bodies. Each one represents a different color, a different emotion, another area of life.\nThis collection draws its inspiration from that ancient knowledge.\nEach color reminds us of another dimension of the bond we hold with ourselves — trusting, feeling, creating, loving, expressing ourselves, and trusting our intuition…\nPerhaps life reminds us of exactly what we need, sometimes through a person, sometimes through a sentence, and sometimes through a color.\nWhichever color catches your eye, maybe that\'s exactly where your story begins.'
where slug = 'cakra';

update products set
  title_en = 'Artemis Collection',
  description_en = E'When we look at nature, we come to understand humanity too. Animals are among the oldest symbols in this story. They remind us of courage, transformation, starting anew, trusting the flow, and so much more.\nNamed after Artemis, guardian of nature, wildlife, and animals, in this collection every animal was shaped into porcelain, inspired by the symbolic meaning it carries and its own distinct presence in nature.\nPerhaps, the moment it crosses your path, it quietly reminds you of exactly what you needed to hear that day.'
where slug = 'artemis';

update products set
  title_en = 'Gaia Collection',
  description_en = E'When we look at nature, we actually find pieces of ourselves in it.\nIn the tones of the earth, the opening of a flower, the shape of a leaf, the blue of the sea… The colors and forms of nature are among the oldest stories that have inspired us for centuries.\nNamed after Gaia — who in Greek mythology is regarded as the earth and nature itself — this collection was shaped into porcelain, inspired by nature\'s colors, its plants, and the small figures we come across within it.\nSometimes a flower, sometimes a leaf, sometimes just a color…\nSo that a small piece of nature might become a story that belongs to us.'
where slug = 'gaia';
