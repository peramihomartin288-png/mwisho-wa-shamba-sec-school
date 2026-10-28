CREATE OR REPLACE FUNCTION get_unique_necta_years(p_exam_type TEXT)
RETURNS TABLE (year TEXT) AS $$
BEGIN
  RETURN QUERY 
  SELECT DISTINCT r.year 
  FROM public.results_necta r
  WHERE r.exam_type ILIKE p_exam_type
  ORDER BY r.year DESC;
END;
$$ LANGUAGE plpgsql;
