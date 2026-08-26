const fs = require('fs');
const path = require('path');

const xmlPath = path.join(__dirname, 'WordPress.2026-08-25.xml');
const xml = fs.readFileSync(xmlPath, 'utf8');

const itemRegex = /<item>([\s\S]*?)<\/item>/g;
let match;
const posts = [];
const pages = [];
const attachments = {};

while ((match = itemRegex.exec(xml)) !== null) {
  const item = match[1];
  
  const getTag = (tag) => {
    const m = item.match(new RegExp('<' + tag.replace(':', '\\:') + '>([\\s\\S]*?)<\\/' + tag.replace(':', '\\:') + '>'));
    if (!m) return '';
    return m[1].replace(/^<!\[CDATA\[/, '').replace(/\]\]>$/, '').trim();
  };

  const postType = getTag('wp:post_type');
  const postStatus = getTag('wp:status');
  const postId = getTag('wp:post_id');
  const title = getTag('title');
  const content = getTag('content:encoded');
  const excerpt = getTag('excerpt:encoded');
  const postDate = getTag('wp:post_date');
  const postName = getTag('wp:post_name');
  const attachmentUrl = getTag('wp:attachment_url');

  if (postType === 'attachment') {
    attachments[postId] = attachmentUrl;
  }

  // Extract categories
  const categories = [];
  const catRegex = /<category domain="category" nicename="[^"]*"><!\[CDATA\[(.*?)\]\]><\/category>/g;
  let cm;
  while ((cm = catRegex.exec(item)) !== null) {
    categories.push(cm[1]);
  }

  // Extract thumbnail ID
  const thumbMatch = item.match(/<wp:meta_key><!\[CDATA\[_thumbnail_id\]\]><\/wp:meta_key>\s*<wp:meta_value><!\[CDATA\[(\d+)\]\]><\/wp:meta_value>/);
  const thumbId = thumbMatch ? thumbMatch[1] : null;

  if (postType === 'post' && postStatus === 'publish') {
    // Clean text excerpt
    const plainText = content.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    const cleanExcerpt = excerpt || plainText.slice(0, 180) + '...';

    posts.push({
      id: postId,
      slug: postName || `post-${postId}`,
      title: title,
      content: content,
      excerpt: cleanExcerpt,
      date: postDate ? postDate.split(' ')[0] : '2024-05-01',
      categories: categories.length ? categories : ['أخبار المبادرة'],
      thumbId: thumbId
    });
  } else if (postType === 'page' && postStatus === 'publish') {
    pages.push({
      id: postId,
      slug: postName,
      title: title,
      content: content
    });
  }
}

// Map attachment URLs
posts.forEach(p => {
  if (p.thumbId && attachments[p.thumbId]) {
    p.image = attachments[p.thumbId];
  }
});

// Ensure src/data dir
const dataDir = path.join(__dirname, 'src', 'data');
fs.mkdirSync(dataDir, { recursive: true });

fs.writeFileSync(path.join(dataDir, 'posts.json'), JSON.stringify(posts, null, 2), 'utf8');
fs.writeFileSync(path.join(dataDir, 'pages.json'), JSON.stringify(pages, null, 2), 'utf8');
fs.writeFileSync(path.join(dataDir, 'attachments.json'), JSON.stringify(attachments, null, 2), 'utf8');

console.log(`✅ Extracted ${posts.length} published posts and ${pages.length} pages.`);
console.log(`Saved to ${dataDir}`);
