# Bubar Creator Website

## Current State
New project. No existing code.

## Requested Changes (Diff)

### Add
- Public landing/home page with Bubar's personal intro and social links (Instagram)
- YouTube Vlogs section: grid of vlog cards with title, YouTube embed URL, description, date
- Shayari Poetry Blog section: list/grid of poems with title, content (multi-line), date, optional category/tag
- Admin management panel (protected by login) to add, edit, delete vlogs and poems
- Dark theme throughout

### Modify
- N/A

### Remove
- N/A

## Implementation Plan
1. Backend: Vlogs CRUD (id, title, youtubeUrl, description, date), Poems CRUD (id, title, content, category, date), admin-only write operations via authorization
2. Frontend: Dark-themed single-page app with nav (Home, Vlogs, Poetry, Admin), public sections for vlogs and poetry, admin panel behind auth
3. Authorization component for admin login
