const fs = require('fs');

let code = fs.readFileSync('src/app/blog/[slug]/page.tsx', 'utf8');

// Remove the date block
code = code.replace(
  /<div className="text-xs text-slate-400 font-medium flex items-center gap-1 mt-0\.5">\s*<Calendar size=\{12\} \/> \{post\.date\}\s*<\/div>/,
  ''
);

// Remove the Share2 block
code = code.replace(
  /<div className="flex items-center gap-2">\s*<button[\s\S]*?<Share2 size=\{18\} \/>\s*<\/button>\s*<\/div>/,
  ''
);

fs.writeFileSync('src/app/blog/[slug]/page.tsx', code);
console.log("Removed date and share from frontend.");
