export default function Navigation() {
  return (
    <nav className="bg-gray-800 text-white p-4">
      <div className="max-w-6xl mx-auto flex gap-6">
        <a href="/" className="hover:text-blue-300 transition">
          Home
        </a>
        <a href="/blog" className="hover:text-blue-300 transition">
          Blog
        </a>
        <a href="/api/posts" className="hover:text-blue-300 transition" target="_blank">
          API
        </a>
      </div>
    </nav>
  );
}