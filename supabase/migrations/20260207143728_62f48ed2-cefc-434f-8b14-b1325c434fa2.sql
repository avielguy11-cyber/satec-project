-- Drop the old constraint
ALTER TABLE public.reports DROP CONSTRAINT reports_type_check;

-- Add the new constraint that includes 'energyMeter' type
ALTER TABLE public.reports ADD CONSTRAINT reports_type_check 
CHECK (type = ANY (ARRAY['service'::text, 'meter'::text, 'annual'::text, 'weekly'::text, 'energyMeter'::text]));