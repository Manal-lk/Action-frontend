import styled, { keyframes } from 'styled-components';

/* ─── Animations ─────────────────────────────────────────────────────────── */
const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(6px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const spin = keyframes`
  to { transform: rotate(360deg); }
`;

/* ─── Page Layout ────────────────────────────────────────────────────────── */
export const PageWrapper = styled.div`
  display: flex;
  min-height: 100vh;
  background: #f4f5f9;
`;

export const ContentWrapper = styled.div`
  padding: 32px 28px;
  max-width: 1100px;
  width: 100%;

  @media (max-width: 768px) {
    padding: 20px 16px;
  }
`;

/* ─── Header Row ─────────────────────────────────────────────────────────── */
export const HeaderRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 24px;
  gap: 12px;
  flex-wrap: wrap;
`;

export const Title = styled.h1`
  font-size: 22px;
  font-weight: 800;
  color: #111827;
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0;
  letter-spacing: -0.4px;
`;

export const UserCount = styled.span`
  font-size: 13px;
  font-weight: 700;
  background: #ede9ff;
  color: #5b4fff;
  padding: 2px 10px;
  border-radius: 20px;
  font-family: 'DM Mono', 'Courier New', monospace;
`;

/* ─── Stats Row ──────────────────────────────────────────────────────────── */
export const StatsRow = styled.div`
  display: flex;
  gap: 14px;
  margin-bottom: 24px;
  flex-wrap: wrap;
  animation: ${fadeUp} 0.3s ease both;
`;

export const StatCard = styled.div`
  background: #ffffff;
  border: 1.5px solid #e8eaf2;
  border-radius: 12px;
  padding: 14px 20px;
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 150px;
  box-shadow: 0 1px 4px rgba(0,0,0,0.05);
  transition: border-color 0.2s, box-shadow 0.2s, transform 0.2s;

  &:hover {
    border-color: #5b4fff;
    box-shadow: 0 4px 16px rgba(91,79,255,0.1);
    transform: translateY(-1px);
  }
`;

export const StatIcon = styled.div<{ $variant?: 'purple' | 'green' | 'orange' }>`
  width: 38px;
  height: 38px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  background: ${({ $variant }) =>
    $variant === 'green'  ? '#e0faf5' :
        $variant === 'orange' ? '#fff3e0' :
            '#ede9ff'};
  color: ${({ $variant }) =>
    $variant === 'green'  ? '#00a884' :
        $variant === 'orange' ? '#f57c00' :
            '#5b4fff'};
`;

export const StatValue = styled.div`
  font-size: 22px;
  font-weight: 800;
  color: #111827;
  line-height: 1;
  font-family: 'DM Mono', 'Courier New', monospace;
`;

export const StatLabel = styled.div`
  font-size: 11px;
  color: #9ca3af;
  font-weight: 500;
  margin-top: 2px;
`;

/* ─── Filter Bar ─────────────────────────────────────────────────────────── */
export const FilterBar = styled.div`
  display: flex;
  gap: 12px;
  margin-bottom: 20px;
  flex-wrap: wrap;
  align-items: center;
`;

export const SearchWrapper = styled.div`
  position: relative;
  flex: 1;
  min-width: 220px;

  svg {
    position: absolute;
    left: 12px;
    top: 50%;
    transform: translateY(-50%);
    color: #9ca3af;
    pointer-events: none;
  }
`;

export const SearchInput = styled.input`
  width: 100%;
  padding: 10px 16px 10px 38px;
  border: 1.5px solid #e8eaf2;
  border-radius: 10px;
  font-size: 14px;
  font-family: inherit;
  background: #ffffff;
  color: #111827;
  outline: none;
  transition: border-color 0.2s, box-shadow 0.2s;

  &:focus {
    border-color: #5b4fff;
    box-shadow: 0 0 0 3px rgba(91,79,255,0.12);
  }

  &::placeholder { color: #c4c9d8; }
`;

export const RoleFilter = styled.select`
  padding: 10px 36px 10px 14px;
  border: 1.5px solid #e8eaf2;
  border-radius: 10px;
  font-size: 14px;
  font-family: inherit;
  background: #ffffff url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%239ca3af' stroke-width='2.5'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E") no-repeat right 12px center;
  color: #111827;
  cursor: pointer;
  outline: none;
  appearance: none;
  min-width: 160px;
  transition: border-color 0.2s, box-shadow 0.2s;

  &:focus {
    border-color: #5b4fff;
    box-shadow: 0 0 0 3px rgba(91,79,255,0.12);
  }
`;

/* ─── Table ──────────────────────────────────────────────────────────────── */
export const TableWrapper = styled.div`
  background: #ffffff;
  border: 1.5px solid #e8eaf2;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 2px 16px rgba(0,0,0,0.06);
  animation: ${fadeUp} 0.3s ease both;
`;

export const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
`;

export const TableHead = styled.thead`
  background: #f8f9fc;
  border-bottom: 1.5px solid #e8eaf2;
`;

export const TableHeadCell = styled.th`
  padding: 12px 20px;
  text-align: left;
  font-size: 11px;
  font-weight: 700;
  color: #9ca3af;
  letter-spacing: 0.8px;
  text-transform: uppercase;
  white-space: nowrap;
`;

export const TableBody = styled.tbody``;

export const TableRow = styled.tr`
  border-bottom: 1px solid #f0f2f8;
  transition: background 0.15s;
  animation: ${fadeUp} 0.25s ease both;

  &:last-child { border-bottom: none; }
  &:hover { background: #fafbff; }

  &:nth-child(1) { animation-delay: 0.02s; }
  &:nth-child(2) { animation-delay: 0.06s; }
  &:nth-child(3) { animation-delay: 0.10s; }
  &:nth-child(4) { animation-delay: 0.14s; }
  &:nth-child(5) { animation-delay: 0.18s; }
`;

export const TableCell = styled.td`
  padding: 15px 20px;
  font-size: 14px;
  color: #4b5563;
  vertical-align: middle;
`;

/* ─── User Info Cell ─────────────────────────────────────────────────────── */
export const UserInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

export const Avatar = styled.div<{ $color: string }>`
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: ${({ $color }) => $color};
  color: #ffffff;
  font-size: 14px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  box-shadow: 0 2px 8px rgba(0,0,0,0.14);
`;

export const UserDetails = styled.div`
  display: flex;
  flex-direction: column;
`;

export const UserName = styled.span`
  font-weight: 600;
  color: #111827;
  font-size: 14px;
`;

export const UserUsername = styled.span`
  font-size: 11px;
  color: #9ca3af;
  font-family: 'DM Mono', 'Courier New', monospace;
  margin-top: 1px;
`;

/* ─── Role Badge ─────────────────────────────────────────────────────────── */
const ROLE_STYLES: Record<string, { bg: string; color: string }> = {
    SUPER_ADMIN: { bg: '#fce7f3', color: '#be185d' },
    ADMIN:       { bg: '#ede9ff', color: '#5b4fff' },
    SIMPLE_USER: { bg: '#e0faf5', color: '#00a884' },
};

export const RoleBadge = styled.span<{ $role: string }>`
  display: inline-flex;
  align-items: center;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.2px;
  background: ${({ $role }) => ROLE_STYLES[$role]?.bg ?? '#f3f4f6'};
  color:      ${({ $role }) => ROLE_STYLES[$role]?.color ?? '#6b7280'};
`;

/* ─── States ─────────────────────────────────────────────────────────────── */
export const ErrorBanner = styled.div`
  background: #fef2f2;
  border: 1px solid #fecaca;
  color: #b91c1c;
  border-radius: 10px;
  padding: 12px 16px;
  margin-bottom: 20px;
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 14px;
  font-weight: 500;
`;

export const RetryButton = styled.button`
  margin-left: auto;
  padding: 6px 14px;
  background: #5b4fff;
  color: #fff;
  border: none;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 600;
  font-family: inherit;
  cursor: pointer;
  transition: background 0.2s;

  &:hover { background: #3d2fd4; }
  &:disabled { background: #c4b5fd; cursor: not-allowed; }
`;

export const LoadingRow = styled.tr`
  td {
    padding: 48px 20px;
    text-align: center;
    color: #9ca3af;
    font-size: 14px;
  }
`;

export const Spinner = styled.div`
  display: inline-block;
  width: 18px;
  height: 18px;
  border: 2.5px solid #e8eaf2;
  border-top-color: #5b4fff;
  border-radius: 50%;
  animation: ${spin} 0.7s linear infinite;
  vertical-align: middle;
  margin-right: 8px;
`;

export const EmptyState = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 56px 20px;
  color: #9ca3af;

  svg {
    width: 44px;
    height: 44px;
    margin-bottom: 14px;
    opacity: 0.35;
  }

  p {
    font-size: 14px;
    font-weight: 500;
    margin: 0;
  }
`;