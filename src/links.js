// Page links, taken from the existing Bidyut website.
export const SITE = 'https://bidyut-innovation.vercel.app'

// Entries with "children" show a "+" and open a dropdown.
export const LINKS = [
  { label: 'Home', href: SITE },
  {
    label: 'Education',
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
  { label: 'About', href: `${SITE}/about` },
]
