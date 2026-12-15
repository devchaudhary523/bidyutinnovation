// Page links, taken from the existing Bidyut website.
export const SITE = 'https://bidyut-innovation.vercel.app'

const ROBOT_IMG = (name) => `/archive-photos/${name}.webp`

// Entries with "children" also open a dropdown.
export const LINKS = [
  { label: 'Home', href: '/' },
  {
    label: 'Education',
    href: '/education',
    // The wide dropdown on desktop. `children` is what the mobile menu lists.
    mega: {
      heading: 'Education solutions',
      items: [
        { label: 'Robotics & AI Labs', desc: 'Complete lab solutions with robotic components, installation, and implementation support.', icon: 'robot', href: '/education/robotics-lab' },
        { label: 'Composite & Skill Labs', desc: 'Integrated learning spaces supporting practical education, vocational skills, and Kaushal Bodh.', icon: 'tools', href: `${SITE}/schools/programs#composite-skill-labs` },
        { label: 'STREAM Curriculum & Books', desc: 'Grade-wise Robotics, AI, and Computer Education aligned with NEP 2020 and NCF.', icon: 'books', href: '/education/stream-curriculum' },
        { label: 'Teacher Training & Support', desc: 'Hands-on educator training, curriculum implementation, and ongoing academic support.', icon: 'teacher', href: '/education/teacher-training' },
        { label: 'Digital Learning (LMS)', desc: 'Digital lessons, project videos, assessments, and teacher resources.', icon: 'lms', href: '/education/lms' },
        { label: 'Competitions & Innovation', desc: 'Robotics competitions, student projects, exhibitions, and innovation challenges.', icon: 'trophy', href: `${SITE}/schools#projects` },
        { label: 'Education Blog', desc: 'Stories, guides, and ideas on robotics, AI, and hands-on learning in schools.', icon: 'blog', href: '/blog#education' },
      ],
      all: { label: 'View all Education Solutions', href: '/education/solutions' },
    },
    children: [
      { label: 'Schools overview', href: `${SITE}/schools` },
      { label: 'Curriculum', href: '/education/stream-curriculum' },
      { label: 'Robotics lab', href: '/education/robotics-lab' },
      { label: 'Composite skill labs', href: `${SITE}/schools/programs#composite-skill-labs` },
      { label: 'Teacher training', href: '/education/teacher-training' },
      { label: 'LMS', href: '/education/lms' },
      { label: 'Blog', href: '/blog#education' },
    ],
  },
  {
    label: 'Robotics',
    href: `${SITE}/robotics`,
    // The three-column dropdown on desktop: category > group > robots. `children` is what the mobile menu lists.
    robotics: {
      heading: 'Robotics solutions',
      categories: [
        {
          label: 'Humanoids',
          icon: 'robot',
          desc: 'Bipedal robots for work, teaching and research.',
          groups: [
            { label: 'Industry', icon: 'factory', desc: 'Deployed on the job.', robots: [{ name: 'Unitree H1', img: ROBOT_IMG('robots-07'), href: `${SITE}/robotics/humanoids` }] },
            {
              label: 'Education',
              icon: 'books',
              desc: 'For classrooms and labs.',
              robots: [
                { name: 'G1 Educational Humanoid', img: ROBOT_IMG('robots-08'), href: `${SITE}/robotics/humanoids`, models: ['G1 Basic', 'G1 EDU U1', 'G1 EDU U2', 'G1 EDU U3', 'G1 EDU U4', 'G1 EDU U5', 'G1 EDU U6', 'G1 EDU U7', 'G1 EDU U8'] },
                { name: 'Unitree R1', img: ROBOT_IMG('robots-08'), href: `${SITE}/robotics/humanoids` },
              ],
            },
            {
              label: 'Research',
              icon: 'flask',
              desc: 'Open platforms for R&D.',
              robots: [
                { name: 'Unitree H1', img: ROBOT_IMG('robots-07'), href: `${SITE}/robotics/humanoids` },
                { name: 'Unitree G1', img: ROBOT_IMG('robots-08'), href: `${SITE}/robotics/humanoids` },
              ],
            },
          ],
        },
        {
          label: 'Quadrupeds',
          icon: 'paw',
          desc: 'Four-legged robots for inspection and learning.',
          groups: [
            {
              label: 'Industry',
              icon: 'factory',
              desc: 'Deployed on the job.',
              robots: [
                { name: 'Unitree B2', img: ROBOT_IMG('robots-04'), href: `${SITE}/robotics/quadrupeds` },
                { name: 'Unitree B2-W', img: ROBOT_IMG('robots-05'), href: `${SITE}/robotics/quadrupeds` },
              ],
            },
            { label: 'Education', icon: 'books', desc: 'For classrooms and labs.', robots: [{ name: 'Unitree Go2', img: ROBOT_IMG('robots-01'), href: `${SITE}/robotics/quadrupeds`, models: ['Go2 Air', 'Go2 Pro', 'Go2 EDU'] }] },
            {
              label: 'Research',
              icon: 'flask',
              desc: 'Open platforms for R&D.',
              robots: [
                { name: 'Unitree Go2 with arm', img: ROBOT_IMG('robots-02'), href: `${SITE}/robotics/quadrupeds` },
                { name: 'Unitree B2', img: ROBOT_IMG('robots-04'), href: `${SITE}/robotics/quadrupeds` },
              ],
            },
          ],
        },
        {
          label: 'Cobots',
          icon: 'tool',
          desc: 'Robotic arms that work safely beside people.',
          groups: [
            { label: 'Industry', icon: 'factory', desc: 'Deployed on the job.', robots: [{ name: 'Unitree Z1', img: ROBOT_IMG('robots-03'), href: `${SITE}/robotics/cobots` }] },
            { label: 'Education', icon: 'books', desc: 'For classrooms and labs.', robots: [{ name: 'Unitree Z1', img: ROBOT_IMG('robots-03'), href: `${SITE}/robotics/cobots` }] },
            { label: 'Research', icon: 'flask', desc: 'Open platforms for R&D.', robots: [{ name: 'Unitree Z1', img: ROBOT_IMG('robots-03'), href: `${SITE}/robotics/cobots` }] },
          ],
        },
      ],
    },
    children: [
      { label: 'Robotics overview', href: `${SITE}/robotics` },
      { label: 'Humanoids', href: `${SITE}/robotics/humanoids` },
      { label: 'Quadrupeds', href: `${SITE}/robotics/quadrupeds` },
      { label: 'Cobots', href: `${SITE}/robotics/cobots` },
      { label: 'Solutions', href: `${SITE}/robotics/solutions` },
      { label: 'Research', href: `${SITE}/robotics/research` },
      { label: 'Blog', href: `${SITE}/robotics/blog` },
    ],
  },
  { label: 'Gallery', href: '/gallery' },
  { label: 'LMS', href: '/education/lms' },
  { label: 'Blog', href: '/blog' },
  { label: 'About', href: '/about' },
]

