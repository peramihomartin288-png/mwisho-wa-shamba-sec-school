UPDATE public.settings 
SET 
  about_short = 'Shule ipo katika mkoa wa Tanga, wilaya ya Korogwe vijijini, kata ya Mombo. Namba ya shule ni S.3375.',
  contact_address = 'Tanga, Korogwe Vijijini, Mombo'
WHERE school_name IS NOT NULL;
