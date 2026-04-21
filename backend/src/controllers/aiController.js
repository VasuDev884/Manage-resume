export const optimizeResume = async (req, res) => {
  const { jobDescription = '', resume = {} } = req.body;

  const role = resume?.personal?.role || 'Frontend / MERN Developer';

  const suggestions = {
    summary:
      `Results-focused ${role} with experience building polished user interfaces, API-driven products, and scalable full-stack solutions. Strong fit for roles needing React, performance optimization, and product-minded execution.`,
    skills: ['React', 'JavaScript', 'Node.js', 'Express', 'MongoDB', 'REST APIs', 'Styled Components', 'Performance Optimization'],
    projects: [
      'Built a smart e-commerce platform with API-powered product feeds, search, cart persistence, and a modern responsive UI.',
      'Developed role-based ERP and education workflows with faster updates and better user experience.',
      'Created production-style frontend systems with reusable components and polished interaction patterns.'
    ],
    jobKeywords: jobDescription
      ? Array.from(new Set(jobDescription.match(/[A-Za-z][A-Za-z+.#-]{2,}/g) || [])).slice(0, 12)
      : ['React', 'Frontend', 'APIs', 'MongoDB', 'Node.js']
  };

  res.json(suggestions);
};
