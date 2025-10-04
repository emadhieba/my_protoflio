# Emad Heiba Portfolio

A modern, responsive personal portfolio website built with Angular 17, showcasing skills, projects, and experience in Full Stack Development.

## 🚀 Features

- **Modern Design**: Clean, professional design with smooth animations
- **Responsive Layout**: Optimized for all devices and screen sizes
- **Interactive Elements**: Smooth scrolling, hover effects, and AOS animations
- **Performance Optimized**: Fast loading with optimized assets and lazy loading
- **SEO Friendly**: Meta tags, structured data, and semantic HTML
- **Accessibility**: WCAG compliant with proper ARIA labels and keyboard navigation

## 🛠️ Technologies Used

- **Frontend**: Angular 17, TypeScript, SCSS
- **Styling**: Bootstrap 5, Custom CSS with CSS Variables
- **Animations**: AOS (Animate On Scroll) library
- **Icons**: Font Awesome 6
- **Fonts**: Google Fonts (Poppins)
- **Build Tool**: Angular CLI

## 📁 Project Structure

```
src/
├── app/
│   ├── components/
│   │   └── home/
│   │       ├── hero-section/
│   │       ├── about-section/
│   │       ├── skills-section/
│   │       ├── projects-section/
│   │       ├── experience-section/
│   │       └── contact-section/
│   ├── models/
│   ├── services/
│   └── app.component.*
├── assets/
│   ├── data/
│   ├── img/
│   └── css/
└── styles.scss
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Angular CLI

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/emadhieba/portfolio.git
   cd portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:4200`

### Build for Production

```bash
npm run build
```

### Run Tests

```bash
npm test
```

## 🎨 Customization

### Colors and Theme
Edit CSS variables in `src/styles.scss`:
```scss
:root {
  --primary-color: #ff6b6b;
  --secondary-color: #222831;
  --background-color: #ffffff;
  --text-color: #333333;
}
```

### Content
Update portfolio data in `src/assets/data/info.json`:
- Personal information
- Skills and experience
- Project details
- Contact information

### Styling
- Component styles: Edit individual component `.scss` files
- Global styles: Modify `src/styles.scss`
- Layout: Update `src/app/components/home/home.component.scss`

## 📱 Responsive Design

The portfolio is fully responsive with breakpoints:
- **Desktop**: 1200px and above
- **Tablet**: 768px - 1199px
- **Mobile**: Below 768px

## 🎭 Animations

- **AOS Animations**: Scroll-triggered animations for elements
- **CSS Transitions**: Smooth hover effects and state changes
- **Custom Keyframes**: Floating elements and pulse effects

## 🔧 Configuration

### Angular Configuration
- `angular.json`: Build and serve configurations
- `tsconfig.json`: TypeScript compiler options
- `package.json`: Dependencies and scripts

### Build Optimization
- Production builds with optimization enabled
- Asset compression and minification
- Tree shaking for unused code removal

## 📊 Performance

- **Lazy Loading**: Components loaded on demand
- **Optimized Images**: WebP format with fallbacks
- **Minified Assets**: CSS and JavaScript minification
- **CDN Resources**: External libraries loaded from CDN

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Emad Eldine Mahmoud Heiba**
- GitHub: [@emadhieba](https://github.com/emadhieba)
- LinkedIn: [Emad Heiba](https://www.linkedin.com/in/emadheiba975/)
- Email: emadheba975@gmail.com

## 🤝 Contributing

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📞 Support

If you have any questions or need support, please contact:
- Email: emadheba975@gmail.com
- GitHub Issues: [Create an issue](https://github.com/emadhieba/portfolio/issues)

---

⭐ **Star this repository if you find it helpful!**
