-- ============================================================================
-- SAKURA FLASH — KỊCH BẢN KHỞI TẠO DATABASE & BẢO MẬT RLS TRÊN SUPABASE
-- Cách chạy: Mở Supabase Dashboard -> SQL Editor -> New Query -> Dán toàn bộ
-- nội dung file này vào và bấm nút "Run" (Ctrl + Enter).
-- ============================================================================

-- 1. Cấp quyền truy cập schema public cho Data API
grant usage on schema public to anon, authenticated;

-- 2. Bảng PROFILES: Lưu thông tin hiển thị & điểm XP cho Bảng xếp hạng công khai
create table if not exists public.profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null default 'Học viên Sakura',
  avatar text not null default 'sakura' check (avatar in ('sakura', 'sasuke', 'duo')),
  total_xp integer not null default 0 check (total_xp >= 0),
  mastered_count integer not null default 0 check (mastered_count >= 0),
  best_streak integer not null default 0 check (best_streak >= 0),
  updated_at timestamptz not null default now()
);

-- Tạo Index giảm thời gian truy vấn Top XP trên Bảng xếp hạng
create index if not exists idx_profiles_total_xp_desc
  on public.profiles (total_xp desc, updated_at asc);

-- 3. Bảng STUDY_STATES: Lưu riêng tư 100% tiến trình chi tiết, thẻ tự thêm & bài nháp của từng người
create table if not exists public.study_states (
  user_id uuid primary key references auth.users(id) on delete cascade,
  state jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- 4. Cấp quyền thao tác bảng qua Supabase Data API (kết hợp RLS bên dưới để khóa theo chủ sở hữu)
grant select on public.profiles to anon, authenticated;
grant insert, update, delete on public.profiles to authenticated;

grant select, insert, update, delete on public.study_states to authenticated;

-- 5. Bật Row-Level Security (RLS) bắt buộc trên cả 2 bảng
alter table public.profiles enable row level security;
alter table public.study_states enable row level security;

-- Xóa policy cũ nếu bạn chạy lại script nhiều lần
drop policy if exists "profiles_select_public" on public.profiles;
drop policy if exists "profiles_insert_own" on public.profiles;
drop policy if exists "profiles_update_own" on public.profiles;

drop policy if exists "study_states_select_own" on public.study_states;
drop policy if exists "study_states_insert_own" on public.study_states;
drop policy if exists "study_states_update_own" on public.study_states;

-- Policy cho PROFILES: Ai cũng xem được Bảng xếp hạng, nhưng chỉ chính chủ mới được thêm/sửa điểm của mình
create policy "profiles_select_public"
  on public.profiles for select
  to anon, authenticated
  using ( true );

create policy "profiles_insert_own"
  on public.profiles for insert
  to authenticated
  with check ( (select auth.uid()) = user_id );

create policy "profiles_update_own"
  on public.profiles for update
  to authenticated
  using ( (select auth.uid()) = user_id )
  with check ( (select auth.uid()) = user_id );

-- Policy cho STUDY_STATES: Bảo mật tuyệt đối — chỉ chính chủ tài khoản mới đọc & ghi được tiến trình chi tiết của mình
create policy "study_states_select_own"
  on public.study_states for select
  to authenticated
  using ( (select auth.uid()) = user_id );

create policy "study_states_insert_own"
  on public.study_states for insert
  to authenticated
  with check ( (select auth.uid()) = user_id );

create policy "study_states_update_own"
  on public.study_states for update
  to authenticated
  using ( (select auth.uid()) = user_id )
  with check ( (select auth.uid()) = user_id );
