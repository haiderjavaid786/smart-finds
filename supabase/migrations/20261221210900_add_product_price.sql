alter table public.products
  add column if not exists price numeric(10,2) check (price is null or price >= 0),
  add column if not exists currency text not null default 'USD';

update public.products
set price = 199.99,
    currency = 'USD',
    description = 'Share two HDMI monitors, a keyboard and mouse between two PCs, or use both monitors with one PC. Supports up to 4K60Hz, with EDID emulation in Display Mode 1. Each PC needs two HDMI video outputs plus USB; a two-monitor setup also requires two additional HDMI cables.'
where slug = 'tesmart-hks202-e23-dual-monitor-kvm-switch';
