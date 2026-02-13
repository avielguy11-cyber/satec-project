
-- Drop existing permissive=false policies on all tables
DROP POLICY IF EXISTS "Anyone can delete guides" ON public.guides;
DROP POLICY IF EXISTS "Anyone can insert guides" ON public.guides;
DROP POLICY IF EXISTS "Anyone can view guides" ON public.guides;
DROP POLICY IF EXISTS "Allow all operations on report_counters" ON public.report_counters;
DROP POLICY IF EXISTS "Allow all operations on reports" ON public.reports;

-- Guides: authenticated full access
CREATE POLICY "Authenticated users can view guides" ON public.guides FOR SELECT TO authenticated USING (true);
CREATE POLICY "Authenticated users can insert guides" ON public.guides FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "Authenticated users can delete guides" ON public.guides FOR DELETE TO authenticated USING (true);
CREATE POLICY "Authenticated users can update guides" ON public.guides FOR UPDATE TO authenticated USING (true) WITH CHECK (true);

-- Deny anon access to guides
CREATE POLICY "Deny anon access to guides" ON public.guides FOR ALL TO anon USING (false);

-- Reports: authenticated full access
CREATE POLICY "Authenticated users can select reports" ON public.reports FOR SELECT TO authenticated USING (true);
CREATE POLICY "Authenticated users can insert reports" ON public.reports FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "Authenticated users can update reports" ON public.reports FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Authenticated users can delete reports" ON public.reports FOR DELETE TO authenticated USING (true);

-- Deny anon access to reports
CREATE POLICY "Deny anon access to reports" ON public.reports FOR ALL TO anon USING (false);

-- Report counters: authenticated full access
CREATE POLICY "Authenticated users can select report_counters" ON public.report_counters FOR SELECT TO authenticated USING (true);
CREATE POLICY "Authenticated users can insert report_counters" ON public.report_counters FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "Authenticated users can update report_counters" ON public.report_counters FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Authenticated users can delete report_counters" ON public.report_counters FOR DELETE TO authenticated USING (true);

-- Deny anon access to report_counters
CREATE POLICY "Deny anon access to report_counters" ON public.report_counters FOR ALL TO anon USING (false);
