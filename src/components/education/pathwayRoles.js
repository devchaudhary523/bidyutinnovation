import { IconBook2, IconClipboardCheck, IconPuzzle, IconTools } from '@tabler/icons-react'

// The stages named in the curriculum introduction, in the order students meet them.
export const STAGES = ['Foundational Exploration', 'Robotics & Artificial Intelligence', 'Programming', 'Mechatronics, Automation & Emerging Tech']

// Each learning stage combines these four things; `notes` says what each one looks like at every stage.
export const PATHWAY_ROLES = [
  {
    name: 'Structured Lessons',
    Icon: IconBook2,
    view: 'Lessons',
    notes: [
      'Age-appropriate lessons that introduce technology through play and discovery.',
      'Step-by-step lessons on how robots sense, move, and learn.',
      'Concept-first lessons that build coding logic from the ground up.',
      'Lessons that connect mechanics, electronics, and software.',
    ],
  },
  {
    name: 'Practical Projects',
    Icon: IconTools,
    view: 'Projects',
    notes: [
      'Simple builds that make first ideas tangible.',
      'Working robots built and tested in class.',
      'Programs that bring a model to life.',
      'Automated systems built for real tasks.',
    ],
  },
  {
    name: 'Creative Challenges',
    Icon: IconPuzzle,
    view: 'Challenges',
    notes: [
      'Open-ended, play-based puzzles that spark curiosity.',
      'Design a robot to solve a problem you choose.',
      'Logic and debugging puzzles that sharpen thinking.',
      'Open problems that put new technologies to work.',
    ],
  },
  {
    name: 'Assessments',
    Icon: IconClipboardCheck,
    view: 'Assessments',
    notes: [
      'Observation-based checks of early skills.',
      'Quizzes and reviews on robotics and AI concepts.',
      'Coding tasks that show how students think.',
      'Project reviews that show real-world application.',
    ],
  },
]
