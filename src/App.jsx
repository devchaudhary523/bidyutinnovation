import { useEffect } from 'react'
import AboutHero from './components/about/AboutHero'
import LeaderMessages from './components/about/LeaderMessages'
import CoreValues from './components/about/CoreValues'
import ContactForm from './components/about/ContactForm'
import BlogPage from './components/blog/BlogPage'
import EducationHero from './components/education/EducationHero'
import CurriculumAlignment from './components/education/CurriculumAlignment'
import CurriculumBooks from './components/education/CurriculumBooks'
import CurriculumIncludes from './components/education/CurriculumIncludes'
import GradeWise from './components/education/GradeWise'
import GalleryShowcase from './components/gallery/GalleryShowcase'
import PathwayStack from './components/education/PathwayStack'
import { PATHWAY_ROLES } from './components/education/pathwayRoles'
import CurriculumStats from './components/education/CurriculumStats'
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
import ProgramsList from './components/education/ProgramsList'
import PageHero from './components/education/PageHero'
import LmsAccess from './components/education/LmsAccess'
import ApproachTimeline from './components/education/ApproachTimeline'
import TeacherConfidence from './components/education/TeacherConfidence'
import TrainingApproach from './components/education/TrainingApproach'
import RoboticsHero from './components/robotics/RoboticsHero'
import RoboticsEngineering from './components/robotics/RoboticsEngineering'
import RoboticsLineup from './components/robotics/RoboticsLineup'
import RoboticsShowcase from './components/robotics/RoboticsShowcase'
import QuadrupedHero from './components/robotics/QuadrupedHero'
import QuadrupedList from './components/robotics/QuadrupedList'
import AiBrain from './components/AiBrain'
import Education from './components/Education'
import Footer from './components/footer/Footer'
import Hero from './components/Hero'
import { SITE } from './links'
import roboticsEngineeringVideo from './assets/Robot_waving_hand_greeting_923a0271_1080p.mp4'
import roboticsHeroVideo from './assets/Robotics_commercial_production_p…_a554859d_gwr_video_mvp.mp4'
import Navbar from './components/Navbar'
import Offices from './components/Offices'
import Partners from './components/Partners'
import Robotics from './components/Robotics'
import SideScroll from './components/SideScroll'
import WhyChooseUs from './components/WhyChooseUs'

