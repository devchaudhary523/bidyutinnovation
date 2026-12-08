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

function App() {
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
