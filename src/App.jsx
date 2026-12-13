import { useEffect } from 'react'
import AboutHero from './components/about/AboutHero'
import LeaderMessages from './components/about/LeaderMessages'
import CoreValues from './components/about/CoreValues'
import ContactForm from './components/about/ContactForm'
import BlogPage from './components/blog/BlogPage'
import EducationHero from './components/education/EducationHero'
import EducationStats from './components/education/EducationStats'
import StreamSection from './components/education/StreamSection'
import FeatureSection from './components/education/FeatureSection'
import { SCHOOL_SECTIONS } from './components/education/schoolSections'
import StudentProjects from './components/education/StudentProjects'
import LmsFlow from './components/education/LmsFlow'
import WhatsIncluded from './components/education/WhatsIncluded'
import InsideLabs from './components/education/InsideLabs'
import CurriculumIntegration from './components/education/CurriculumIntegration'
import CompositeLabs from './components/education/CompositeLabs'
import SchoolsTrust from './components/education/SchoolsTrust'
import SchoolCta from './components/education/SchoolCta'
import Testimonials from './components/education/Testimonials'
import RoboticsLabHero from './components/education/RoboticsLabHero'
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
  // A link such as /about#contact lands on its section once the page has drawn.
  useEffect(() => {
    if (window.location.hash) document.querySelector(window.location.hash)?.scrollIntoView()
  }, [])

  if (path === '/education') {
    return (
      <>
        <Navbar />
        <main>
          <EducationHero />
          <EducationStats />
          <StreamSection />
          <div aria-hidden="true" className="bg-white px-5 sm:px-10 lg:px-16">
            <div className="mx-auto h-px max-w-[80rem] bg-linear-to-r from-transparent via-[#d4d4e0] to-transparent" />
          </div>
          <LmsFlow />
          {SCHOOL_SECTIONS.map((s) => (
            <FeatureSection key={s.id} {...s} />
          ))}
          <StudentProjects />
          <Testimonials />
          <div aria-hidden="true" className="bg-white px-5 sm:px-10 lg:px-16">
            <div className="mx-auto h-px max-w-[80rem] bg-linear-to-r from-transparent via-[#d4d4e0] to-transparent" />
          </div>
          <SchoolsTrust />
          <SchoolCta />
        </main>
        <Footer />
      </>
    )
  }

  if (path === '/education/robotics-lab') {
    return (
      <>
        <Navbar />
        <main>
          <RoboticsLabHero />
          <WhatsIncluded />
          <InsideLabs />
          <CurriculumIntegration />
          <CompositeLabs />
          <SchoolCta
            id="build-your-lab"
            title={
              <>
                Let’s Build a Future&#8209;Ready Robotics &amp; AI Lab <span className="text-[#a5a0ff]">for Your School</span>
              </>
            }
            text="Every school has unique educational goals. Our tailored, results-driven solutions help institutions establish Robotics & AI Labs, Composite Labs, and skill-based learning environments supported by structured curriculum, teacher training, and ongoing implementation assistance."
            href="/about#contact"
            cutout
            backdrop="bg-[#f7f7f7]"
            fullWidth
            image="/education/cta-teacher.webp"
            alt="A student and a teacher building a four-wheeled robot together"
            size={[1200, 638]}
          />
        </main>
        <Footer />
      </>
    )
  }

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
