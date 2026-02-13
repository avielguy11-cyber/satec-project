-- Create reports table to store all report data linked to username
CREATE TABLE public.reports (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  report_id BIGINT NOT NULL,
  username TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('service', 'meter', 'annual')),
  report_number BIGINT,
  report_data JSONB NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create index for efficient lookups
CREATE INDEX idx_reports_username ON public.reports(username);
CREATE INDEX idx_reports_type ON public.reports(type);
CREATE UNIQUE INDEX idx_reports_unique_id ON public.reports(username, report_id);

-- Create a table for storing the next report number per user
CREATE TABLE public.report_counters (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  username TEXT NOT NULL UNIQUE,
  next_report_number BIGINT NOT NULL DEFAULT 1,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS (but allow public access since we use username-based auth)
ALTER TABLE public.reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.report_counters ENABLE ROW LEVEL SECURITY;

-- Create policies to allow all authenticated operations based on username
-- Since we don't use Supabase auth, we allow public access and filter by username in the app
CREATE POLICY "Allow all operations on reports" ON public.reports
  FOR ALL USING (true) WITH CHECK (true);

CREATE POLICY "Allow all operations on report_counters" ON public.report_counters
  FOR ALL USING (true) WITH CHECK (true);

-- Create trigger to update updated_at
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

CREATE TRIGGER update_reports_updated_at
  BEFORE UPDATE ON public.reports
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_report_counters_updated_at
  BEFORE UPDATE ON public.report_counters
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();