-- 1. Unda table ya ujumbe
CREATE TABLE IF NOT EXISTS public.messages (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  message TEXT NOT NULL,
  is_read BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. Ruhusu mtu yeyote (mgeni) kutuma ujumbe (INSERT pekee)
ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can insert messages" ON public.messages FOR INSERT WITH CHECK (true);

-- 3. Ruhusu walimu walioingia kuona ujumbe (SELECT)
CREATE POLICY "Teachers can read messages" ON public.messages FOR SELECT USING (auth.role() = 'authenticated');

-- 4. Weka namba ya simu na anwani kwenye settings
UPDATE public.settings 
SET 
  contact_phone = '+255 712 345 678', 
  contact_address = 'Mombo, Korogwe Vijijini, Mkoa wa Tanga'
WHERE school_name IS NOT NULL;
