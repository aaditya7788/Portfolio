-- Run this in: Supabase Dashboard → SQL Editor → New Query → Run

ALTER TABLE projects DISABLE ROW LEVEL SECURITY;

CREATE TABLE IF NOT EXISTS settings (
    key        TEXT PRIMARY KEY,
    value      TEXT,
    updated_at TIMESTAMPTZ DEFAULT NOW()
);
ALTER TABLE settings DISABLE ROW LEVEL SECURITY;

INSERT INTO storage.buckets (id, name, public)
VALUES ('project-images', 'project-images', true)
ON CONFLICT (id) DO NOTHING;

INSERT INTO storage.buckets (id, name, public)
VALUES ('resumes', 'resumes', true)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "project-images: public read"   ON storage.objects FOR SELECT USING (bucket_id = 'project-images');
CREATE POLICY "project-images: allow upload"  ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'project-images');
CREATE POLICY "project-images: allow delete"  ON storage.objects FOR DELETE USING (bucket_id = 'project-images');

CREATE POLICY "resumes: public read"   ON storage.objects FOR SELECT USING (bucket_id = 'resumes');
CREATE POLICY "resumes: allow upload"  ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'resumes');
CREATE POLICY "resumes: allow delete"  ON storage.objects FOR DELETE USING (bucket_id = 'resumes');
