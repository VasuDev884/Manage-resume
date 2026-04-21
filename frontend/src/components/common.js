import styled from 'styled-components';

export const Page = styled.div`
  min-height: 100vh;
  background:
    radial-gradient(circle at top left, rgba(191, 219, 254, 0.8), transparent 32%),
    radial-gradient(circle at bottom right, rgba(233, 213, 255, 0.75), transparent 34%),
    linear-gradient(180deg, #f8fbff 0%, #eef4ff 52%, #f8f5ff 100%);
  color: #0f172a;
`;

export const Container = styled.div`
  width: min(1180px, calc(100% - 32px));
  margin: 0 auto;
`;

export const Glass = styled.div`
  background: rgba(255, 255, 255, 0.72);
  border: 1px solid rgba(15, 23, 42, 0.08);
  box-shadow:
    0 10px 30px rgba(15, 23, 42, 0.08),
    inset 0 1px 0 rgba(255, 255, 255, 0.55);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border-radius: 24px;
`;

export const GradientText = styled.span`
  background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 45%, #0ea5e9 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

export const Button = styled.button`
  border: none;
  outline: none;
  cursor: pointer;
  border-radius: 14px;
  padding: 13px 20px;
  font-weight: 700;
  font-size: 0.96rem;
  transition: all 0.25s ease;
  background: ${({ secondary }) =>
    secondary
      ? 'rgba(255,255,255,0.8)'
      : 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)'};
  color: ${({ secondary }) => (secondary ? '#0f172a' : 'white')};
  border: 1px solid ${({ secondary }) => (secondary ? 'rgba(15, 23, 42, 0.08)' : 'transparent')};
  box-shadow: ${({ secondary }) =>
    secondary ? 'none' : '0 10px 24px rgba(79, 70, 229, 0.22)'};

  &:hover {
    transform: translateY(-2px);
    box-shadow: ${({ secondary }) =>
      secondary
        ? '0 10px 20px rgba(15, 23, 42, 0.08)'
        : '0 14px 28px rgba(79, 70, 229, 0.28)'};
  }
`;

export const Input = styled.input`
  width: 100%;
  padding: 14px 16px;
  border-radius: 14px;
  border: 1px solid rgba(15, 23, 42, 0.08);
  background: rgba(255,255,255,0.92);
  color: #0f172a;
  font-size: 0.96rem;
  outline: none;
  transition: 0.2s ease;

  &::placeholder {
    color: #94a3b8;
  }

  &:focus {
    border-color: rgba(99, 102, 241, 0.45);
    box-shadow: 0 0 0 4px rgba(99, 102, 241, 0.08);
  }
`;

export const TextArea = styled.textarea`
  width: 100%;
  min-height: 130px;
  resize: vertical;
  padding: 14px 16px;
  border-radius: 14px;
  border: 1px solid rgba(15, 23, 42, 0.08);
  background: rgba(255,255,255,0.92);
  color: #0f172a;
  font-size: 0.96rem;
  outline: none;
  transition: 0.2s ease;

  &::placeholder {
    color: #94a3b8;
  }

  &:focus {
    border-color: rgba(99, 102, 241, 0.45);
    box-shadow: 0 0 0 4px rgba(99, 102, 241, 0.08);
  }
`;