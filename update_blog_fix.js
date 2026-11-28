const fs = require('fs');

let code = fs.readFileSync('src/app/blog/[slug]/page.tsx', 'utf8');

// I need to undo the messed up replacement and do it right.
// The messed up part is inside `if (isLoading || !post) {`

code = code.replace(/if \(isLoading \|\| !post\) \{[\s\S]*?let displayContent = post\.content;/, `if (isLoading || !post) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-8">
        <div className="text-center text-slate-500 font-bold text-lg animate-pulse">Loading article...</div>
      </div>
    )
  }

  let displayContent = post?.content || "";`);

// I also need to replace `post.desc` with `post?.desc` and `post.title` with `post?.title` and `post.slug` with `post?.slug` just to be super safe.
code = code.replace(/post\.desc/g, 'post?.desc');
code = code.replace(/post\.title/g, 'post?.title');
code = code.replace(/post\.slug/g, 'post?.slug');

fs.writeFileSync('src/app/blog/[slug]/page.tsx', code);
