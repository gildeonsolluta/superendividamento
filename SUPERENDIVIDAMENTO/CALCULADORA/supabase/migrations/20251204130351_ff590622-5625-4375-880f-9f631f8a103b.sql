-- Create table for storing super-indebtedness calculation results
CREATE TABLE public.superendividamento_results (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  nome TEXT NOT NULL,
  renda_liquida_original DECIMAL(12,2) NOT NULL,
  divida_total_original DECIMAL(12,2) NOT NULL,
  parcela_maxima_mensal DECIMAL(12,2) NOT NULL,
  divida_total_revisada DECIMAL(12,2) NOT NULL,
  desagio_ou_excesso DECIMAL(12,2) NOT NULL,
  data_calculo TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.superendividamento_results ENABLE ROW LEVEL SECURITY;

-- Allow anyone to insert (public calculator)
CREATE POLICY "Anyone can insert results" 
ON public.superendividamento_results 
FOR INSERT 
WITH CHECK (true);

-- Allow anyone to read results (for now - public access)
CREATE POLICY "Anyone can read results" 
ON public.superendividamento_results 
FOR SELECT 
USING (true);