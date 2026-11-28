const fs = require('fs');
let code = fs.readFileSync('src/app/page.tsx', 'utf8');

const newHeroSlides = `const DEFAULT_HERO = [
    {
      badge: "Next-Gen Web Solutions",
      headline: "We build premium tech",
      headlineHighlight: "digital experiences",
      description: "Aventiq Web Solution is a world-class agency specializing in modern website development, high-performance web applications, and intuitive UI/UX design.",
      cta: "Start a Project",
      ctaLink: "/contact",
      accent: "#0067D9",
      accentEnd: "#00C6F7",
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=1200",
    },
    {
      badge: "Digital Growth",
      headline: "Strategies that scale your",
      headlineHighlight: "online presence",
      description: "We craft data-driven SEO strategies, conversion-optimized websites, and digital marketing campaigns that amplify your brand and drive measurable growth.",
      cta: "Explore Services",
      ctaLink: "/services",
      accent: "#10B981",
      accentEnd: "#34D399",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200",
    },
    {
      badge: "Robust Architecture",
      headline: "Scalable web systems built",
      headlineHighlight: "for future growth",
      description: "Our custom web architectures and cloud deployments ensure maximum uptime, rapid scalability, and seamless user experiences across all devices.",
      cta: "Explore Tech",
      ctaLink: "/services",
      accent: "#F59E0B",
      accentEnd: "#FCD34D",
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1200",
    },
    {
      badge: "Seamless Interfaces",
      headline: "Web platforms that users",
      headlineHighlight: "love to engage with",
      description: "We engineer pixel-perfect e-commerce stores and web platforms with smooth interactions, robust security, and real-time data synchronization.",
      cta: "Build Your Website",
      ctaLink: "/contact",
      accent: "#8B5CF6",
      accentEnd: "#C4B5FD",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1200",
    }
  ]`;

code = code.replace(/const DEFAULT_HERO = \[[^\]]*\]/m, newHeroSlides);
// Wait, the regex [^\]]* might not match nested objects properly if there's brackets inside, but in this case there isn't.
// Let's use a more robust replacement.
code = code.replace(/const DEFAULT_HERO = \[[\s\S]*?\]\n/, newHeroSlides + '\n');

const migrationCodeFront = `
          if (Array.isArray(parsed.heroSlides) && parsed.heroSlides.length > 0) {
            let mappedSlides = parsed.heroSlides.map((s: any) => ({
              badge: s.badge || "",
              headline: s.headline || "",
              headlineHighlight: s.headlineHighlight || "",
              description: s.description || "",
              cta: s.ctaText || "Learn More",
              ctaLink: s.ctaLink || "#",
              accent: s.accentColor || "#0067D9",
              accentEnd: s.accentEndColor || "#00C6F7",
              image: s.imageUrl || ""
            }))
            
            const isOldSlides = mappedSlides[0].headline === 'We build premium tech' && mappedSlides[0].description.includes('enterprise SaaS platforms');
            if (isOldSlides) {
              mappedSlides = DEFAULT_HERO;
            }
`;

code = code.replace(/if \(Array\.isArray\(parsed\.heroSlides\) && parsed\.heroSlides\.length > 0\) \{[\s]*const mappedSlides = parsed\.heroSlides\.map\(\(s: any\) => \(\{[\s\S]*?\}\)\)/, migrationCodeFront);

fs.writeFileSync('src/app/page.tsx', code);
console.log("Frontend updated successfully");
