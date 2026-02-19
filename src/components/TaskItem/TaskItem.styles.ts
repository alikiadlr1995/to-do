import styled from "styled-components";

export const Item = styled.div<{ $completed: boolean }>`
  display: flex;
  align-items: center;
  gap: 12px;
  background: #FFFFFF;
  border-radius: 14px;
  padding: 13px 14px;
  margin-bottom: 8px;
  cursor: pointer;
  transition: transform 0.18s ease, box-shadow 0.18s ease, border-color 0.18s ease;
  border: 1.5px solid rgba(0, 0, 0, 0.05);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  position: relative;
  overflow: hidden;
  -webkit-tap-highlight-color: transparent;

  &::after {
    content: '';
    position: absolute;
    right: 0;
    top: 0;
    bottom: 0;
    width: 3px;
    background: ${({ $completed }) => $completed ? "#34C759" : "#5856D6"};
    border-radius: 0 14px 14px 0;
    opacity: 0;
    transition: opacity 0.2s;
  }

  &:last-child {
    margin-bottom: 0;
  }

  &:hover {
    border-color: ${({ $completed }) =>
      $completed ? "rgba(52,199,89,0.25)" : "rgba(88,86,214,0.2)"};
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.09);

    &::after {
      opacity: 1;
    }
  }

  &:active {
    transform: scale(0.985);
    box-shadow: none;
  }

  @media (min-width: 768px) {
    padding: 15px 16px;
    border-radius: 16px;
  }
`;

export const Checkbox = styled.div<{ $completed: boolean }>`
  width: 22px;
  height: 22px;
  min-width: 22px;
  border-radius: 50%;
  border: 2px solid ${({ $completed }) => $completed ? "#34C759" : "#D1D1D6"};
  background: ${({ $completed }) => $completed ? "#34C759" : "transparent"};
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.22s cubic-bezier(0.34, 1.56, 0.64, 1);
  flex-shrink: 0;
`;

export const Title = styled.span<{ $completed: boolean }>`
  flex: 1;
  font-size: 14px;
  font-weight: ${({ $completed }) => $completed ? 400 : 500};
  color: ${({ $completed }) => $completed ? "#AEAEB2" : "#1C1C1E"};
  text-decoration: ${({ $completed }) => $completed ? "line-through" : "none"};
  text-decoration-color: #C7C7CC;
  transition: color 0.2s, text-decoration 0.2s;
  line-height: 1.6;

  @media (min-width: 768px) {
    font-size: 15px;
  }
`;

export const EditInput = styled.input`
  flex: 1;
  font-family: inherit;
  font-size: 14px;
  font-weight: 500;
  color: #1C1C1E;
  border: 1px solid #D1D1D6;
  border-radius: 8px;
  padding: 6px 10px;
  outline: none;
  background: #FFFFFF;
  line-height: 1.6;

  &:focus {
    border-color: #5856D6;
    box-shadow: 0 0 0 3px rgba(88, 86, 214, 0.14);
  }

  @media (min-width: 768px) {
    font-size: 15px;
  }
`;

export const ActionGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
`;

export const EditButton = styled.button`
  background: transparent;
  border: none;
  cursor: pointer;
  color: #8E8E93;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 8px;
  transition: all 0.18s ease;
  flex-shrink: 0;
  -webkit-tap-highlight-color: transparent;

  &:hover {
    color: #5856D6;
    background: rgba(88, 86, 214, 0.1);
  }

  &:active {
    transform: scale(0.88);
  }
`;

export const DeleteButton = styled.button`
  background: transparent;
  border: none;
  cursor: pointer;
  color: #D1D1D6;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 8px;
  transition: all 0.18s ease;
  flex-shrink: 0;
  -webkit-tap-highlight-color: transparent;

  &:hover {
    color: #FF3B30;
    background: rgba(255, 59, 48, 0.08);
  }

  &:active {
    transform: scale(0.88);
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.45;
    background: transparent;
    color: #D1D1D6;
    transform: none;
  }
`;
