-- 1. Ongeza nafasi kwenye column ya division (Kutoka 5 kwenda 20)
ALTER TABLE public.results_necta ALTER COLUMN division TYPE VARCHAR(20);

-- 2. Hakikisha Primary Key inaruhusu mwaka tofauti (Kama ilikuwa inakataza)
-- Hii inafuta Primary Key ya zamani kisha inaweka mpya (exam_number, year)
ALTER TABLE public.results_necta DROP CONSTRAINT IF EXISTS results_necta_pkey;
ALTER TABLE public.results_necta ADD PRIMARY KEY (exam_number, year);

-- 3. Fanya hivyo hivyo kwa table ya exam_centres
ALTER TABLE public.exam_centres DROP CONSTRAINT IF EXISTS exam_centres_pkey;
ALTER TABLE public.exam_centres ADD PRIMARY KEY (school_number, year);
