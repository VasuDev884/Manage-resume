import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import api from '../services/api.js';
import { useAuth } from '../context/AuthContext.jsx';
import { Button, Container, Glass, GradientText, Input, Page } from '../components/common.js';

const Wrap = styled(Page)`
  display: grid;
  place-items: center;
  padding: 32px 0;
`;

const Card = styled(Glass)`
  width: min(560px, calc(100% - 32px));
  padding: 32px;
`;

const Label = styled.label`
  display: block;
  margin: 14px 0 8px;
  color: var(--muted);
`;

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const endpoint = isLogin ? '/auth/login' : '/auth/register';
      const payload = isLogin ? { email: form.email, password: form.password } : form;
      const { data } = await api.post(endpoint, payload);
      login(data);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong');
    }
  };

  return (
    <Wrap>
      <Container>
        <Card>
          <h1 style={{ fontSize: '2.2rem', marginBottom: 10 }}>
            {isLogin ? 'Welcome back' : 'Create your'} <GradientText>career workspace</GradientText>
          </h1>
          <p style={{ color: 'var(--muted)', marginBottom: 22 }}>
            {isLogin ? 'Sign in and continue your job search system.' : 'Start with a polished dashboard and structured workflow.'}
          </p>
          <form onSubmit={onSubmit}>
            {!isLogin && (
              <>
                <Label>Name</Label>
                <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your name" />
              </>
            )}
            <Label>Email</Label>
            <Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" />
            <Label>Password</Label>
            <Input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="••••••••" />
            {error && <p style={{ color: 'var(--danger)', marginTop: 12 }}>{error}</p>}
            <div style={{ display: 'flex', gap: 12, marginTop: 22, flexWrap: 'wrap' }}>
              <Button type="submit">{isLogin ? 'Sign In' : 'Create Account'}</Button>
              <Button type="button" secondary onClick={() => setIsLogin((s) => !s)}>
                {isLogin ? 'Need an account?' : 'Already have an account?'}
              </Button>
            </div>
          </form>
        </Card>
      </Container>
    </Wrap>
  );
}
