import Resume from '../models/Resume.js';

const demoResume = {
  title: 'Frontend Engineer Resume',
  personal: {
    fullName: 'Vasu Dev',
    role: 'Frontend / MERN Developer',
    email: 'vasu@example.com',
    phone: '+91 00000 00000',
    location: 'India',
    summary:
      'Frontend-focused MERN developer building responsive products with React, Node.js, styled-components, and real-world API integrations.'
  },
  skills: ['React', 'Node.js', 'Express', 'MongoDB', 'JavaScript', 'styled-components', 'Redux Toolkit'],
  experience: [
    {
      company: 'Coursi Academy',
      role: 'Frontend Developer',
      period: '2024 - Present',
      highlights: ['Built course pages with detailed info', 'Improved UI experience', 'Integrated data handling workflows']
    }
  ],
  projects: [
    {
      name: 'Smart E-commerce',
      stack: 'React, Node, Express, MongoDB',
      description: 'Built a modern shopping experience with cart, wishlist, search, and API-based product data.',
      impact: 'Improved project depth and portfolio quality.',
      link: ''
    }
  ]
};

export const getMyResume = async (req, res) => {
  try {
    const resume = await Resume.findOne({ user: req.user.id }).sort({ updatedAt: -1 });
    res.json(resume || demoResume);
  } catch (error) {
    res.json(demoResume);
  }
};

export const saveMyResume = async (req, res) => {
  try {
    const existing = await Resume.findOne({ user: req.user.id }).sort({ updatedAt: -1 });
    let resume;
    if (existing) {
      resume = await Resume.findByIdAndUpdate(existing._id, { ...req.body, user: req.user.id }, { new: true });
    } else {
      resume = await Resume.create({ ...req.body, user: req.user.id });
    }
    res.json(resume);
  } catch (error) {
    res.status(500).json({ message: 'Unable to save resume', error: error.message });
  }
};
