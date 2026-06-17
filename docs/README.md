# Documentation

## Quick Links

- [Seed Data Guide](SEED_DATA.md) - Populate database with demo data
- [Screenshot Guide](SCREENSHOT_GUIDE.md) - How to capture UI screenshots
- [Screenshot TODO](TODO_SCREENSHOTS.md) - Checklist for screenshots

## Getting Started

### 1. Populate Demo Data

```bash
python seed_data.py
```

Creates 7 users and 15 realistic bug reports.

### 2. Take Screenshots

Follow [Screenshot Guide](SCREENSHOT_GUIDE.md) for:
- Required screenshots (8 images)
- Capture settings
- Tools and tips
- File organization

### 3. Create Demo Video

Follow guide for:
- Recording scenarios
- Recommended tools
- GIF/MP4 creation
- Optimization tips

## Demo Users

After running seed script:

**Testers:**
- sarah_tester / demo123
- mike_qa / demo123
- lisa_test / demo123

**Developers:**
- john_dev / demo123
- alice_dev / demo123
- bob_backend / demo123
- emma_frontend / demo123

## File Structure

```
docs/
├── README.md (this file)
├── SEED_DATA.md (seed data documentation)
├── SCREENSHOT_GUIDE.md (screenshot instructions)
├── TODO_SCREENSHOTS.md (screenshot checklist)
└── images/
    ├── .gitkeep
    ├── dashboard-dark.png (pending)
    ├── dashboard-light.png (pending)
    ├── bug-list.png (pending)
    ├── create-bug.png (pending)
    ├── bug-detail.png (pending)
    ├── file-upload.png (pending)
    ├── image-viewer.png (pending)
    ├── login.png (pending)
    └── demo.gif (pending)
```

## Status

- [x] Seed data script created
- [x] Documentation written
- [x] README updated with placeholders
- [ ] Screenshots captured
- [ ] Demo video recorded
- [ ] Committed to repository

## Next Steps

1. Run `python seed_data.py`
2. Start server: `uvicorn app.main:app --reload`
3. Take screenshots following the guide
4. Create demo GIF/video
5. Save to `docs/images/`
6. Commit and push

---

**Estimated Time:** 30-45 minutes  
**Priority:** Medium  
**Status:** Ready to capture
