-- Futa table za zamani kwanza (Ili kuanza safi)
DROP TABLE IF EXISTS public.results_necta;
DROP TABLE IF EXISTS public.exam_centres;

-- 1. TABLE YA TAKWIMU ZA SHULE (Exam Centres)
-- Primary key ni school_number pamoja na year, hivyo shule moja inaweza kuwa na miaka tofauti.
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
    PRIMARY KEY (school_number, year)
);

-- 2. TABLE YA MATOKEO YA WANAFUNZI (Results Necta)
-- Primary key ni exam_number pamoja na year, hivyo namba inaweza kurudiwa mwaka tofauti.
CREATE TABLE public.results_necta (
    exam_number VARCHAR(20),
    exam_type VARCHAR(10),
    year VARCHAR(4),
    sex VARCHAR(2),
    points VARCHAR(5),
    division VARCHAR(5),
    subjects JSONB,
    school_number VARCHAR(20),
    PRIMARY KEY (exam_number, year)
);

-- Weka ruhusa ya kusoma kwa wageni (RLS)
ALTER TABLE public.exam_centres ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read access for exam_centres" ON public.exam_centres FOR SELECT USING (true);

ALTER TABLE public.results_necta ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read access for results_necta" ON public.results_necta FOR SELECT USING (true);
