SELECT column_name, data_type, character_maximum_length FROM information_schema.columns WHERE table_name = 'results_necta';
SELECT exam_type, year, COUNT(*) as idadi FROM public.results_necta GROUP BY exam_type, year ORDER BY year, exam_type;
