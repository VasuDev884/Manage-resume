import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { Button, Container, Glass, GradientText, Page } from '../components/common.js';

const Wrapper = styled(Page)`
  position: relative;
  overflow: hidden;
`;

const BgGlowOne = styled.div`
  position: absolute;
  width: 420px;
  height: 420px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(191, 219, 254, 0.95), transparent 70%);
  top: -120px;
  left: -120px;
  pointer-events: none;
  filter: blur(30px);
`;

const BgGlowTwo = styled.div`
  position: absolute;
  width: 520px;
  height: 520px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(233, 213, 255, 0.9), transparent 70%);
  bottom: -180px;
  right: -120px;
  pointer-events: none;
  filter: blur(36px);
`;

const Hero = styled.section`
  padding: 18px 0 88px;
  position: relative;
  z-index: 2;
`;

const Nav = styled.nav`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 18px 0 10px;
  gap: 16px;
`;

const Brand = styled.div`
  font-size: 1.4rem;
  font-weight: 900;
  letter-spacing: -0.03em;
`;

const HeroGrid = styled.div`
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  gap: 24px;
  margin-top: 54px;
  align-items: stretch;

  @media (max-width: 980px) {
    grid-template-columns: 1fr;
  }
`;

const HeroCard = styled(Glass)`
  position: relative;
  padding: 48px;
  min-height: 620px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background:
      radial-gradient(circle at top right, rgba(255,255,255,0.7), transparent 28%),
      radial-gradient(circle at bottom left, rgba(199, 210, 254, 0.65), transparent 30%);
    pointer-events: none;
  }

  @media (max-width: 900px) {
    padding: 30px 22px;
    min-height: auto;
  }
`;

const Badge = styled.div`
  width: fit-content;
  padding: 10px 16px;
  border-radius: 999px;
  border: 1px solid #c7d2fe;
  background: #eef2ff;
  font-size: 0.88rem;
  color: #4f46e5;
  margin-bottom: 24px;
  backdrop-filter: blur(12px);
`;

const Title = styled.h1`
  font-size: clamp(3rem, 6vw, 5.7rem);
  line-height: 0.93;
  margin-bottom: 20px;
  letter-spacing: -0.05em;
  max-width: 10.5ch;
`;

const Sub = styled.p`
  color: var(--muted);
  font-size: 1.06rem;
  line-height: 1.9;
  max-width: 60ch;
`;

const ActionRow = styled.div`
  display: flex;
  gap: 14px;
  margin-top: 30px;
  flex-wrap: wrap;
`;

const TrustRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 20px;

  span {
    padding: 10px 14px;
    border-radius: 999px;
    background: rgba(255,255,255,0.85);
    border: 1px solid var(--line);
    color: #475569;
    font-size: 0.9rem;
  }
`;

const Stats = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
  margin-top: 34px;

  @media (max-width: 720px) {
    grid-template-columns: 1fr;
  }
`;

const StatCard = styled.div`
  padding: 20px 18px;
  background: rgba(255,255,255,0.88);
  border-radius: 20px;
  border: 1px solid var(--line);
  transition: transform 0.25s ease, border-color 0.25s ease, background 0.25s ease;

  &:hover {
    transform: translateY(-4px);
    border-color: rgba(79, 70, 229, 0.18);
    background: #ffffff;
  }

  strong {
    display: block;
    font-size: 1.45rem;
    margin-bottom: 8px;
    letter-spacing: -0.03em;
  }

  span {
    color: var(--muted);
    font-size: 0.93rem;
    line-height: 1.6;
  }
`;

const SideColumn = styled.div`
  display: grid;
  gap: 18px;
`;

const SideCard = styled(Glass)`
  padding: 24px;
  transition: transform 0.28s ease, border-color 0.28s ease;
  position: relative;
  overflow: hidden;
  background: rgba(255,255,255,0.86);

  &:hover {
    transform: translateY(-6px);
    border-color: rgba(79, 70, 229, 0.18);
    background: #ffffff;
  }

  h3 {
    margin-bottom: 10px;
    font-size: 1.15rem;
    letter-spacing: -0.02em;
  }

  p {
    color: var(--muted);
    line-height: 1.75;
    font-size: 0.97rem;
  }
`;

const FeatureIcon = styled.div`
  width: 48px;
  height: 48px;
  border-radius: 16px;
  display: grid;
  place-items: center;
  margin-bottom: 16px;
  font-size: 1.2rem;
  color: white;
  background: linear-gradient(135deg, #6366f1, #a855f7);
  border: 1px solid rgba(255,255,255,0.4);
`;

