import styled from "styled-components";

export const ListWrapper = styled.div`
  padding: 16px 0 8px;

  @media (min-width: 1024px) {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 24px;
    align-items: start;
    padding: 24px 0 8px;
  }
`;

export const Section = styled.div`
  background: rgba(255, 255, 255, 0.52);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-radius: 18px;
  padding: 12px 12px 4px;
  border: 1.5px solid rgba(255, 255, 255, 0.75);
  box-shadow: 0 4px 20px rgba(88, 86, 214, 0.07), 0 1px 4px rgba(0, 0, 0, 0.04);
  margin-bottom: 12px;

  @media (min-width: 1024px) {
    margin-bottom: 0;
  }
`;

export const SectionHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 10px;
  padding: 0 2px;
`;

export const SectionTitle = styled.h3<{ $color: string }>`
  display: flex;
  align-items: center;
  gap: 7px;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.4px;
  color: ${({ $color }) => $color};
  text-transform: uppercase;
`;

export const Dot = styled.span<{ $color: string }>`
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: ${({ $color }) => $color};
  display: inline-block;
  flex-shrink: 0;
`;

export const Badge = styled.span<{ $bg: string; $color: string }>`
  background: ${({ $bg }) => $bg};
  color: ${({ $color }) => $color};
  font-size: 11px;
  font-weight: 700;
  padding: 2px 9px;
  border-radius: 100px;
`;

export const Empty = styled.div`
  background: rgba(255, 255, 255, 0.6);
  border-radius: 14px;
  padding: 24px 16px;
  text-align: center;
  color: #AEAEB2;
  font-size: 14px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;

  span {
    font-size: 26px;
    line-height: 1;
  }
`;
