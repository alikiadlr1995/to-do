import styled from "styled-components";

export const BottomBar = styled.div`
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 100;
  background: linear-gradient(135deg, rgba(238, 241, 255, 0.94) 0%, rgba(244, 240, 255, 0.94) 100%);
  backdrop-filter: blur(28px) saturate(200%);
  -webkit-backdrop-filter: blur(28px) saturate(200%);
  border-top: 1px solid rgba(99, 102, 241, 0.14);
  box-shadow: 0 -2px 24px rgba(88, 86, 214, 0.1);
  padding: 10px 16px calc(10px + env(safe-area-inset-bottom, 0px));

  @media (min-width: 768px) {
    padding: 14px 32px;
  }
`;

export const BarInner = styled.div`
  max-width: 760px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  gap: 10px;
  background: #FFFFFF;
  border-radius: 14px;
  padding: 6px 6px 6px 14px;
  border: 1.5px solid #E5E5EA;
  transition: border-color 0.2s, box-shadow 0.2s;

  &:focus-within {
    border-color: #5856D6;
    box-shadow: 0 0 0 4px rgba(88, 86, 214, 0.1);
  }

  @media (min-width: 768px) {
    border-radius: 16px;
    padding: 8px 8px 8px 18px;
  }
`;

export const Input = styled.input`
  flex: 1;
  background: transparent;
  border: none;
  outline: none;
  font-family: 'YekanBakh', -apple-system, BlinkMacSystemFont, sans-serif;
  font-size: 15px;
  font-weight: 400;
  color: #1C1C1E;
  direction: rtl;
  min-width: 0;
  line-height: 1.5;

  &::placeholder {
    color: #C7C7CC;
  }

  @media (min-width: 768px) {
    font-size: 16px;
  }
`;

export const AddButton = styled.button<{ $active: boolean }>`
  width: 38px;
  height: 38px;
  border-radius: 10px;
  border: none;
  background: ${({ $active }) => $active
    ? "linear-gradient(135deg, #5856D6, #7C7AE8)"
    : "#F2F2F7"};
  color: ${({ $active }) => $active ? "#FFFFFF" : "#C7C7CC"};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);
  flex-shrink: 0;
  box-shadow: ${({ $active }) =>
    $active ? "0 3px 10px rgba(88, 86, 214, 0.4)" : "none"};

  &:hover {
    transform: ${({ $active }) => $active ? "scale(1.08)" : "none"};
  }

  &:active {
    transform: scale(0.92);
  }

  @media (min-width: 768px) {
    width: 42px;
    height: 42px;
    border-radius: 12px;
  }
`;
