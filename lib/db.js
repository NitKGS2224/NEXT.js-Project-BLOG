import path from "path";
import fs, { existsSync } from "fs"

const dbPAth = path.join(process.cwd(), "data", "posts,.json")

function synPost() {

  const existing = path.join(process.cwd(), "data")
  if (!fs.existsSync(existing)) {
    fs.mkdirSync(existing, { recursive: true })
  }
}

export function getPosts() {
  synPost()


  if (!existsSync(dbPAth)) {
    const defaultPost = [

      { id: 1, title: "First Post", excerpt: "Learning Next.js is fun!", content: "This is my first blog post. Next.js makes routing so easy!" },
      { id: 2, title: "Second Post", excerpt: "Server components are cool!", content: "Server components in Next.js are amazing for performance!" },
      { id: 3, title: "Third Post", excerpt: "Dynamic routes are powerful!", content: "Dynamic routes with [id] syntax let us create pages dynamically." },
    ]
        fs.writeFileSync(dbPAth,JSON.stringify(defaultPost , null , 2))
      return defaultPost
  }
}



