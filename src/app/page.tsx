import Image from 'next/image'
import './globals.css'

export default function Home() {
  return (
    <div className="container">
      <header className="header">
        <h1>My Simple Next.js Site</h1>
      </header>

      <main className="main">
        <div className="content">
          <h2>Welcome to our homepage</h2>
          <div className="image-container">
            <Image 
            src="/ai3.jpg" 
            alt="Sample website image" 
            width={500} 
            height={300} 
            
            />
          </div>
          <p>This is a simple Next.js 14+ project built with TypeScript and vanilla CSS.</p>
        </div>
      </main>

      <footer className="footer">
        <p>&copy; 2024 My Simple Next.js Site. All rights reserved.</p>
      </footer>
    </div>
  )
}