# 🎬 Pattranit Banditphiboon - Creative Portfolio Website

A beautiful, interactive vintage-style portfolio website built with HTML, CSS, and JavaScript. Perfect for showcasing creative work and applying to jobs!

## 📋 Features

✨ **Vintage + Modern Design**
- Soft pastel color palette (cream, beige, dusty pink, light brown)
- Cute, playful UI with smooth animations
- Subtle vintage grain texture

🎨 **Interactive Elements**
- Typing animation for name on hero section
- Animated skill bars that fill on scroll
- Project cards with clickable modals for details
- Bouncing/popping button animations
- Floating decorative elements (stars, stickers)

📱 **Responsive Design**
- Mobile-friendly layout
- Hamburger menu on smaller screens
- Optimized for all device sizes

🎯 **Complete Sections**
- About Me with quick profile information
- Skills & Expertise with animated progress bars
- Education Timeline with GPA badges
- Work Experience with achievements
- Works & Projects Gallery with modal details
- Achievements & Awards
- Contact Information
- Back-to-Top button with smooth scrolling

## 📂 Project Structure

```
Portfolio/
├── index.html      # Main HTML file with all content
├── style.css       # All styling and animations
├── script.js       # JavaScript for interactivity
└── README.md       # This file
```

## 🚀 How to Use

### 1. **Open the Portfolio**
   - Simply open `index.html` in your web browser
   - Or use a local server (recommended for best performance)

### 2. **Using a Local Server (Recommended)**
   
   **Using Python 3:**
   ```bash
   python -m http.server 8000
   ```
   Then open `http://localhost:8000`

   **Using Node.js (with http-server):**
   ```bash
   npx http-server
   ```

   **Using VS Code Live Server:**
   - Install "Live Server" extension
   - Right-click `index.html` → "Open with Live Server"

### 3. **Deploy to Web**
   - Upload files to your hosting service (GitHub Pages, Netlify, Vercel, etc.)
   - No build process needed - just upload HTML, CSS, JS files

## ✏️ Customization Guide

### Edit Your Information

**1. Update Personal Details (HTML)**
Open `index.html` and find these sections to edit:

- **Hero Section** (Around line 80-95):
  ```html
  <h1 class="hero-title">Hi, I'm <span class="typing-text">Ploy</span></h1>
  <p class="hero-subtitle">Your Title Here</p>
  <p class="hero-description">Your bio here...</p>
  ```

- **About Section** (Around line 130-155):
  - Update the three about cards with your info
  - Modify personal attributes

- **Skills Section** (Around line 180-280):
  - Edit skill names and percentages
  - Update tools/software list
  - Modify language proficiency

- **Education Section** (Around line 300-340):
  - Update your schools, degrees, GPA
  - Edit detailed descriptions

- **Experience Section** (Around line 360-410):
  - Add/remove work experiences
  - Update responsibilities and achievements
  - Customize skill tags

- **Projects/Gallery Section** (Around line 430-500):
  - Edit project titles and descriptions
  - Modify tech tags
  - Update project details in modal (see script.js)

- **Achievements Section** (Around line 540-565):
  - Update your awards and achievements
  - Change years and descriptions

- **Contact Section** (Around line 590-620):
  - Update email: `ploy.pattranit7@gmail.com`
  - Update phone: `096-220-3313`
  - Update social links and LINE ID

### 2. Project Modal Details (JavaScript)

Edit `script.js` around line 111-147 to update project details:

```javascript
const projectDetails = {
    1: {
        title: "Project Name",
        description: "Short description",
        details: "<strong>Tools:</strong> ...<br>..."
    },
    // ... more projects
};
```

### 3. Change Colors

Edit `style.css` variables (lines 6-13):

```css
:root {
    --primary: #e8d4c8;      /* Light beige */
    --secondary: #d4a5a5;    /* Dusty rose */
    --accent: #c99a8c;       /* Light brown */
    --dark: #8b6f47;         /* Dark brown text */
    --light: #f5ede1;        /* Very light cream */
    --cream: #fef8f0;        /* Background cream */
}
```

