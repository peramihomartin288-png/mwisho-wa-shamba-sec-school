SELECT exam_type, year, COUNT(*) as idadi 
FROM public.results_necta 
GROUP BY exam_type, year 
ORDER BY year, exam_type;
