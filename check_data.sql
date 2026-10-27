SELECT year, exam_type, COUNT(*) as idadi FROM public.results_necta GROUP BY year, exam_type;
