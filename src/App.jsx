import AiBrain from './components/AiBrain'
import Education from './components/Education'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Robotics from './components/Robotics'
import SideScroll from './components/SideScroll'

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
        <AiBrain />
      </main>
    </>
  )
}

export default App