// Footer links, matching the footer on the reference website.
const EMAIL = 'Info@bidyutrobotics.com'

export const FOOTER_COLUMNS = [
  {
    title: 'Education Solutions',
    links: [
      { label: 'Robotics & AI Labs', href: '/education/robotics-lab' },
      { label: 'Composite & Skill Labs', href: `${SITE}/schools/programs#composite-skill-labs` },
      { label: 'STREAM Curriculum & Books', href: '/education/stream-curriculum' },
      { label: 'Teacher Training', href: '/education/teacher-training' },
      { label: 'Digital Learning (LMS)', href: '/education/lms' },
      { label: 'Competitions & Innovation', href: `${SITE}/schools#projects` },
      { label: 'Blog', href: '/blog#education' },
    ],
  },
  {
    title: 'Robotic Automation',
    links: [
      { label: 'Humanoid Robots', href: `${SITE}/robotics/humanoids` },
      { label: 'Quadruped Robots', href: `${SITE}/robotics/quadrupeds` },
      { label: 'Robotic Arms & Cobots', href: `${SITE}/robotics/cobots` },
      { label: 'Research & Development', href: `${SITE}/robotics/research` },
      { label: 'Industrial Automation', href: `${SITE}/robotics/solutions` },
      { label: 'Blog', href: `${SITE}/robotics/blog` },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us', href: '/about' },
      { label: 'Our Projects', href: `${SITE}/schools#projects` },
      { label: 'Gallery', href: '/gallery' },
  { label: 'LMS', href: '/education/lms' },
      { label: 'Careers', href: `mailto:${EMAIL}?subject=Careers` },
      { label: 'Contact Us', href: `${SITE}/contact` },
    ],
  },
]

export const CONTACT_EMAIL = EMAIL

export const LEGAL_LINKS = [
  { label: 'Privacy Policy', href: `${SITE}/privacy-policy` },
  { label: 'Terms of Service', href: `${SITE}/terms-of-service` },
  { label: 'Refund Policy', href: `${SITE}/refund-policy` },
]

export const SOCIAL_LINKS = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/bidyutinnovation/' },
  { label: 'Instagram', href: 'https://www.instagram.com/bidyutinnovation' },
  { label: 'YouTube', href: 'https://www.youtube.com/@BidyutRobotics' },
]
