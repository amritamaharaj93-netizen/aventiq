const fs = require('fs');
let code = fs.readFileSync('src/app/admin/home/page.tsx', 'utf8');

const newSlides = `[
    {
      id: "1",
      badge: "Next-Gen Web Solutions",
      headline: "We build premium tech",
      headlineHighlight: "digital experiences",
      description: "Aventiq Web Solution is a world-class agency specializing in modern website development, high-performance web applications, and intuitive UI/UX design.",
      ctaText: "Start a Project",
      ctaLink: "/contact",
      accentColor: "#0067D9",
      accentEndColor: "#00C6F7",
      imageUrl: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=1200"
    },
    {
      id: "2",
      badge: "Digital Growth",
      headline: "Strategies that scale your",
      headlineHighlight: "online presence",
      description: "We craft data-driven SEO strategies, conversion-optimized websites, and digital marketing campaigns that amplify your brand and drive measurable growth.",
      ctaText: "Explore Services",
      ctaLink: "/services",
      accentColor: "#10B981",
      accentEndColor: "#34D399",
      imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200"
    },
    {
      id: "3",
      badge: "Robust Architecture",
      headline: "Scalable web systems built",
      headlineHighlight: "for future growth",
      description: "Our custom web architectures and cloud deployments ensure maximum uptime, rapid scalability, and seamless user experiences across all devices.",
      ctaText: "Explore Tech",
      ctaLink: "/services",
      accentColor: "#F59E0B",
      accentEndColor: "#FCD34D",
      imageUrl: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1200"
    },
    {
      id: "4",
      badge: "Seamless Interfaces",
      headline: "Web platforms that users",
      headlineHighlight: "love to engage with",
      description: "We engineer pixel-perfect e-commerce stores and web platforms with smooth interactions, robust security, and real-time data synchronization.",
      ctaText: "Build Your Website",
      ctaLink: "/contact",
      accentColor: "#8B5CF6",
      accentEndColor: "#C4B5FD",
      imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1200"
    }
  ]`;

code = code.replace(/heroSlides: \[[\s\S]*?\],[\s]*whyChooseUsBadge:/, 'heroSlides: ' + newSlides + ',\n\n  whyChooseUsBadge:');

const migrationCode = `
          if (loadedHeroSlides.length > 0) {
            const isOldSlides = loadedHeroSlides[0].headline === 'We build premium tech' && loadedHeroSlides[0].description.includes('enterprise SaaS platforms');
            if (isOldSlides) {
              loadedHeroSlides = DEFAULT_HOME_SETTINGS.heroSlides;
            }
          }
`;

code = code.replace(/if \(loadedHeroSlides\.length < 4\) \{/, migrationCode + '\n          if (loadedHeroSlides.length < 4) {');

fs.writeFileSync('src/app/admin/home/page.tsx', code);
console.log("Admin updated successfully");
