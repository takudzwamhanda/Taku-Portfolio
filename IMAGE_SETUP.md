# Adding Images to Your Portfolio

## Image Setup Guide

Your portfolio is now set up with your actual images! Here's what you have:

### ✅ **Images Already Added:**

#### Profile Picture
- **File**: `public/images/my pic/my pic.jpeg`
- **Status**: ✅ Loaded and displayed in Hero section

#### Project Screenshots
- **Zim.gov.zw Project**: `public/images/projects/zim.gov/Screenshot (47).png`
- **Audi Website**: `public/images/projects/audi/audi1.png`
- **Status**: ✅ Loaded and displayed in Projects section

#### Certificate Images
- **FreeCodeCamp Responsive Web Design**: `freecodecamp.org_certification_takudzwamhanda_responsive-web-design.png`
- **Google Digital Marketing**: `Google Fundamentals of Digital Marketing.png`
- **Allison Python**: `Allison Introduction to Python.png`
- **Allison Digital Marketing**: `Allison Basic Concepts of Digital Marketing.png`
- **HubSpot Digital Marketing**: `Hubspot Digital Marketing.png`
- **Allison Communication**: `Allison Effective Communication in the Workplace.png`
- **Status**: ✅ Loaded and displayed in Certificates section

#### Additional Project Images Available:
- **Audi Project**: `audi2.png`, `audi3.png` (in `public/images/projects/audi/`)
- **Zim.gov Project**: Multiple screenshots (Screenshot 42-47) (in `public/images/projects/zim.gov/`)

### 📁 **Current File Structure**
```
public/
├── images/
│   ├── my pic/
│   │   └── my pic.jpeg ✅
│   ├── projects/
│   │   ├── audi/
│   │   │   ├── audi1.png ✅
│   │   │   ├── audi2.png
│   │   │   └── audi3.png
│   │   └── zim.gov/
│   │       ├── Screenshot (42).png
│   │       ├── Screenshot (43).png
│   │       ├── Screenshot (44).png
│   │       ├── Screenshot (45).png
│   │       ├── Screenshot (46).png
│   │       └── Screenshot (47).png ✅
│   └── certificates/
│       ├── freecodecamp.org_certification_takudzwamhanda_responsive-web-design.png ✅
│       ├── Google Fundamentals of Digital Marketing.png ✅
│       ├── Allison Introduction to Python.png ✅
│       ├── Allison Basic Concepts of Digital Marketing.png ✅
│       ├── Hubspot Digital Marketing.png ✅
│       └── Allison Effective Communication in the Workplace.png ✅
└── vite.svg
```

### 🚀 **Your Portfolio is Complete!**
- ✅ Profile picture is displayed
- ✅ Project screenshots are shown
- ✅ All certificate images are displayed
- ✅ All sections are styled and functional
- ✅ Responsive design works on all devices
- ✅ Dark/light theme toggle works
- ✅ Certificate modal works (click on certificates to view full size)

### 🔧 **Testing**
Run `npm run dev` to see your portfolio with all your images loaded!

## Tips
- Your images are now properly integrated
- The portfolio automatically detects and displays your images
- All styling is responsive and works on mobile/desktop
- Click on certificate images to view them in full size
- You can add more project images by updating the component paths

### 5. Image Guidelines
- **Format**: JPG, PNG, or WebP
- **Size**: Keep images under 1MB for fast loading
- **Dimensions**: 
  - Profile: 300x300px or larger (square)
  - Projects: 800x600px or similar aspect ratio
  - Certificates: 800x600px or similar aspect ratio

### 6. After Adding Images
Once you add your images, the placeholder text will automatically be replaced with your actual images.

### 7. Testing
Run `npm run dev` to see your portfolio with the new images.

## File Structure
```
public/
├── images/
│   ├── profile.jpg
│   ├── zim-gov.png
│   ├── audi.png
│   ├── freecodecamp-certificate.png
│   ├── google-digital-marketing.png
│   ├── allison-python.png
│   ├── allison-digital-marketing.png
│   ├── hubspot-digital-marketing.png
│   └── allison-communication.png
└── vite.svg
```

## Tips
- Use descriptive filenames
- Optimize images for web (compress them)
- Keep consistent aspect ratios for similar content
- Test on different screen sizes after adding images 