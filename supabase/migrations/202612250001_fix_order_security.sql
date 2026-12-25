-- Fix insecure order update policy: restrict updates to order owner only
drop policy "Service can update orders" on orders;

create policy "Owner can update own orders" on orders for update
  using (auth.uid() = user_id);
