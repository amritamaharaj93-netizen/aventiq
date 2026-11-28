const fs = require('fs');

let code = fs.readFileSync('src/app/blog/page.tsx', 'utf8');

const regex = /<div className="flex justify-between items-center text-sm text-slate-500 pt-6 border-t border-slate-100 mt-auto font-medium">[\s\S]*?<\/div>\s*<\/div>\s*<\/motion\.article>/;

code = code.replace(regex, `</div>\n                </motion.article>`);

fs.writeFileSync('src/app/blog/page.tsx', code);
console.log("Removed footer from blog page.");
