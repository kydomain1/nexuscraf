# NexusCraft - Lifestyle Blog

A beautiful, responsive static website featuring a lifestyle blog with multiple categories including Fashion & Accessories, Health & Beauty, Home & Garden, Travel & Accommodation, Finance & Insurance, and Food & Beverage.

## Features

✨ **Design Highlights:**
- Soft, sweet Morandi color scheme (pastel colors with low saturation)
- Rounded corners and smooth edges throughout
- Delicate animations and transitions
- Fully responsive mobile design

🎯 **Functionality:**
- 5 detailed blog articles with real images (dated January 2025 - August 2025)
- Category filtering system
- Search functionality
- Pagination for articles
- Individual article pages with sidebar widgets
- About page with team information
- Contact page with functional form
- Social media integration
- Newsletter subscription

📱 **Pages:**
- **Home Page** (`index.html`) - Hero section, category showcase, featured articles
- **Article Page** (`article.html`) - Full article content with related articles sidebar
- **About Page** (`about.html`) - Company story, mission, values, and team
- **Contact Page** (`contact.html`) - Contact form, info, and FAQ section

## Structure

```
NexusCraft/
├── index.html              # Home page
├── article.html            # Article detail page
├── about.html              # About us page
├── contact.html            # Contact page
├── css/
│   ├── style.css          # Main styles
│   ├── article.css        # Article page styles
│   └── pages.css          # About & Contact page styles
├── js/
│   ├── data.js            # Blog posts data
│   ├── main.js            # Home page functionality
│   ├── article.js         # Article page functionality
│   └── pages.js           # About & Contact functionality
└── README.md              # This file
```

## How to Use

1. **Open the website:**
   - Simply open `index.html` in your web browser
   - Or use a local server for better experience:
     ```bash
     # Using Python
     python -m http.server 8000
     
     # Using Node.js http-server
     npx http-server
     ```

2. **Navigate:**
   - Browse articles on the home page
   - Click category cards or filter tabs to view specific categories
   - Use the search icon to search for articles
   - Click "Read More" to view full article content
   - Visit About and Contact pages via navigation menu

3. **Categories:**
   - Fashion & Accessories
   - Health & Beauty
   - Home & Garden
   - Travel & Accommodation
   - Finance & Insurance
   - Food & Beverage

## Articles Included

1. **10 Must-Have Fashion Accessories for Summer 2025** (March 2025)
   - Fashion trends and product recommendations

2. **Natural Beauty Routine: Glowing Skin in 5 Steps** (May 2025)
   - Skincare guide with product reviews

3. **Transform Your Garden: Top 10 Plants for 2025** (January 2025)
   - Gardening tips and plant recommendations

4. **Hidden Gems: 7 Underrated Travel Destinations for 2025** (July 2025)
   - Travel guides and accommodation suggestions

5. **Smart Money Moves: Investment Strategies for Beginners** (August 2025)
   - Financial advice and insurance information

## Design Theme

The website features a **soft and sweet** design aesthetic:

- **Color Palette (Morandi Colors):**
  - Pink: #E8C5C3
  - Peach: #F4D9D0
  - Sage: #C9CBA3
  - Blue: #B4C7D7
  - Lavender: #D4C5D8
  - Cream: #F5EBE0
  - Beige: #E3D5CA
  - Mint: #D5E5DE

- **Typography:** Inter font family
- **Border Radius:** Rounded corners (1-2rem)
- **Animations:** Smooth transitions (0.3s ease)

## Responsive Breakpoints

- Desktop: 1200px and above
- Tablet: 768px - 1199px
- Mobile: Below 768px

## Browser Compatibility

Works on all modern browsers:
- Chrome
- Firefox
- Safari
- Edge

## Customization

### Adding New Articles

Edit `js/data.js` and add a new object to the `blogPosts` array:

```javascript
{
    id: 6,
    title: "Your Article Title",
    category: "fashion", // fashion, beauty, home, travel, finance, food
    categoryDisplay: "Fashion & Accessories",
    date: "2025-09-15",
    excerpt: "Short description...",
    image: "image-url",
    content: `Full HTML content...`
}
```

### Changing Colors

Edit `css/style.css` and modify the `:root` CSS variables:

```css
:root {
    --morandi-pink: #E8C5C3;
    --morandi-peach: #F4D9D0;
    /* ... other colors */
}
```

### Updating Contact Information

Edit `contact.html` and modify the contact information in the `.contact-info` section.

## Features Breakdown

### Search
- Real-time search through article titles, excerpts, and categories
- Modal overlay with smooth animations

### Filtering
- Filter articles by category
- Visual feedback with active states
- Reset to "All" option

### Pagination
- 6 articles per page
- Previous/Next navigation
- Page number buttons
- Ellipsis for large page counts

### Social Media
- Facebook, Twitter, Instagram, Pinterest, YouTube links
- Hover effects with brand colors
- Located in footer and sidebar widgets

### Newsletter
- Email subscription form in footer
- Basic email validation
- Success message on submission

### Contact Form
- Name, email, subject, category, and message fields
- Form validation
- Success notification on submission

## Performance

- Optimized images from Unsplash CDN
- Lazy loading for article images
- Smooth scroll behavior
- CSS animations with GPU acceleration
- Minimal external dependencies

## Credits

- **Images:** Unsplash (https://unsplash.com)
- **Icons:** Font Awesome 6
- **Fonts:** Google Fonts (Inter)

## License

This is a demo project. Feel free to use and modify as needed.

## Support

For questions or issues, visit the Contact page or reach out via the provided contact information.

---

**NexusCraft** - Your guide to a beautiful lifestyle 🌸

