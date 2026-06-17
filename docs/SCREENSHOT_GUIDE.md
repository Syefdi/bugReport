# Screenshot Guide

## Required Screenshots

Untuk melengkapi README, ambil screenshot dari halaman-halaman berikut:

### 1. Dashboard - Dark Theme
**File:** `dashboard-dark.png`  
**URL:** `http://localhost:8000/static/index.html`  
**Setup:**
- Switch ke Dark theme
- Pastikan ada beberapa bug reports
- Tunjukkan stats cards di atas
- Tunjukkan table dengan beberapa rows

**Capture:** Full page atau crop focus pada dashboard area

### 2. Dashboard - Light Theme
**File:** `dashboard-light.png`  
**URL:** `http://localhost:8000/static/index.html`  
**Setup:**
- Switch ke Light theme
- Same view as dark theme untuk comparison

### 3. Bug List with Filters
**File:** `bug-list.png`  
**URL:** `http://localhost:8000/static/index.html`  
**Setup:**
- Buka filter panel
- Tunjukkan beberapa filter options selected
- Tunjukkan search bar dengan text
- Tunjukkan filtered results

### 4. Create Bug Report
**File:** `create-bug.png`  
**URL:** `http://localhost:8000/static/create.html`  
**Setup:**
- Form terisi sebagian (untuk demo)
- Scroll sedikit ke bawah untuk show attachment section
- Highlight glassmorphism effect pada form card

### 5. Bug Detail View
**File:** `bug-detail.png`  
**URL:** `http://localhost:8000/static/detail.html?id=1`  
**Setup:**
- Bug dengan complete information
- Tunjukkan audit trail section
- Tunjukkan attachment section (jika ada)
- Highlight action buttons

### 6. File Attachment Upload
**File:** `file-upload.png`  
**URL:** `http://localhost:8000/static/create.html`  
**Setup:**
- Scroll ke attachment section
- Upload beberapa files untuk preview
- Tunjukkan image thumbnail dan file icons
- Show hover effect jika possible

**Alternative:** Bisa ambil saat drag-over effect (dragover state)

### 7. Image Viewer Modal
**File:** `image-viewer.png`  
**URL:** `http://localhost:8000/static/detail.html?id=1` (with attachment)  
**Setup:**
- Klik image thumbnail untuk open modal
- Capture modal dengan full-size image
- Tunjukkan header dengan action buttons
- Highlight glassmorphism background blur

### 8. Authentication Flow
**File:** `login.png`  
**URL:** `http://localhost:8000/`  
**Setup:**
- Login page dengan theme selection
- Atau capture mode selection page
- Show clean, minimal design

## Screenshot Tips

### Resolution & Size
- **Recommended:** 1920x1080 atau 1440x900
- **File Format:** PNG (untuk quality)
- **Max File Size:** 500KB per image (compress jika perlu)

### Tools

#### Windows
- **Windows Snipping Tool:** Win + Shift + S
- **ShareX:** Free, open-source dengan editing features
- **Greenshot:** Free screenshot tool

#### Tools untuk Compress
- [TinyPNG](https://tinypng.com/) - Online PNG compressor
- [Squoosh](https://squoosh.app/) - Google image compressor

### Capture Settings
1. **Browser Zoom:** 100% (jangan zoomed in/out)
2. **Window Size:** Maximize atau consistent size
3. **Clean State:** 
   - No browser dev tools open
   - No extra browser extensions visible
   - Clear notification/toast if any
4. **Theme:** Both dark and light for comparison

### Editing (Optional)
- Add subtle drop shadow untuk depth
- Crop unnecessary browser chrome
- Add rounded corners untuk polish look
- NO watermarks atau text overlay

## GIF/Video Demo

### Recommended Scenarios

#### Scenario 1: Complete Workflow (30-45 seconds)
1. Login → Mode selection
2. Dashboard overview
3. Create bug dengan attachment upload
4. Submit → Redirect to list
5. View detail dengan audit trail
6. Theme switch

#### Scenario 2: File Attachment Feature (15-20 seconds)
1. Create bug form
2. Drag-and-drop file
3. Preview shows
4. Submit
5. View detail
6. Click thumbnail → Image viewer opens
7. Copy image
8. Download

#### Scenario 3: Theme Switching (10 seconds)
1. Dashboard light theme
2. Click theme toggle
3. Smooth transition to dark
4. Show different pages in dark theme

### Recording Tools

#### For GIF
- **ScreenToGif** (Windows): https://www.screentogif.com/
  - Free, lightweight
  - Built-in editor
  - Great quality
  
- **Kap** (Mac): https://getkap.co/
  - Simple, elegant
  - Direct GIF export

#### For Video (MP4)
- **OBS Studio**: https://obsproject.com/
  - Professional, free
  - High quality
  - All platforms

### Recording Settings
- **Frame Rate:** 30 FPS minimum (60 FPS better)
- **Resolution:** 1920x1080 or 1440x900
- **Duration:** 10-45 seconds max
- **File Size:** < 5MB for GIF, < 10MB for video

### Editing
- Trim unnecessary parts
- Add smooth transitions (optional)
- Consistent speed (no slow-motion)
- Loop for GIF (seamless loop best)

## File Organization

```
bugReport/
└── docs/
    └── images/
        ├── dashboard-dark.png
        ├── dashboard-light.png
        ├── bug-list.png
        ├── create-bug.png
        ├── bug-detail.png
        ├── file-upload.png
        ├── image-viewer.png
        ├── login.png
        └── demo.gif (or demo.mp4)
```

## After Capturing

1. Save all screenshots ke `docs/images/` folder
2. Compress jika file size > 500KB
3. Verify image quality dan clarity
4. Commit dan push ke GitHub
5. GitHub akan auto-display images di README

## Example Commit

```bash
git add docs/images/*.png
git commit -m "docs: Add UI screenshots and demo"
git push
```

## Notes

- GitHub supports PNG, JPG, GIF directly in README
- Images akan ter-host di GitHub
- No external hosting needed
- Large GIF? Consider hosting on [Imgur](https://imgur.com/) atau [Giphy](https://giphy.com/)

---

**Status:** ⏳ Screenshots pending  
**Last Updated:** 2026-06-13
