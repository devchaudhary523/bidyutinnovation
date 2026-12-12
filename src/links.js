// Page links, taken from the existing Bidyut website.
export const SITE = 'https://bidyut-innovation.vercel.app'

// Entries with "children" also open a dropdown.
export const LINKS = [
  { label: 'Home', href: '/' },
  {
    label: 'Education',
    href: `${SITE}/schools`,
    children: [
      { label: 'Schools overview', href: `${SITE}/schools` },
      { label: 'Curriculum', href: `${SITE}/schools/curriculum` },
      { label: 'Robotics lab', href: `${SITE}/schools/robotics-lab` },
      { label: 'Composite skill labs', href: `${SITE}/schools/programs#composite-skill-labs` },
      { label: 'Teacher training', href: `${SITE}/schools/teacher-training` },
      { label: 'LMS', href: `${SITE}/lms` },
      { label: 'Blog', href: `${SITE}/schools/blog` },
    ],
  },
  {
    label: 'Robotics',
    href: `${SITE}/robotics`,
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
  { label: 'Gallery', href: `${SITE}/gallery` },
  { label: 'Blog', href: '/blog' },
  { label: 'About', href: '/about' },
]

// Footer links, matching the footer on the reference website.
const EMAIL = 'Info@bidyutrobotics.com'

export const FOOTER_COLUMNS = [
  {
    title: 'Education Solutions',
    links: [
      { label: 'Robotics & AI Labs', href: `${SITE}/schools/robotics-lab` },
      { label: 'Composite & Skill Labs', href: `${SITE}/schools/programs#composite-skill-labs` },
      { label: 'STREAM Curriculum & Books', href: `${SITE}/schools/curriculum` },
      { label: 'Teacher Training', href: `${SITE}/schools/teacher-training` },
      { label: 'Digital Learning (LMS)', href: `${SITE}/lms` },
      { label: 'Competitions & Innovation', href: `${SITE}/schools#projects` },
      { label: 'Blog', href: `${SITE}/schools/blog` },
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
      { label: 'Gallery', href: `${SITE}/gallery` },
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
