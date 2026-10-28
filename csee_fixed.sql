-- 1. Ingiza Data ya Shule (Exam Centre) kwa CSEE
-- Tumeondoa 'exam_type' kwenye table ya exam_centres kwa kuwa haipo kwenye muundo wetu.
INSERT INTO public.exam_centres (
    school_number, year, region, total_passed, centre_gpa, div_1, div_2, div_3, div_4, div_0
) VALUES (
    'S3375', '2024', 'TANGA', 146, '3.8045 GRADE D (SATISFACTORY)', 3, 15, 24, 104, 2
) ON CONFLICT (school_number, year) DO NOTHING;

-- 2. Ingiza Data ya Wanafunzi (Tuliosahihisha)
INSERT INTO public.results_necta (
    exam_number, exam_type, year, sex, points, division, subjects, school_number
) VALUES 
('S3375/0001', 'CSEE', '2024', 'F', '27', 'IV', '{"CIV":"D","HIST":"D","GEO":"F","ED/KISLAMU":"D","KISW":"C","ENGL":"D","LIT ENG":"D","BIO":"D","B/MATH":"F"}', 'S3375'),
('S3375/0041', 'CSEE', '2024', 'F', '34', '0', '{"CIV":"F","HIST":"F","GEO":"F","ED/KISLAMU":"F","KISW":"D","ENGL":"F","BIO":"F","B/MATH":"F"}', 'S3375'),
('S3375/0096', 'CSEE', '2024', 'M', '30', 'IV', '{"CIV":"D","HIST":"D","GEO":"F","ED/KISLAMU":"D","KISW":"C","ENGL":"F","BIO":"D","B/MATH":"F"}', 'S3375');
