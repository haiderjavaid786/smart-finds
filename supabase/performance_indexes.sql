-- Add a covering index for the saved_products.product_id foreign key.
-- This is additive and safe to apply independently after review.
create index if not exists saved_products_product_id_idx
  on public.saved_products (product_id);
