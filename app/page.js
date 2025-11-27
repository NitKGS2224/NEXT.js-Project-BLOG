import Image from "next/image";

export default function Home() {
  return (

      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black ">
   
   <h2>Next Project </h2>
   <p>This page is HomePage</p>
   <hr />
   <a href="/blog" 
   className="hover:text-blue-500"
   >Go to blog </a>
      </main>
    
  );
}
