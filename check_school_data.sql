SELECT exam_type, form, year, COUNT(*) FROM public.results_school GROUP BY exam_type, form, year;