const ROBOTICS_TITLES = ['Intelligence Redefined', 'Engineering Robotics', 'Innovative Learning']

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

  if (path === '/education/solutions') {
    return (
      <>
        <Navbar />
        <main>
          <PageHero
            crumbs={[{ label: 'Home', href: '/' }, { label: 'Education Solutions' }]}
            titleTop="Complete Robotics, AI & STREAM"
            titleAccent="Education Solutions for Schools"
            text="Bidyut Innovation offers integrated educational solutions combining Robotics & AI Labs, Composite Labs, STREAM curriculum, teacher training, digital learning, and skill-based education. Our programmes help schools create engaging, practical, and future-ready learning environments."
            ticker={['Robotics & AI Labs', 'STREAM Curriculum & Books', 'Composite & Skill Labs', 'Teacher Training & Support', 'Digital Learning (LMS)', 'Competitions & Innovation']}
            video="/education/solutions-hero.mp4"
            poster="/education/solutions-hero.webp"
            videoLabel="Students running a wheeled robot built from a kit on a competition mat"
          />
          <ProgramsList />
          <SchoolCta
            id="build-your-environment"
            title={
              <>
                Let’s Build a Future-Ready <span className="text-[#a5a0ff]">Learning Environment</span>
              </>
            }
            text="Every school has unique educational goals. Our tailored, results-driven solutions help institutions identify the right combination of Robotics & AI Labs, Composite Labs, structured curriculum, teacher training, and future-ready skills development programmes to create an engaging and innovative learning environment."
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

  if (path === '/education/lms') {
    return (
      <>
        <Navbar />
        <main>
          <PageHero
            crumbs={[{ label: 'Home', href: '/' }, { label: 'Education Solutions', href: '/education/solutions' }, { label: 'Digital Learning (LMS)' }]}
            titleTop="Learning that runs on"
            titleAccent="the same rails."
            text="Bidyut Innovation’s Learning Management System supports structured Robotics, AI, Coding, and STREAM Education through accessible digital learning resources. The platform helps educators deliver consistent learning experiences while providing students with resources that support classroom instruction and hands-on projects."
            primary="Continue to LMS Login"
            primaryHref="https://lms.bidyutinnovation.com"
            secondary="Ask About LMS Access"
            ticker={['Digital Lessons & Learning Resources', 'Project Demonstrations & Video Tutorials', 'Assessments & Learning Activities', 'Teacher Resources & Academic Support']}
            image="/education/lms-laptop.webp"
            videoLabel="The Bidyut LMS on a laptop"
          />
          <LmsFlow
            id="inside-the-platform"
            pill="Inside the platform"
            title={
              <>
                Built around{' '}
                <span className="bg-linear-to-r from-[#7c3aed] to-[#4f46e5] bg-clip-text text-transparent">the lab.</span>
              </>
            }
            buttons={false}
            showDesc
          />
          <LmsAccess />
          <SchoolCta
            id="lms-access-help"
            title={
              <>
                No access yet? Ask about <span className="text-[#a5a0ff]">LMS access for your school.</span>
              </>
            }
            text="Access is issued to schools as part of a lab deployment. Talk to our team about bringing Innovation LMS to your classrooms."
            href="/about#contact"
            primary="Ask About LMS Access"
            secondary="Talk to Our Experts"
            centered
            backdrop="bg-[#f7f7f7]"
            fullWidth
          />
        </main>
        <Footer />
      </>
    )
  }

  if (path === '/gallery') {
    return (
      <>
        <Navbar />
        <main>
          <PageHero
            crumbs={[{ label: 'Home', href: '/' }, { label: 'Inspiring Gallery' }]}
            titleTop="Innovation"
            titleAccent="through tech."
            text="For over 12 years, Bidyut Innovation has been at the forefront of transforming robotics education in India. We have empowered 45,000+ students and transformed 30+ schools with cutting-edge technology and hands-on learning experiences."
            primary="Explore the Archive"
            primaryHref="#archive"
            secondary="Talk to Engineering"
            ticker={['45,000+ Students Empowered', '30+ Schools Transformed', '38 Photos in the Archive']}
            video="/education/robotics-lab.mp4"
            poster="/education/lab.webp"
            videoLabel="A robotics and AI lab set up in a school classroom"
          />
          <GalleryShowcase />
          <SchoolCta
            id="join-the-archive"
            title={
              <>
                Want your school <span className="text-[#a5a0ff]">in this archive?</span>
              </>
            }
            text="Every image here started as a conversation about a room, a timetable and a group of students."
            href="/about#contact"
            primary="Talk to Engineering"
            secondary="Schools & Education"
            centered
            alignLeft
            backdrop="bg-[#f7f7f7]"
            fullWidth
          />
        </main>
        <Footer />
      </>
    )
  }

  if (path === '/education/stream-curriculum') {
    return (
      <>
        <Navbar />
        <main>
          <PageHero
            crumbs={[{ label: 'Home', href: '/' }, { label: 'Education Solutions', href: '/education/solutions' }, { label: 'STREAM Curriculum & Books' }]}
            titleTop="Future-Ready Robotics, AI & STREAM"
            titleAccent="Curriculum for KG–Grade 12"
            text="Bidyut Innovation offers a comprehensive, grade-wise curriculum integrating Robotics, Artificial Intelligence, Coding, Computer Education, and STREAM learning from Kindergarten to Grade 12. Our structured approach combines conceptual understanding, hands-on projects, practical activities, and emerging technologies to develop creativity, critical thinking, problem-solving abilities, and future-ready skills."
            primary="Explore Grade Wise Curriculum"
            primaryHref="#grade-wise"
            secondary="Talk to Our Robotics Experts"
            ticker={['KG–12 Grade-Wise Curriculum', 'Robotics, AI & STREAM', 'NEP & NCF Alignment']}
            video="/education/robotics-lab.mp4"
            poster="/education/lab-gallery/students-pneumatics-project.webp"
            videoLabel="Students building a pneumatics project in a school robotics lab"
          />
          <CurriculumStats />
          <LmsFlow
            id="curriculum-pathway"
            pill="Curriculum introduction"
            title={
              <>
                A Complete Learning Pathway from
                <span className="block bg-linear-to-r from-[#7c3aed] to-[#4f46e5] bg-clip-text text-transparent">Foundational to Advanced Technologies</span>
              </>
            }
            text="Our progressive curriculum introduces students to technology through age-appropriate learning experiences, beginning with foundational exploration and gradually advancing towards Robotics, Artificial Intelligence, Programming, Mechatronics, Automation, and emerging technologies. Each learning stage combines structured lessons, practical projects, creative challenges, and assessments to encourage meaningful learning and real-world application."
            roles={PATHWAY_ROLES}
            panelTitle="Learning Pathway"
            body={(role) => <PathwayStack role={role} />}
            showCards={false}
            compactTitle
            buttons={false}
          />
          <GradeWise />
          <CurriculumIncludes />
          <CurriculumBooks />
          <CurriculumAlignment />
          <StudentProjects
            id="student-projects"
            stacked
            title={
              <>
                From Classroom Concepts to{' '}
                <span className="block bg-linear-to-r from-[#a78bfa] to-[#818cf8] bg-clip-text text-transparent">Real-World Innovation</span>
              </>
            }
            text="Students explore Robotics, AI, and STREAM concepts by designing, assembling, programming, testing, and improving practical models that connect classroom knowledge with real-world applications."
            cta={{ label: 'Explore Student Projects', href: `${SITE}/schools#projects` }}
          />
          <FeatureSection
            id="teacher-implementation"
            label="Teacher training & implementation"
            titleTop="Empowering Educators to"
            titleAccent="Deliver Future-Ready Learning"
            paragraphs={['Bidyut Innovation supports teachers through practical training, project demonstrations, structured lesson planning, curriculum orientation, and ongoing academic guidance. Our implementation approach helps schools deliver Robotics, AI, and STREAM learning experiences.']}
            featuresTitle={null}
            features={['Practical, hands-on training', 'Project demonstrations', 'Structured lesson planning', 'Curriculum orientation', 'Ongoing academic guidance']}
            cta="Explore Teacher Training & Support"
            ctaHref="/education/teacher-training"
            image="/education/teachers.webp"
            alt="Two teachers assembling a robotics project during Bidyut teacher training"
            flip
          />
          <SchoolCta
            id="build-your-curriculum"
            title={
              <>
                Let’s Build a Future&#8209;Ready <span className="text-[#a5a0ff]">Curriculum for Your School.</span>
              </>
            }
            text="Every school has unique academic goals. Our tailored, results-driven curriculum solutions integrate Robotics, Artificial Intelligence, Coding, Computer Education, and STREAM learning into a structured educational pathway from Kindergarten to Grade 12. Supported by hands-on projects, teacher training, digital learning resources, and ongoing implementation assistance, our approach helps schools create engaging and future-ready learning experiences."
            href="/about#contact"
            primary="Let’s Build Your Robotics Lab"
            secondary="Talk to Our Robotics Experts"
            centered
            backdrop="bg-[#f7f7f7]"
            fullWidth
          />
        </main>
        <Footer />
      </>
    )
  }

  if (path === '/education/teacher-training') {
    return (
      <>
        <Navbar />
        <main>
          <PageHero
            crumbs={[{ label: 'Home', href: '/' }, { label: 'Education Solutions', href: '/education/solutions' }, { label: 'Teacher Training & Support' }]}
            titleTop="Empowering Teachers Through"
            titleAccent="Practical Robotics & AI Training"
            text="Bidyut Innovation provides comprehensive, hands-on teacher training in Robotics, Artificial Intelligence, Coding, Computer Education, and STREAM learning. Our programmes equip educators with practical technical knowledge, structured teaching resources, and the confidence to deliver engaging, project-based classroom experiences."
            primary="Train Your Teachers"
            secondary="Talk to Our Training Team"
            ticker={['Hands-On Training', 'Structured Learning', 'Ongoing Support']}
            video="/education/teacher-training.mp4"
            poster="/education/lab-gallery/educators-building-model.webp"
            videoLabel="Teachers building a model with robotics kits in a training session"
          />
          <div aria-hidden="true" className="bg-white px-5 sm:px-10 lg:px-16">
            <div className="mx-auto h-px max-w-[80rem] bg-linear-to-r from-transparent via-[#d4d4e0] to-transparent" />
          </div>
          <TrainingApproach />
          <ApproachTimeline />
          <TeacherConfidence />
          <Testimonials />
          <SchoolCta
            id="empower-teachers"
            title={
              <>
                Empower Your Teachers to Inspire <span className="text-[#a5a0ff]">Future Innovators</span>
              </>
            }
            text="Equip your educators with the practical knowledge, technical skills, and teaching resources needed to deliver engaging Robotics, AI, Coding, and STREAM education. Let Bidyut Innovation help your school build a confident and future‑ready teaching team."
            href="/about#contact"
            centered
            fullWidth
          />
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
          <PageHero />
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

  if (path === '/robotics/quadrupeds') {
    // The names, tags and lines are those on the main site's product list; so are its pictures (it reuses one for several platforms, and has none for two).
    const wheeled = { img: '/robotics/quadrupeds/b2.webp', alt: 'Unitree wheeled-leg quadruped robot' }
    const robots = [
      { name: 'Unitree B2', tags: ['Industry'], ...wheeled, desc: 'Smart robotics for real-world challenges.' },
      { name: 'Unitree B2-W', tags: ['Industry'], desc: 'Industrial intelligence on four legs.' },
      { name: 'Unitree A2', tags: ['Industry', 'Research'], ...wheeled, desc: 'Powerful robots for real-world challenges.' },
      { name: 'Unitree A2-W', tags: ['Industry', 'Research'], ...wheeled, desc: 'Legged agility, wheeled efficiency.' },
      { name: 'Unitree GO2', tags: ['Education'], img: '/robotics/quadrupeds/go2-arm.webp', alt: 'Unitree Go2 quadruped with a robotic arm on its back', desc: 'Next-level robotics for education.' },
      { name: 'Unitree GO2-W', tags: ['Education', 'Research'], desc: 'Next-gen all-terrain robotics.' },
    ].map((r) => ({ ...r, href: '/about#contact' }))
    const total = robots.length
    return (
      <>
        <Navbar />
        <main>
          <QuadrupedHero
            image="/robotics/quadruped-hero.webp"
            mobileImage="/robotics/quadruped-hero-mobile.webp"
            alt="A grey four-legged robot standing on a rocky ridge above misty purple mountains"
            crumbs={[{ label: 'Home', href: '/' }, { label: 'Robotics & Industry · Quadrupeds' }]}
            title="All-terrain mobility, autonomous payload."
            text="Agile quadruped robot platforms equipped with autonomous navigation, high payload capacity, and extreme terrain traversal for industrial security, inspection, and education."
            stats={[
              { label: 'Platform family', value: 'Quadrupeds' },
              { label: 'Total platforms', value: String(total) },
              { label: 'Mobility', value: 'All-Terrain 3D LiDAR' },
            ]}
          />
          <QuadrupedList robots={robots} groups={['Industry', 'Education', 'Research']} heading="Choose your quadruped platform" text="From classroom-ready companions to industrial inspectors, every platform is specified, integrated and supported by our engineers." />
          <SchoolCta
            id="quadruped-enquiry"
            title={
              <>
                Tell us what <span className="text-[#a5a0ff]">needs automating.</span>
              </>
            }
            text="Send us the task, the environment and the constraints. We will come back with a platform recommendation and a configuration."
            href="/about#contact"
            secondaryHref="/robotics"
            primary="Talk to the Engineer"
            secondary="See all robotics"
            centered
            backdrop="bg-[#f7f7f7]"
            fullWidth
          />
        </main>
        <Footer />
      </>
    )
  }

  if (path === '/robotics') {
    return (
      <>
        <Navbar />
        <main>
          <RoboticsHero
            video={roboticsHeroVideo}
            label="Bidyut Innovation robots in action"
            titles={ROBOTICS_TITLES}
            text="Humanoids, quadrupeds and collaborative arms for classrooms, research labs and industry."
          />
          <RoboticsEngineering video={roboticsEngineeringVideo} label="A humanoid robot waving hello" />
          <RoboticsLineup />
          <RoboticsShowcase
            rows={[
              {
                portrait: { src: '/engineering/humanoid.webp', alt: 'Humanoid robot seen from a three-quarter angle', focus: [0.5, 0.25] },
                clips: [
                  { src: roboticsEngineeringVideo, label: 'A humanoid greeting the camera' },
                  { src: roboticsHeroVideo, label: 'A humanoid in close-up' },
                  { src: '/engineering/robot-retail.mp4', label: 'A robot working among supermarket shelves' },
                ],
              },
              {
                portrait: { src: '/engineering/quadruped.webp', alt: 'Unitree four-legged robot', focus: [0.5, 0.7] },
                clips: [
                  { src: '/engineering/robot-video.mp4', label: 'A four-legged robot being operated outdoors' },
                  { src: 'https://bidyutinnovation.com/videos/C5275.MP4', label: 'A fire-rescue robot spraying water' },
                ],
              },
            ]}
          />
          <Partners
            only="industry"
            heading="Powering industrial automation & research across the globe"
            text="From premier manufacturing facilities to advanced research labs, our robotics platforms operate across top-tier industrial environments."
          />
          <SchoolCta
            id="robotics-enquiry"
            title={
              <>
                Tell us what <span className="text-[#a5a0ff]">needs automating.</span>
              </>
            }
            text="Send us the task, the environment and the constraints. We will come back with a platform recommendation and a configuration."
            href="/about#contact"
            secondaryHref="#robotics"
            primary="Talk to the Engineer"
            secondary="See products"
            centered
            backdrop="bg-[#f7f7f7]"
            fullWidth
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
