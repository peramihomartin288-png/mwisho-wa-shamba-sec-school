-- Unda table ya matokeo
CREATE TABLE IF NOT EXISTS public.results (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  exam_category TEXT NOT NULL, -- 'NECTA' au 'SHULE'
  exam_type TEXT NOT NULL,     -- 'CSEE', 'FTNA', 'Midterm', 'Terminal', 'Annual', 'Joint'
  form TEXT NOT NULL,          -- 'Form 1', 'Form 2', 'Form 3', 'Form 4'
  year TEXT NOT NULL,
  student_number TEXT NOT NULL,
  sex TEXT NOT NULL,
  points TEXT,
  division TEXT,
  subjects JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Ruhusu wageni wasome matokeo
ALTER TABLE public.results ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read access for results" ON public.results FOR SELECT USING (true);
CREATE POLICY "Teachers can insert results" ON public.results FOR INSERT WITH CHECK (auth.role() = 'authenticated');

-- Weka matokeo ya majaribio (NECTA)
INSERT INTO public.results (exam_category, exam_type, form, year, student_number, sex, points, division, subjects)
VALUES 
('NECTA', 'CSEE', 'Form 4', '2025', 'S3375/0001', 'F', '29', 'IV', '{"CIV":"F", "HIST":"D", "GEO":"D", "KISW":"C", "ENGL":"C", "BIO":"D", "MATH":"F"}'),
('NECTA', 'CSEE', 'Form 4', '2025', 'S3375/0002', 'M', '15', 'I', '{"CIV":"B", "HIST":"A", "GEO":"A", "KISW":"A", "ENGL":"A", "BIO":"A", "MATH":"B"}');

-- Weka matokeo ya majaribio (SHULE)
INSERT INTO public.results (exam_category, exam_type, form, year, student_number, sex, points, division, subjects)
VALUES 
('SHULE', 'Midterm', 'Form 2', '2024', 'MW/0001', 'F', '450', 'I', '{"HISABATI":"A", "KISWAHILI":"B", "ENGL":"C"}'),
('SHULE', 'Midterm', 'Form 2', '2024', 'MW/0002', 'M', '380', 'III', '{"HISABATI":"C", "KISWAHILI":"C", "ENGL":"D"}');
