ALTER TABLE public.results_necta ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Public read access for results_necta" ON public.results_necta;
CREATE POLICY "Public read access for results_necta" ON public.results_necta FOR SELECT USING (true);
