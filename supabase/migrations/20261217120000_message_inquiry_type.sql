ALTER TABLE public.messages
  ADD COLUMN type TEXT NOT NULL DEFAULT 'other'
    CHECK (type IN ('media','challenge','sponsorship','institution','volunteering','other')),
  ADD COLUMN organization TEXT;
