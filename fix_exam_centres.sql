DROP TABLE IF EXISTS public.exam_centres;

CREATE TABLE public.exam_centres (
    school_number VARCHAR(20),
    year VARCHAR(4),
    region VARCHAR(50),
    total_passed INTEGER,
    centre_gpa VARCHAR(100),
    div_1 INTEGER,
    div_2 INTEGER,
    div_3 INTEGER,
    div_4 INTEGER,
    div_0 INTEGER,
    PRIMARY KEY (school_number, year)
);
