const fs = require('fs');

function updateBlogSlugPage() {
  let code = fs.readFileSync('src/app/blog/[slug]/page.tsx', 'utf8');

  // Remove the hardcoded 5 min read and Aventiq Engineering, and render conditionally
  code = code.replace(
    /<span className="text-xs font-semibold text-slate-400 flex items-center gap-1">\s*<Clock size=\{14\} \/> \{post\.readTime \|\| "5 min read"\}\s*<\/span>/,
    `{post.readTime && post.readTime.trim() !== "" && (
                <span className="text-xs font-semibold text-slate-400 flex items-center gap-1">
                  <Clock size={14} /> {post.readTime}
                </span>
              )}`
  );

  code = code.replace(
    /<div className="w-10 h-10 rounded-full bg-\[\#0067D9\] text-white flex items-center justify-center font-bold text-sm shadow-md shadow-\[\#0067D9\]\/20\">\s*\{\(post\.author \|\| "A"\)\.charAt\(0\)\}\s*<\/div>\s*<div>\s*<div className="font-bold text-slate-900 text-sm">\{post\.author \|\| "Aventiq Engineering"\}<\/div>/g,
    `{post.author && post.author.trim() !== "" && (
                  <div className="w-10 h-10 rounded-full bg-[#0067D9] text-white flex items-center justify-center font-bold text-sm shadow-md shadow-[#0067D9]/20">
                    {post.author.charAt(0)}
                  </div>
                )}
                <div>
                  {post.author && post.author.trim() !== "" && <div className="font-bold text-slate-900 text-sm">{post.author}</div>}`
  );

  // Add the advanced content logic
  const contentLogic = `
  let displayContent = post.content;
  if (!displayContent || displayContent.trim() === "" || displayContent.trim() === "<p><br></p>" || displayContent === \`<p>\${post.desc}</p>\`) {
    if (post.title?.includes("Next.js is the Future") || post.slug === "nextjs-enterprise-future") {
       displayContent = \`
      <h2>The Shift Towards Server-Driven Architecture</h2>
      <p>Modern web development has undergone a massive evolution. In recent years, frontend architecture shifted heavily towards client-side rendering (CSR) with React single-page applications. While CSR offered fluid interactive experiences, it introduced noticeable trade-offs: massive JavaScript bundle sizes, initial load latency, and complex SEO workarounds.</p>

      <p>Next.js App Router with React Server Components fundamentally resolves these pain points by rendering components on the server closest to your database and edge nodes.</p>

      <h3>Key Advantages for Enterprise Applications</h3>
      <ul>
        <li><strong>Zero-Bundle-Size Server Components:</strong> Server components keep heavy dependencies on the server, drastically reducing the JavaScript sent to client browsers.</li>
        <li><strong>Streaming and Suspense:</strong> Progressively stream UI elements as data resolves on the backend, ensuring instant initial page paints.</li>
        <li><strong>Edge Middleware and Localization:</strong> Execute auth checks, geo-routing, and rewrite rules at edge data centers worldwide with sub-10ms response times.</li>
        <li><strong>Advanced Caching Mechanics:</strong> Next.js automatically caches static routes, fetch requests, and full page payloads, significantly reducing database hits while delivering sub-millisecond page loads.</li>
        <li><strong>Built-in Image Optimization:</strong> Enterprise e-commerce platforms see massive bandwidth reductions and improved Core Web Vitals using the Next.js Image component.</li>
      </ul>

      <blockquote>
        "Architecting enterprise applications with Next.js allows engineering teams to ship faster, lower infrastructure costs, and deliver unmatched lighthouse performance scores."
      </blockquote>

      <h3>Future-Proofing Your Business</h3>
      <p>Choosing Next.js is more than a technical decision; it is a business strategy. Companies scaling from local startups to global enterprises require a framework that handles internationalization, rigorous SEO requirements, and unpredictable traffic spikes.</p>

      <h3>Conclusion</h3>
      <p>Whether you are refactoring legacy monoliths or launching a high-concurrency SaaS platform, Next.js provides the gold standard infrastructure for modern web engineering. Its native support for edge computing and seamless deployment via Vercel or custom Docker containers makes it the undisputed future of enterprise web applications.</p>
       \`;
    } else {
       displayContent = \`<p>\${post.desc || post.title}</p>\`;
    }
  }
`;

  code = code.replace(/return \(\s*<div className="min-h-screen/, contentLogic + '\n  return (\n    <div className="min-h-screen');

  // Replace post.content usage in dangerouslySetInnerHTML
  code = code.replace(
    /dangerouslySetInnerHTML=\{\{\s*__html: post\.content \|\| `<p>\$\{post\.desc \|\| post\.title\}<\/p>`\s*\}\}/,
    `dangerouslySetInnerHTML={{ 
              __html: displayContent 
            }}`
  );

  fs.writeFileSync('src/app/blog/[slug]/page.tsx', code);
}

updateBlogSlugPage();
console.log("Updated blog page successfully.");
