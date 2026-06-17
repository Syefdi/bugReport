# TODO: Screenshots & Demo

## Screenshot Checklist

- [ ] **dashboard-dark.png** - Dashboard dengan dark theme
- [ ] **dashboard-light.png** - Dashboard dengan light theme  
- [ ] **bug-list.png** - Bug list dengan filter active
- [ ] **create-bug.png** - Create bug form dengan attachment section
- [ ] **bug-detail.png** - Bug detail dengan audit trail
- [ ] **file-upload.png** - File upload dengan preview
- [ ] **image-viewer.png** - Image viewer modal
- [ ] **login.png** - Login/authentication page

## Demo Video/GIF Checklist

- [ ] **demo.gif** atau **demo.mp4** - Complete workflow demo

## Quick Start

1. **Seed Database with Demo Data:**
   ```bash
   cd ~/personalProject/bugReport
   source venv/bin/activate  # IMPORTANT: Activate venv first!
   python seed_data.py
   ```
   
   This will create:
   - 7 demo users (3 testers, 4 developers)
   - 15 realistic bug reports
   - Complete audit trail
   
   Demo credentials: See `docs/SEED_DATA.md`

2. **Start Application:**
   ```bash
   uvicorn app.main:app --reload
   ```

3. **Open Browser:** http://localhost:8000

4. **Login:** Use any demo user (e.g., sarah_tester / demo123)

5. **Follow Guide:** See `docs/SCREENSHOT_GUIDE.md` for detailed instructions

4. **Tools:**
   - Screenshot: Windows Snipping Tool (Win + Shift + S)
   - GIF: [ScreenToGif](https://www.screentogif.com/)
   - Compress: [TinyPNG](https://tinypng.com/)

5. **Save To:** `docs/images/` folder

6. **Commit:**
   ```bash
   git add docs/images/
   git commit -m "docs: Add UI screenshots and demo"
   git push
   ```

## Notes

- README sudah di-update dengan placeholder untuk screenshots
- Tinggal capture dan save ke folder yang benar
- GitHub akan auto-display images

---

**Priority:** Medium  
**Estimated Time:** 30-45 minutes  
**Status:** Pending
