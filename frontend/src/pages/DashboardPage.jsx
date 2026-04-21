import { useEffect, useMemo, useState } from 'react';
import styled from 'styled-components';
import api from '../services/api.js';
import { useAuth } from '../context/AuthContext.jsx';
import { Button, Container, Glass, Input, Page, TextArea } from '../components/common.js';

const Layout = styled(Page)`
  padding: 24px 0 40px;
`;

const Topbar = styled(Glass)`
  padding: 18px 22px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  margin-bottom: 18px;
  background: rgba(255,255,255,0.82);

  @media (max-width: 760px) {
    flex-direction: column;
    align-items: flex-start;
  }
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: 18px;

  @media (max-width: 1000px) {
    grid-template-columns: 1fr;
  }
`;

const Panel = styled(Glass)`
  padding: 22px;
  background: rgba(255,255,255,0.82);
`;

const SectionTitle = styled.h2`
  font-size: 1.1rem;
  margin-bottom: 16px;
`;

const MiniGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
  margin: 18px 0;

  @media (max-width: 700px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

const Stat = styled.div`
  padding: 16px;
  border-radius: 18px;
  background: rgba(255,255,255,0.9);
  border: 1px solid var(--line);

  strong {
    display: block;
    font-size: 1.5rem;
    margin-bottom: 6px;
  }

  span {
    color: var(--muted);
    font-size: 0.9rem;
  }
`;

const Board = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
  overflow-x: auto;
`;

const Column = styled.div`
  min-height: 180px;
  background: #f8fbff;
  border: 1px solid var(--line);
  border-radius: 18px;
  padding: 14px;
`;

const Card = styled.div`
  padding: 14px;
  border-radius: 14px;
  background: rgba(255,255,255,0.95);
  border: 1px solid var(--line);
  margin-top: 10px;
  box-shadow: 0 6px 18px rgba(15, 23, 42, 0.05);

  h4 {
    margin-bottom: 6px;
  }

  p {
    color: var(--muted);
    font-size: 0.92rem;
    line-height: 1.5;
  }
`;

const Row = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin-bottom: 12px;

  @media (max-width: 700px) {
    grid-template-columns: 1fr;
  }
`;

const Select = styled.select`
  width: 100%;
  border: 1px solid var(--line);
  background: rgba(255,255,255,0.92);
  color: #0f172a;
  padding: 14px 16px;
  border-radius: 14px;
  outline: none;
  font-size: 0.96rem;

  &:focus {
    border-color: rgba(99, 102, 241, 0.45);
    box-shadow: 0 0 0 4px rgba(99, 102, 241, 0.08);
  }
`;

const stages = ['wishlist', 'applied', 'interview', 'offer'];

const defaultResume = {
  title: 'My Resume',
  personal: { fullName: '', role: '', email: '', phone: '', location: '', summary: '' },
  skills: [],
  experience: [],
  projects: []
};

export default function DashboardPage() {
  const { user, logout } = useAuth();
  const [resume, setResume] = useState(defaultResume);
  const [jobs, setJobs] = useState([]);
  const [jobForm, setJobForm] = useState({
    company: '',
    role: '',
    status: 'wishlist',
    location: '',
    link: '',
    note: ''
  });
  const [jobDescription, setJobDescription] = useState('');
  const [ai, setAi] = useState(null);
  const [loadingAi, setLoadingAi] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const [resumeRes, jobsRes] = await Promise.all([api.get('/resumes/me'), api.get('/jobs')]);
        setResume({ ...defaultResume, ...resumeRes.data });
        setJobs(jobsRes.data);
      } catch (error) {
        console.error(error);
      }
    };
    load();
  }, []);

  const stats = useMemo(() => ({
    total: jobs.length,
    applied: jobs.filter((j) => j.status === 'applied').length,
    interview: jobs.filter((j) => j.status === 'interview').length,
    offer: jobs.filter((j) => j.status === 'offer').length
  }), [jobs]);

  const saveResume = async () => {
    await api.post('/resumes/me', {
      ...resume,
      skills: typeof resume.skills === 'string'
        ? resume.skills.split(',').map((s) => s.trim()).filter(Boolean)
        : resume.skills
    });
    alert('Resume saved');
  };

  const addJob = async () => {
    const { data } = await api.post('/jobs', jobForm);
    setJobs((prev) => [data, ...prev]);
    setJobForm({ company: '', role: '', status: 'wishlist', location: '', link: '', note: '' });
  };

  const runAi = async () => {
    setLoadingAi(true);
    try {
      const { data } = await api.post('/ai/optimize', { jobDescription, resume });
      setAi(data);
    } finally {
      setLoadingAi(false);
    }
  };

  return (
    <Layout>
      <Container>
        <Topbar>
          <div>
            <h1 style={{ fontSize: '1.7rem' }}>Welcome, {user?.name}</h1>
            <p style={{ color: 'var(--muted)', marginTop: 6 }}>
              Manage your resume, opportunities, and AI-assisted optimization.
            </p>
          </div>

          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <Button secondary onClick={() => window.print()}>Export View</Button>
            <Button onClick={logout}>Logout</Button>
          </div>
        </Topbar>

        <MiniGrid>
          <Stat><strong>{stats.total}</strong><span>Total tracked jobs</span></Stat>
          <Stat><strong>{stats.applied}</strong><span>Applied</span></Stat>
          <Stat><strong>{stats.interview}</strong><span>Interview</span></Stat>
          <Stat><strong>{stats.offer}</strong><span>Offers</span></Stat>
        </MiniGrid>

        <Grid>
          <div style={{ display: 'grid', gap: 18 }}>
            <Panel>
              <SectionTitle>Resume Builder</SectionTitle>

              <Row>
                <Input
                  value={resume.personal?.fullName || ''}
                  onChange={(e) => setResume({ ...resume, personal: { ...resume.personal, fullName: e.target.value } })}
                  placeholder="Full name"
                />
                <Input
                  value={resume.personal?.role || ''}
                  onChange={(e) => setResume({ ...resume, personal: { ...resume.personal, role: e.target.value } })}
                  placeholder="Target role"
                />
              </Row>

              <Row>
                <Input
                  value={resume.personal?.email || ''}
                  onChange={(e) => setResume({ ...resume, personal: { ...resume.personal, email: e.target.value } })}
                  placeholder="Email"
                />
                <Input
                  value={resume.personal?.phone || ''}
                  onChange={(e) => setResume({ ...resume, personal: { ...resume.personal, phone: e.target.value } })}
                  placeholder="Phone"
                />
              </Row>

              <Row>
                <Input
                  value={resume.personal?.location || ''}
                  onChange={(e) => setResume({ ...resume, personal: { ...resume.personal, location: e.target.value } })}
                  placeholder="Location"
                />
                <Input
                  value={Array.isArray(resume.skills) ? resume.skills.join(', ') : resume.skills || ''}
                  onChange={(e) => setResume({ ...resume, skills: e.target.value })}
                  placeholder="Skills comma separated"
                />
              </Row>

              <TextArea
                value={resume.personal?.summary || ''}
                onChange={(e) => setResume({ ...resume, personal: { ...resume.personal, summary: e.target.value } })}
                placeholder="Professional summary"
              />

              <div style={{ marginTop: 14 }}>
                <Button onClick={saveResume}>Save Resume</Button>
              </div>
            </Panel>

            <Panel>
              <SectionTitle>Job Tracker Board</SectionTitle>

              <Row>
                <Input
                  value={jobForm.company}
                  onChange={(e) => setJobForm({ ...jobForm, company: e.target.value })}
                  placeholder="Company"
                />
                <Input
                  value={jobForm.role}
                  onChange={(e) => setJobForm({ ...jobForm, role: e.target.value })}
                  placeholder="Role"
                />
              </Row>

              <Row>
                <Input
                  value={jobForm.location}
                  onChange={(e) => setJobForm({ ...jobForm, location: e.target.value })}
                  placeholder="Location"
                />
                <Select
                  value={jobForm.status}
                  onChange={(e) => setJobForm({ ...jobForm, status: e.target.value })}
                >
                  <option value="wishlist">Wishlist</option>
                  <option value="applied">Applied</option>
                  <option value="interview">Interview</option>
                  <option value="offer">Offer</option>
                  <option value="rejected">Rejected</option>
                </Select>
              </Row>

              <Row>
                <Input
                  value={jobForm.link}
                  onChange={(e) => setJobForm({ ...jobForm, link: e.target.value })}
                  placeholder="Job link"
                />
                <Input
                  value={jobForm.note}
                  onChange={(e) => setJobForm({ ...jobForm, note: e.target.value })}
                  placeholder="Quick note"
                />
              </Row>

              <div style={{ marginBottom: 16 }}>
                <Button onClick={addJob}>Add Job</Button>
              </div>

              <Board>
                {stages.map((stage) => (
                  <Column key={stage}>
                    <h3 style={{ textTransform: 'capitalize' }}>{stage}</h3>
                    {jobs.filter((job) => job.status === stage).map((job) => (
                      <Card key={job._id}>
                        <h4>{job.role}</h4>
                        <p>{job.company}</p>
                        <p>{job.location}</p>
                        {job.note && <p style={{ marginTop: 8 }}>{job.note}</p>}
                      </Card>
                    ))}
                  </Column>
                ))}
              </Board>
            </Panel>
          </div>

          <div style={{ display: 'grid', gap: 18 }}>
            <Panel>
              <SectionTitle>AI Resume Optimization</SectionTitle>

              <TextArea
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                placeholder="Paste job description here"
              />

              <div style={{ margin: '14px 0 18px' }}>
                <Button onClick={runAi}>
                  {loadingAi ? 'Analyzing...' : 'Generate Suggestions'}
                </Button>
              </div>

              {ai && (
                <div style={{ display: 'grid', gap: 14 }}>
                  <Card>
                    <h4>Suggested Summary</h4>
                    <p>{ai.summary}</p>
                  </Card>
                  <Card>
                    <h4>Recommended Skills</h4>
                    <p>{Array.isArray(ai.skills) ? ai.skills.join(', ') : ''}</p>
                  </Card>
                  <Card>
                    <h4>Project Bullet Ideas</h4>
                    <p>{Array.isArray(ai.projects) ? ai.projects.join(' • ') : ''}</p>
                  </Card>
                  <Card>
                    <h4>Top Keywords</h4>
                    <p>{Array.isArray(ai.jobKeywords) ? ai.jobKeywords.join(', ') : ''}</p>
                  </Card>
                </div>
              )}
            </Panel>

            <Panel>
              <SectionTitle>Quick UX Notes</SectionTitle>
              <div style={{ display: 'grid', gap: 12, color: 'var(--muted)', lineHeight: 1.75 }}>
                <p>• Light premium interface with better readability and softer contrast.</p>
                <p>• Glass cards with subtle gradients for strong visual hierarchy.</p>
                <p>• Resume and jobs placed side-by-side to reduce context switching.</p>
                <p>• AI panel stays focused on action: paste JD, generate, apply suggestions.</p>
              </div>
            </Panel>
          </div>
        </Grid>
      </Container>
    </Layout>
  );
}