import Image from "next/image";
import Link from 'next/link';

export default function Home() {
  return (
    <main className = "hero-container">
      <div className = "black-hole-container">
        <a href="/main-page" className="black-hole-link" aria-label="Enter the portal">
  <div className="black-hole-container">
    <div className="black-hole"></div>
  </div>
</a>
      </div>

    


      <section className = "content">
        <h2> Eniola Bamgbelu</h2>
        
        
        
        <h1> Enter the black hole</h1>
      </section>
    </main>
  );
  
}
