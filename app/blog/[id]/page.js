// This page will handle routes like /blog/1, /blog/2, etc.

import LikeButon from "../../components/LikeButton";

const posts = {
  1: {
    id: 1,
    title: "First Post",
    content: "This is my first blog post. Next.js makes routing so easy with file-based routing!"
  },
  2: {
    id: 2,
    title: "Second Post",
    content: "Server components in Next.js are amazing. They render on the server for better performance!"
  },
  3: {
    id: 3,
    title: "Third Post",
    content: "Dynamic routes with [id] syntax let us create pages for any blog post dynamically."
  },
};
export default function myBlogParam({ params }) {
  const post = posts[params.id]

  if (!post) {
    return (
      <div><h1>page is not found</h1>
        <a href="/blog">Go to Blog</a>
      </div>
    )
  }
  return (
    <article>
      <h2>this is heading :{post.title}</h2>
      <p>this is content: {post.content}</p>
      <LikeButon postId={post.id}/>
      <a href="/">Go to Home</a>
    </article>
  )
}