-- 1. Futa tables zilizopo kwanza
DROP TABLE IF EXISTS public.results_necta;
DROP TABLE IF EXISTS public.exam_centres;

-- 2. Unda table mpya (Tumepanua division kuwa VARCHAR(20) ili REFERRED isikose)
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

CREATE TABLE public.results_necta (
    exam_number VARCHAR(20),
    exam_type VARCHAR(10),
    year VARCHAR(4),
    sex VARCHAR(2),
    points VARCHAR(5),
    division VARCHAR(20), -- TUMEPANUA HAPA
    subjects JSONB,
    school_number VARCHAR(20),
    PRIMARY KEY (exam_number, year)
);

-- 3. Weka Ruhusa
ALTER TABLE public.exam_centres ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read access for exam_centres" ON public.exam_centres FOR SELECT USING (true);
ALTER TABLE public.results_necta ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read access for results_necta" ON public.results_necta FOR SELECT USING (true);

-- 4. Ingiza takwimu za shule
INSERT INTO public.exam_centres (school_number, year, region, total_passed, centre_gpa, div_1, div_2, div_3, div_4, div_0) 
VALUES ('S3375', '2024', 'TANGA', 237, '4.0715 GRADE D (SATISFACTORY)', 8, 9, 23, 197, 13);
