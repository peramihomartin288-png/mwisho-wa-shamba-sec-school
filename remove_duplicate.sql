DELETE FROM public.results_necta 
WHERE id IN (
    SELECT id FROM (
        SELECT id, ROW_NUMBER() OVER(PARTITION BY exam_number ORDER BY created_at DESC) as rn
        FROM public.results_necta
        WHERE year = '2025'
    ) t
    WHERE t.rn > 1
);
