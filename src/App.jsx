import AboutHero from './components/about/AboutHero'
import LeaderMessages from './components/about/LeaderMessages'
import CoreValues from './components/about/CoreValues'
import ContactForm from './components/about/ContactForm'
import BlogPage from './components/blog/BlogPage'
import AiBrain from './components/AiBrain'
import Education from './components/Education'
import Footer from './components/footer/Footer'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Offices from './components/Offices'
import Partners from './components/Partners'
import Robotics from './components/Robotics'
import SideScroll from './components/SideScroll'
import WhyChooseUs from './components/WhyChooseUs'

// There is no router: the page is picked by its address.
const path = window.location.pathname.replace(/\/+$/, '')

function App() {
  if (path === '/blog') {
    return (
      <>
        <Navbar />
        <main>
          <BlogPage />
        </main>
        <Footer />
      </>
    )
  }

  if (path === '/about') {
    return (
      <>
        <Navbar />
        <main>
          <AboutHero />
          <LeaderMessages />
          <CoreValues />
          <Offices
            centered
            title={
              <>
                We are located in <span className="text-brand">5 cities in India</span>
              </>
            }
            intro="Focused on catering our services with infrastructure that provides complete proximity to clients globally. Our global presence makes the world a small place for us."
          />
          <ContactForm />
        </main>
        <Footer />
      </>
    )
  }

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <SideScroll>
          <Robotics />
          <Education />
        </SideScroll>
        <Offices />
        {/* The brain stays put while the next section stacks on top of it. */}
        <div>
          <AiBrain />
          <WhyChooseUs />
        </div>
        <Partners />
      </main>
      <Footer />
    </>
  )
}

export default App
