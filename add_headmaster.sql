ALTER TABLE public.settings 
ADD COLUMN IF NOT EXISTS headmaster_name TEXT,
ADD COLUMN IF NOT EXISTS headmaster_message TEXT,
ADD COLUMN IF NOT EXISTS headmaster_image TEXT;
