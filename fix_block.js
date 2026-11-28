const fs = require('fs');
let code = fs.readFileSync('src/app/blog/[slug]/page.tsx', 'utf8');

const badBlock = `  return (
    <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-8">
        <div className="text-center text-slate-500 font-bold text-lg animate-pulse">Loading article...</div>
      </div>
    )
  }`;

code = code.replace(badBlock, '');
fs.writeFileSync('src/app/blog/[slug]/page.tsx', code);
console.log("Removed bad block");
