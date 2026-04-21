import Job from '../models/Job.js';

const demoJobs = [
  { _id: '1', company: 'Joveo', role: 'Frontend Engineer', status: 'applied', location: 'Remote', link: '', note: 'Strong React match' },
  { _id: '2', company: 'GoodScore', role: 'Frontend Developer', status: 'interview', location: 'Bengaluru', link: '', note: 'Prepare UI questions' },
  { _id: '3', company: 'Startup X', role: 'MERN Developer', status: 'wishlist', location: 'Remote', link: '', note: 'Tailor resume first' }
];

export const getJobs = async (req, res) => {
  try {
    const jobs = await Job.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(jobs.length ? jobs : demoJobs);
  } catch (error) {
    res.json(demoJobs);
  }
};

export const createJob = async (req, res) => {
  try {
    const job = await Job.create({ ...req.body, user: req.user.id });
    res.status(201).json(job);
  } catch (error) {
    res.status(500).json({ message: 'Unable to create job', error: error.message });
  }
};

export const updateJob = async (req, res) => {
  try {
    const job = await Job.findOneAndUpdate({ _id: req.params.id, user: req.user.id }, req.body, { new: true });
    if (!job) return res.status(404).json({ message: 'Job not found' });
    res.json(job);
  } catch (error) {
    res.status(500).json({ message: 'Unable to update job', error: error.message });
  }
};
