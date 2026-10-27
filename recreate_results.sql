-- Futa table zote mbili kwanza
DROP TABLE IF EXISTS public.results_necta;
DROP TABLE IF EXISTS public.results_school;

-- Unda upya table ya NECTA
CREATE TABLE public.results_necta (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  exam_number TEXT NOT NULL,
  exam_type TEXT NOT NULL,
  year TEXT NOT NULL,
  sex TEXT NOT NULL,
  points TEXT,
  division TEXT,
  subjects JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Unda upya table ya Shule (Ina Jina, na inaruhusu mojawapo kuwa tupu)
CREATE TABLE public.results_school (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  student_number TEXT,
  student_name TEXT,
  exam_type TEXT NOT NULL,
  form TEXT NOT NULL,
  year TEXT NOT NULL,
  sex TEXT NOT NULL,
  points TEXT,
  division TEXT,
  subjects JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  CONSTRAINT check_name_or_number CHECK (student_name IS NOT NULL OR student_number IS NOT NULL)
);

-- Weka data ya majaribio (NECTA)
INSERT INTO public.results_necta (exam_number, exam_type, year, sex, points, division, subjects)
VALUES 
('S3375/0001', 'CSEE', '2025', 'F', '29', 'IV', '{"CIV":"F", "HIST":"D", "GEO":"D", "KISW":"C", "ENGL":"C", "BIO":"D", "MATH":"F"}'),
('S3375/0002', 'CSEE', '2025', 'M', '15', 'I', '{"CIV":"B", "HIST":"A", "GEO":"A", "KISW":"A", "ENGL":"A", "BIO":"A", "MATH":"B"}');

-- Weka data ya majaribio (SHULE)
INSERT INTO public.results_school (student_number, student_name, exam_type, form, year, sex, points, division, subjects)
VALUES 
('MW/0001', 'Mohamedi Ali', 'Midterm', 'Form 2', '2024', 'M', '450', 'I', '{"HISABATI":"A", "KISWAHILI":"B", "ENGL":"C"}'),
('MW/0002', 'Mohamedi Said', 'Midterm', 'Form 2', '2024', 'M', '380', 'III', '{"HISABATI":"C", "KISWAHILI":"C", "ENGL":"D"}'),
('MW/0003', 'Asha Juma', 'Midterm', 'Form 2', '2024', 'F', '410', 'II', '{"HISABATI":"B", "KISWAHILI":"B", "ENGL":"B"}');

-- Ruhusu wageni wasome
ALTER TABLE public.results_necta ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read access for necta" ON public.results_necta FOR SELECT USING (true);

ALTER TABLE public.results_school ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read access for school" ON public.results_school FOR SELECT USING (true);
