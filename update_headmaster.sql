UPDATE public.settings 
SET 
  headmaster_name = 'Mayombo Charles Lutego',
  about_short = 'Karibu kwenye tovuti rasmi ya Shule ya Sekondari Mwisho wa Shamba (S.3375), iliyopo Mombo, Korogwe Vijijini, Mkoa wa Tanga. Tovuti hii imeundwa kurahisisha mawasiliano kati ya shule, wazazi, na wanafunzi, pamoja na kutoa huduma mbalimbali kama vile kuangalia matokeo, kupakua notes, na kufuatilia matangazo ya shule.'
WHERE school_name IS NOT NULL;
