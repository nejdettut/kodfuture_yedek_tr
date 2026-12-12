-- Yeni kayıt bildirimi: iki tabloya satır eklenince Edge Function'ı pg_net ile çağırır.
-- DİKKAT: Bu dosya UYGULANMAMIŞTIR. Uygulamadan önce aşağıdaki YER TUTUCUYU (<WEBHOOK_SECRET>) değiştir
-- (gerçek gizli değeri git'e COMMİT ETME; SQL Editor'de değiştirip çalıştır):
--   <WEBHOOK_SECRET>   -> Edge Function'daki WEBHOOK_SECRET ile AYNI uzun rastgele değer
-- Kapatmak için dosyanın sonundaki "GERİ ALMA" bölümüne bak.

create extension if not exists pg_net with schema extensions;

create or replace function public.yeni_kayit_bildirim()
returns trigger
language plpgsql
security definer
set search_path = public, extensions
as $$
begin
  -- Bildirim başarısız olsa bile kullanıcının kaydı ASLA engellenmez.
  begin
    perform net.http_post(
      url     := 'https://tzicmfqpqxrrbcljepvu.supabase.co/functions/v1/yeni-kayit-bildirim',
      headers := jsonb_build_object(
                   'Content-Type', 'application/json',
                   'x-webhook-secret', '<WEBHOOK_SECRET>'
                 ),
      body    := jsonb_build_object(
                   'type', 'INSERT',
                   'schema', tg_table_schema,
                   'table', tg_table_name,
                   'record', to_jsonb(new)
                 )
    );
  exception when others then
    null;
  end;
  return new;
end;
$$;

-- Tetikleyici fonksiyonu API üzerinden çağrılamasın.
revoke all on function public.yeni_kayit_bildirim() from public, anon, authenticated;

drop trigger if exists bekleme_listesi_bildirim on public.bekleme_listesi;
create trigger bekleme_listesi_bildirim
  after insert on public.bekleme_listesi
  for each row execute function public.yeni_kayit_bildirim();

drop trigger if exists ders_geri_bildirim_bildirim on public.ders_geri_bildirim;
create trigger ders_geri_bildirim_bildirim
  after insert on public.ders_geri_bildirim
  for each row execute function public.yeni_kayit_bildirim();

-- GERİ ALMA (bildirimi kapatmak için; kayıtlara dokunmaz):
--   drop trigger if exists bekleme_listesi_bildirim on public.bekleme_listesi;
--   drop trigger if exists ders_geri_bildirim_bildirim on public.ders_geri_bildirim;
--   drop function if exists public.yeni_kayit_bildirim();