const MiniPreview = styled(Glass)`
  padding: 22px;
  min-height: 220px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  background: rgba(255,255,255,0.86);
`;

const PreviewHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 18px;

  h4 {
    font-size: 1rem;
    margin: 0;
  }

  span {
    font-size: 0.82rem;
    color: var(--muted);
  }
`;

const PreviewBoard = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
`;

const Column = styled.div`
  background: #f8fbff;
  border: 1px solid var(--line);
  border-radius: 16px;
  padding: 10px;

  h5 {
    font-size: 0.82rem;
    color: var(--muted);
    margin-bottom: 10px;
    font-weight: 600;
  }
`;

const CardDot = styled.div`
  height: 42px;
  border-radius: 12px;
  background: linear-gradient(135deg, rgba(99, 102, 241, 0.12), rgba(168, 85, 247, 0.08));
  border: 1px solid rgba(99, 102, 241, 0.12);

  &:not(:last-child) {
    margin-bottom: 8px;
  }
`;

export default function LandingPage() {
  return (
    <Wrapper>
      <BgGlowOne />
      <BgGlowTwo />

      <Container>
        <Hero>
          <Nav>
            <Brand>
              Smart<GradientText>Career</GradientText>
            </Brand>

            <Link to="/auth">
              <Button>Launch App</Button>
            </Link>
          </Nav>

          <HeroGrid>
            <HeroCard>
              <div>
                <Badge>AI Resume Builder • Job Tracker • Premium Workflow</Badge>

                <Title>
                  Build a standout resume and track every job with{' '}
                  <GradientText>clarity and confidence</GradientText>.
                </Title>

                <Sub>
                  A focused career workspace built for modern job seekers. Create stronger resumes,
                  organize opportunities visually, and optimize every application with a cleaner,
                  more premium user experience.
                </Sub>

                <ActionRow>
                  <Link to="/auth">
                    <Button>Get Started</Button>
                  </Link>

                  <a href="#features">
                    <Button secondary>Explore Features</Button>
                  </a>
                </ActionRow>

                <TrustRow>
                  <span>AI-ready suggestions</span>
                  <span>Visual Kanban tracking</span>
                  <span>Premium glass dashboard</span>
                </TrustRow>
              </div>

              <Stats>
                <StatCard>
                  <strong>AI-ready</strong>
                  <span>Sharper resume lines tailored for specific job descriptions.</span>
                </StatCard>

                <StatCard>
                  <strong>Kanban flow</strong>
                  <span>Move roles from applied to interview to offer with zero confusion.</span>
                </StatCard>

                <StatCard>
                  <strong>Premium UI</strong>
                  <span>Clear hierarchy, modern gradients, and smoother interaction design.</span>
                </StatCard>
              </Stats>
            </HeroCard>

            <SideColumn id="features">
              <SideCard>
                <FeatureIcon>✦</FeatureIcon>
                <h3>Resume Builder</h3>
                <p>
                  Edit summary, skills, experience, and projects in a focused layout designed for
                  faster writing and better readability.
                </p>
              </SideCard>

              <SideCard>
                <FeatureIcon>▣</FeatureIcon>
                <h3>Job Tracker</h3>
                <p>
                  Keep every role organized with stage-based tracking, notes, links, locations, and
                  company details in one clean flow.
                </p>
              </SideCard>

              <SideCard>
                <FeatureIcon>⚡</FeatureIcon>
                <h3>Optimization Panel</h3>
                <p>
                  Paste a job description and get stronger keywords, clearer achievements, and
                  tighter resume content suggestions instantly.
                </p>
              </SideCard>

              <MiniPreview>
                <PreviewHeader>
                  <h4>Tracker Preview</h4>
                  <span>Clean workflow</span>
                </PreviewHeader>

                <PreviewBoard>
                  <Column>
                    <h5>Applied</h5>
                    <CardDot />
                    <CardDot />
                  </Column>

                  <Column>
                    <h5>Interview</h5>
                    <CardDot />
                    <CardDot />
                  </Column>

                  <Column>
                    <h5>Offer</h5>
                    <CardDot />
                  </Column>
                </PreviewBoard>
              </MiniPreview>
            </SideColumn>
          </HeroGrid>
        </Hero>
      </Container>
    </Wrapper>
  );
}