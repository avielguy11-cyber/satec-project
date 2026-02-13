
-- Create guides table for storing guide file metadata
CREATE TABLE public.guides (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  file_path TEXT NOT NULL,
  uploaded_by TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.guides ENABLE ROW LEVEL SECURITY;

-- All authenticated users can view guides (we use app-level auth, so allow all)
CREATE POLICY "Anyone can view guides" ON public.guides FOR SELECT USING (true);
CREATE POLICY "Anyone can insert guides" ON public.guides FOR INSERT WITH CHECK (true);
CREATE POLICY "Anyone can delete guides" ON public.guides FOR DELETE USING (true);

-- Create storage bucket for guides
INSERT INTO storage.buckets (id, name, public) VALUES ('guides', 'guides', true);

-- Storage policies
CREATE POLICY "Anyone can view guide files" ON storage.objects FOR SELECT USING (bucket_id = 'guides');
CREATE POLICY "Anyone can upload guide files" ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'guides');
CREATE POLICY "Anyone can delete guide files" ON storage.objects FOR DELETE USING (bucket_id = 'guides');
