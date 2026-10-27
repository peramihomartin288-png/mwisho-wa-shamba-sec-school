CREATE TABLE public.settings (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  school_name TEXT DEFAULT 'Mwisho wa Shamba Secondary School',
  motto TEXT DEFAULT 'Strive For Excel',
  hero_image_url TEXT,
  about_short TEXT,
  headmaster_message TEXT,
  headmaster_image_url TEXT,
  contact_phone TEXT,
  contact_email TEXT,
  contact_address TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

ALTER TABLE public.settings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read access for settings" ON public.settings FOR SELECT USING (true);
CREATE POLICY "Teachers can update settings" ON public.settings FOR UPDATE USING (auth.role() = 'authenticated');
