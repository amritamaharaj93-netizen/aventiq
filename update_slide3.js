const fs = require('fs');

function updateAdmin() {
  let code = fs.readFileSync('src/app/admin/home/page.tsx', 'utf8');

  // Replace the default slide 3
  code = code.replace(
    /badge: 'Robust Architecture',\s*headline: 'Scalable web systems built',\s*headlineHighlight: 'for future growth',\s*description: 'Our custom web architectures and cloud deployments ensure maximum uptime, rapid scalability, and seamless user experiences across all devices.',\s*ctaText: 'Explore Tech',\s*ctaLink: '\/services',\s*accentColor: '#F59E0B',\s*accentEndColor: '#FCD34D',\s*imageUrl: 'https:\/\/images\.unsplash\.com\/photo-1451187580459-43490279c0fa\?auto=format&fit=crop&q=80&w=1200'/g,
    `badge: 'Advanced Web Apps',
      headline: 'Custom web applications',
      headlineHighlight: 'built to perform',
      description: 'We engineer complex, high-performance web applications tailored to your business needs, focusing on security, speed, and seamless functionality.',
      ctaText: 'Discover Solutions',
      ctaLink: '/services',
      accentColor: '#F59E0B',
      accentEndColor: '#FCD34D',
      imageUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=1200'`
  );

  // Add migration code for slide 3
  const migration = `
            if (loadedHeroSlides.length > 2 && loadedHeroSlides[2].headline === 'Scalable web systems built') {
              loadedHeroSlides[2] = DEFAULT_HOME_SETTINGS.heroSlides[2];
            }
  `;
  code = code.replace(/if \(isOldSlides\) \{[\s\S]*?\}[\s]*\}/, match => match + '\n' + migration);

  fs.writeFileSync('src/app/admin/home/page.tsx', code);
}

function updateFront() {
  let code = fs.readFileSync('src/app/page.tsx', 'utf8');

  // Replace the default slide 3
  code = code.replace(
    /badge: "Robust Architecture",\s*headline: "Scalable web systems built",\s*headlineHighlight: "for future growth",\s*description: "Our custom web architectures and cloud deployments ensure maximum uptime, rapid scalability, and seamless user experiences across all devices.",\s*cta: "Explore Tech",\s*ctaLink: "\/services",\s*accent: "#F59E0B",\s*accentEnd: "#FCD34D",\s*image: "https:\/\/images\.unsplash\.com\/photo-1451187580459-43490279c0fa\?auto=format&fit=crop&q=80&w=1200",/g,
    `badge: "Advanced Web Apps",
      headline: "Custom web applications",
      headlineHighlight: "built to perform",
      description: "We engineer complex, high-performance web applications tailored to your business needs, focusing on security, speed, and seamless functionality.",
      cta: "Discover Solutions",
      ctaLink: "/services",
      accent: "#F59E0B",
      accentEnd: "#FCD34D",
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=1200",`
  );

  // Add migration code for slide 3
  const migration = `
            if (mappedSlides.length > 2 && mappedSlides[2].headline === 'Scalable web systems built') {
              mappedSlides[2] = DEFAULT_HERO[2];
            }
  `;
  code = code.replace(/if \(isOldSlides\) \{[\s\S]*?\}/, match => match + '\n' + migration);

  fs.writeFileSync('src/app/page.tsx', code);
}

updateAdmin();
updateFront();
console.log("Updated slide 3 successfully.");
