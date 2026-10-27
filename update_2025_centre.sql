-- 1. Futa takwimu za 2025 kwenye exam_centres kama zipo (Ili kuanza safi)
DELETE FROM public.exam_centres WHERE school_number = 'S3375' AND year = '2025';

-- 2. Ingiza takwimu za 2025 kutoka kwenye data uliyonipa awali
INSERT INTO public.exam_centres (school_number, year, region, total_passed, centre_gpa, div_1, div_2, div_3, div_4, div_0) 
VALUES ('S3375', '2025', 'TANGA', 185, '3.2703 GRADE C (GOOD)', 16, 29, 79, 61, 0);
