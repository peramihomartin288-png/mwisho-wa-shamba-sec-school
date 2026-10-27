UPDATE public.results_necta
SET subjects = subjects -> 'raw'
WHERE subjects ? 'raw';
