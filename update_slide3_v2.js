const fs = require('fs');

function updateAdmin() {
  let code = fs.readFileSync('src/app/admin/home/page.tsx', 'utf8');

  code = code.replace(/badge:\s*['"]Robust Architecture['"][\s\S]*?imageUrl:\s*['"]https:\/\/images\.unsplash\.com\/photo-1451187580459.*?['"]/g, 
    `badge: 'Advanced Web Apps',
      headline: 'Custom web applications',
      headlineHighlight: 'built to perform',
      description: 'We engineer complex, high-performance web applications tailored to your business needs, focusing on security, speed, and seamless functionality.',
      ctaText: 'Discover Solutions',
      ctaLink: '/services',
      accentColor: '#F59E0B',
      accentEndColor: '#FCD34D',
      imageUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=1200'`);

  fs.writeFileSync('src/app/admin/home/page.tsx', code);
}

function updateFront() {
  let code = fs.readFileSync('src/app/page.tsx', 'utf8');

  code = code.replace(/badge:\s*['"]Robust Architecture['"][\s\S]*?image:\s*['"]https:\/\/images\.unsplash\.com\/photo-1451187580459.*?['"]/g, 
    `badge: "Advanced Web Apps",
      headline: "Custom web applications",
      headlineHighlight: "built to perform",
      description: "We engineer complex, high-performance web applications tailored to your business needs, focusing on security, speed, and seamless functionality.",
      cta: "Discover Solutions",
      ctaLink: "/services",
      accent: "#F59E0B",
      accentEnd: "#FCD34D",
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=1200"`);

  fs.writeFileSync('src/app/page.tsx', code);
}

updateAdmin();
updateFront();
console.log("Updated slide 3 successfully again.");
