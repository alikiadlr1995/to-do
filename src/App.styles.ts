import styled from "styled-components";

// ─── Toolbar ──────────────────────────────────────────────────────────────────

export const Toolbar = styled.header`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  height: 56px;
  background: rgba(255, 255, 255, 0.82);
  backdrop-filter: blur(28px) saturate(200%);
  -webkit-backdrop-filter: blur(28px) saturate(200%);
  border-bottom: 1px solid rgba(99, 102, 241, 0.12);
  box-shadow: 0 1px 20px rgba(88, 86, 214, 0.06);

  @media (min-width: 768px) {
    height: 60px;
  }
`;

export const ToolbarInner = styled.div`
  max-width: 760px;
  margin: 0 auto;
  padding: 0 20px;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;

  @media (min-width: 768px) {
    padding: 0 32px;
  }
`;

export const ToolbarBrand = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

export const ToolbarIcon = styled.div`
  width: 30px;
  height: 30px;
  border-radius: 8px;
  background: linear-gradient(135deg, #5856D6, #7C7AE8);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 15px;
  box-shadow: 0 2px 8px rgba(88, 86, 214, 0.35);
`;

export const ToolbarTitle = styled.h1`
  font-size: 17px;
  font-weight: 700;
  color: #1C1C1E;
  letter-spacing: -0.2px;

  @media (min-width: 768px) {
    font-size: 18px;
  }
`;

export const ToolbarBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  background: #EFEDFF;
  color: #5856D6;
  font-size: 12px;
  font-weight: 700;
  padding: 4px 12px;
  border-radius: 100px;
  border: 1px solid rgba(88, 86, 214, 0.15);
`;

// ─── Layout ───────────────────────────────────────────────────────────────────

export const PageWrapper = styled.div`
  min-height: 100vh;
  padding-top: 56px;
  padding-bottom: 80px;
  background: transparent;

  @media (min-width: 768px) {
    padding-top: 60px;
    padding-bottom: 92px;
  }
`;

export const Container = styled.div`
  max-width: 760px;
  margin: 0 auto;
  padding: 0 16px;

  @media (min-width: 768px) {
    padding: 0 32px;
  }
`;

// ─── Loading / Error / Empty ──────────────────────────────────────────────────

export const LoadingWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  padding: 80px 0 60px;
`;

export const Spinner = styled.div`
  width: 34px;
  height: 34px;
  border: 3px solid #E5E5EA;
  border-top-color: #5856D6;
  border-radius: 50%;
  animation: spin 0.7s linear infinite;

  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }
`;

export const LoadingText = styled.p`
  font-size: 14px;
  color: #AEAEB2;
  font-weight: 500;
`;

export const ErrorBox = styled.div`
  margin: 24px 0;
  background: #FFF1F0;
  border: 1px solid #FFD6D3;
  border-radius: 16px;
  padding: 18px 20px;
  text-align: center;
  color: #FF3B30;
  font-size: 14px;
  font-weight: 500;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
`;

export const EmptyState = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 80px 24px 60px;
  text-align: center;
  gap: 10px;

  .icon {
    font-size: 52px;
    margin-bottom: 4px;
    line-height: 1;
  }

  .title {
    font-size: 17px;
    font-weight: 700;
    color: #1C1C1E;
  }

  .subtitle {
    font-size: 14px;
    color: #AEAEB2;
    font-weight: 400;
    line-height: 1.6;
  }
`;
