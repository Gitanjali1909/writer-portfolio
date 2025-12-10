import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { WritingSamples } from "@/components/writing"
import { Services } from "@/components/service"
import { About } from "@/components/about"
import { Experience } from "@/components/experience"  
import { Contact } from "@/components/contact"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <WritingSamples />
      <Services />
      <About />
      <Experience />        
      <Contact />
    </main>
  )
}
