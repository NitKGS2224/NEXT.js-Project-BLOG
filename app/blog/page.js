// app/blog/page.js  (or .tsx)
export default async function BlogPostPage() {
  const res = await fetch('http://localhost:3000/api/posts', { cache: 'no-store' })
  if (!res.ok) {
    throw new Error('Failed to fetch')
  }
  const posts = await res.json()

  return (
    <div>
      <h3>The Blog</h3>
      {posts.map(post => (
        <a key={post.id} href={`/blog/${post.id}`}>
          <h2>This is post heading {post.title}</h2>
          <p>This is post paragraph {post.excerpt}</p>
        </a>
      ))}
    </div>
  )
}
