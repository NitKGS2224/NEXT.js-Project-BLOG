

import { NextResponse } from 'next/server';

const posts = [
  { id: 1, title: "First Post", excerpt: "Learning Next.js is fun!" },
  { id: 2, title: "Second Post", excerpt: "Server components are cool!" },
  { id: 3, title: "Third Post", excerpt: "Dynamic routes are powerful!" },
];

// Handle GET requests
export async function GET() {
  return NextResponse.json(posts);
}

// Handle POST requests (optional - to create new posts)
export async function POST(request) {
  const newPost = await request.json();
  posts.push({ id: posts.length + 1, ...newPost });
  return NextResponse.json({ message: "Post created", post: newPost }, { status: 201 });
}