Try different hex color combinations:
- Pastel Pink: `#f5c6d3`
- Pastel Blue: `#c6e5f5`
- Pastel Green: `#c6f5d3`
- Pastel Purple: `#e5c6f5`

### 4. Adjust Animations

In `style.css`, modify animation speeds:
- `animation: fillWidth 1.5s ease forwards;` - Change `1.5s` to faster/slower
- `transitions: all 0.3s ease;` - Change `0.3s` for hover effects

### 5. Add Your Profile Photo

Replace the photo placeholder:
1. Add your image to the Portfolio folder as `profile.jpg`
2. In `style.css`, modify:
```css
.profile-image {
    background-image: url('profile.jpg');
    background-size: cover;
    background-position: center;
}
```
Or directly add img tag in HTML

## 📱 Browser Compatibility

- Chrome/Edge (Latest) ✅
- Firefox (Latest) ✅
- Safari (Latest) ✅
- Opera (Latest) ✅
- Mobile Browsers ✅

## ⚡ Performance Tips

1. **Optimize Images**: Compress images before adding (use TinyPNG or similar)
2. **Lazy Loading**: Large images load only when needed
3. **Caching**: Browser caches CSS/JS after first load
4. **Minification**: For production, minify CSS and JS files

## 🔧 Troubleshooting

**Modal not opening?**
- Check browser console (F12) for JavaScript errors
- Ensure `script.js` is linked in HTML

**Colors not changing?**
- Clear browser cache (Ctrl+Shift+Delete)
- Check CSS syntax in `:root` variables

**Mobile menu not working?**
- Ensure hamburger click handler in `script.js` line 67
- Check if nav-links element exists in HTML

**Animations too slow/fast?**
- Edit animation durations in `style.css`
- Look for `duration` values (e.g., `1.5s`)

## 📞 Contact & Support

- **Email**: ploy.pattranit7@gmail.com
- **Phone**: 096-220-3313
- **LINE**: mon_bebe
- **Location**: Bangkok, Thailand

## 📝 Notes

- Portfolio uses **no external dependencies** - all animations are CSS/JavaScript
- Fully responsive and works on all devices
- SEO-friendly with proper semantic HTML
- Accessible with keyboard navigation
- Print-friendly design (good for PDF)

## 🎓 Learning Resources

Want to modify further? Check these resources:
- **CSS Animations**: [MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Animations)
- **JavaScript**: [JavaScript.info](https://javascript.info)
- **Responsive Design**: [CSS-Tricks](https://css-tricks.com/snippets/css/a-guide-to-flexbox/)

## 📄 License

This portfolio template is free to use and modify for personal use. Feel free to customize it as needed!

---

## 🚀 Quick Deploy

### Deploy to Netlify (Recommended for free hosting)

1. Install Netlify CLI: `npm install -g netlify-cli`
2. In portfolio folder: `netlify deploy`
3. Choose folder to deploy (select current folder)
4. Follow prompts
5. Your site is live! 🎉

### Deploy to GitHub Pages

1. Create GitHub account
2. Create new repository named `username.github.io`
3. Push portfolio files to repository
4. Enable GitHub Pages in settings
5. Your site appears at `https://username.github.io`

### Deploy to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Import your GitHub repository
4. Deploy automatically! 🚀

---

## 💡 Pro Tips

1. **A/B Testing**: Create different title variations and see which performs better
2. **Analytics**: Add Google Analytics to track visitor behavior
3. **SEO**: Add meta descriptions for better search visibility
4. **PWA**: Make it installable as an app on phones
5. **Dark Mode**: Add dark theme toggle for accessibility

## 🎨 Customization Examples

### Make it more professional:
- Use neutral colors
- Reduce emoji usage
- Increase font sizes
- Add more detailed descriptions

### Make it more playful:
- Add more animations
- Use bright colors
- Include more emojis
- Add sound effects on interactions

---

**Happy customizing! Good luck with your job applications! 🍀✨**

Created with ✨ and 💖 for Pattranit Banditphiboon (Ploy)
#   p l o y p r o f i l e  
 