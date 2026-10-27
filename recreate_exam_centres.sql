-- Futa table ya zamani
DROP TABLE IF EXISTS public.exam_centres;

-- Unda table mpya inayoruhusu shule moja kuwa na miaka tofauti
CREATE TABLE public.exam_centres (
    school_number VARCHAR(20),
    year VARCHAR(4),
    region VARCHAR(50),
    total_passed INTEGER,
    centre_gpa VARCHAR(100),
    div_1 INTEGER,
    div_2 INTEGER,
    div_3 INTEGER,
    div_4 INTEGER,
    div_0 INTEGER,
    PRIMARY KEY (school_number, year) -- Hapa ndipo tunaruhusu mwaka tofauti
);

-- Zima usalama ili mfumo uweze kusoma
ALTER TABLE public.exam_centres ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read access for exam_centres" ON public.exam_centres FOR SELECT USING (true);
