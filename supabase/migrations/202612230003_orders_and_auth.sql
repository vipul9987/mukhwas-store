-- Addresses table
create table addresses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  full_name text not null check (length(trim(full_name)) >= 2),
  phone text not null check (phone ~ '^\+?[0-9]{10,15}$'),
  line1 text not null check (length(trim(line1)) >= 3),
  line2 text,
  city text not null check (length(trim(city)) >= 2),
  state text not null check (length(trim(state)) >= 2),
  pincode text not null check (pincode ~ '^[0-9]{6}$'),
  is_default boolean not null default false,
  created_at timestamptz not null default now()
);

alter table addresses enable row level security;
create index idx_addresses_user on addresses(user_id);

create policy "Users can read own addresses" on addresses for select using (auth.uid() = user_id);
create policy "Users can insert own addresses" on addresses for insert with check (auth.uid() = user_id);
create policy "Users can update own addresses" on addresses for update using (auth.uid() = user_id);
create policy "Users can delete own addresses" on addresses for delete using (auth.uid() = user_id);

-- Orders table
create table orders (
  id uuid primary key default gen_random_uuid(),
  order_number text unique not null,
  user_id uuid references auth.users(id) on delete set null,
  email text not null check (email ~* '^[^\s@]+@[^\s@]+\.[^\s@]+$'),
  status text not null default 'pending' check (status in ('pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled')),
  payment_method text not null check (payment_method in ('razorpay', 'cod')),
  payment_status text not null default 'pending' check (payment_status in ('pending', 'paid', 'failed', 'refunded')),
  razorpay_order_id text,
  razorpay_payment_id text,
  shipping_address jsonb not null,
  subtotal integer not null check (subtotal >= 0),
  shipping_fee integer not null default 0 check (shipping_fee >= 0),
  total integer not null check (total >= 0),
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table orders enable row level security;
create index idx_orders_user on orders(user_id);
create index idx_orders_number on orders(order_number);

create policy "Users can read own orders" on orders for select using (auth.uid() = user_id);
create policy "Anyone can insert orders" on orders for insert with check (true);
create policy "Service can update orders" on orders for update using (true);

-- Order items table
create table order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references orders(id) on delete cascade,
  product_id text not null,
  product_name text not null,
  variant_id text not null,
  variant_label text not null,
  quantity integer not null check (quantity >= 1),
  unit_price integer not null check (unit_price >= 0),
  total integer not null check (total >= 0)
);

alter table order_items enable row level security;
create index idx_order_items_order on order_items(order_id);

create policy "Users can read own order items" on order_items for select
  using (exists (select 1 from orders where orders.id = order_items.order_id and orders.user_id = auth.uid()));
create policy "Anyone can insert order items" on order_items for insert with check (true);

-- Contact messages table
create table contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null check (length(trim(name)) >= 2),
  email text not null check (email ~* '^[^\s@]+@[^\s@]+\.[^\s@]+$'),
  subject text not null,
  message text not null check (length(trim(message)) >= 10),
  created_at timestamptz not null default now()
);

alter table contact_messages enable row level security;
create policy "Anyone can insert contact messages" on contact_messages for insert with check (true);

-- Auto-update updated_at on orders
create or replace function update_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger orders_updated_at before update on orders
  for each row execute function update_updated_at();
