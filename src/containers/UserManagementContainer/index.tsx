import React, { useMemo, useState, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import Sidebar from 'components/layout/Sidebar';
import { PageWithHeader } from '@/shared/Layout/PageWithHeader';
import {
    Avatar,
    ContentWrapper,
    EmptyState,
    ErrorBanner,
    FilterBar,
    HeaderRow,
    LoadingRow,
    PageWrapper,
    RetryButton,
    RoleBadge,
    RoleFilter,
    SearchInput,
    SearchWrapper,
    Spinner,
    StatCard,
    StatIcon,
    StatLabel,
    StatValue,
    StatsRow,
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeadCell,
    TableRow,
    TableWrapper,
    Title,
    UserCount,
    UserDetails,
    UserInfo,
    UserName,
    UserUsername,
} from './UserManagementContainer.styled';
import { useGetUsersQuery } from 'services/apis/users.api';
import type { TUserManagement } from 'types/users.type';

/* ─── Avatar colour palette ─── */
const AVATAR_COLORS = [
    '#6366f1', '#8b5cf6', '#ec4899', '#14b8a6',
    '#f59e0b', '#10b981', '#3b82f6', '#ef4444',
];

const getAvatarColor = (id: number) => AVATAR_COLORS[id % AVATAR_COLORS.length];

const getInitials = (name: string | null) => {
    if (!name) return '';

    const parts = name.trim().split(' ').filter(Boolean);

    if (parts.length === 1) {
        return parts[0][0].toUpperCase();
    }

    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
};

/* ─── Role labels — driven by i18n ─── */
const ROLE_KEYS: Record<string, string> = {
    SUPER_ADMIN: 'users.role_super_admin',
    ADMIN:       'users.role_admin',
    SIMPLE_USER: 'users.role_user',
};

/* ─── Icons ─── */
const IconUsers = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/>
        <circle cx="9" cy="7" r="4"/>
        <path d="M23 21v-2a4 4 0 00-3-3.87"/>
        <path d="M16 3.13a4 4 0 010 7.75"/>
    </svg>
);

const IconShield = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
    </svg>
);

const IconUser = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/>
        <circle cx="12" cy="7" r="4"/>
    </svg>
);

const IconSearch = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="11" cy="11" r="8"/>
        <line x1="21" y1="21" x2="16.65" y2="16.65"/>
    </svg>
);

/* ─── Component ─── */
const UserManagementContainer: React.FC = () => {
    const { t } = useTranslation();
    const { data = [], isLoading, error, refetch, isFetching } = useGetUsersQuery();

    const [searchQuery, setSearchQuery] = useState('');
    const [roleFilter, setRoleFilter]   = useState('');

    /* Client-side filtering */
    const filteredUsers = useMemo(() => {
        let list: TUserManagement[] = [...data];

        if (searchQuery.trim()) {
            const q = searchQuery.toLowerCase();
            list = list.filter(
                (u) =>
                    u.fullname?.toLowerCase().includes(q) ||
                    u.username?.toLowerCase().includes(q) ||
                    u.email?.toLowerCase().includes(q),
            );
        }

        if (roleFilter) {
            list = list.filter((u) => u.role === roleFilter);
        }

        return list;
    }, [data, searchQuery, roleFilter]);

    /* Stats */
    const adminCount   = data.filter((u) => u.role === 'ADMIN' || u.role === 'SUPER_ADMIN').length;
    const regularCount = data.filter((u) => u.role === 'SIMPLE_USER').length;

    const handleSearch     = useCallback((e: React.ChangeEvent<HTMLInputElement>)  => setSearchQuery(e.target.value), []);
    const handleRoleFilter = useCallback((e: React.ChangeEvent<HTMLSelectElement>) => setRoleFilter(e.target.value),  []);

    return (
        <PageWrapper>
            <Sidebar activeItem="" />
            <PageWithHeader title={t('users.page_title')}>
                <ContentWrapper>

                    {/* ── Title row ── */}
                    <HeaderRow>
                        <Title>
                            {t('users.title')}
                            {!isLoading && (
                                <UserCount>
                                    {filteredUsers.length} / {data.length}
                                </UserCount>
                            )}
                        </Title>
                    </HeaderRow>

                    {/* ── Stats ── */}
                    <StatsRow>
                        <StatCard>
                            <StatIcon $variant="purple"><IconUsers /></StatIcon>
                            <div>
                                <StatValue>{data.length}</StatValue>
                                <StatLabel>{t('users.stat_total')}</StatLabel>
                            </div>
                        </StatCard>
                        <StatCard>
                            <StatIcon $variant="purple"><IconShield /></StatIcon>
                            <div>
                                <StatValue>{adminCount}</StatValue>
                                <StatLabel>{t('users.stat_admins')}</StatLabel>
                            </div>
                        </StatCard>
                        <StatCard>
                            <StatIcon $variant="green"><IconUser /></StatIcon>
                            <div>
                                <StatValue>{regularCount}</StatValue>
                                <StatLabel>{t('users.stat_users')}</StatLabel>
                            </div>
                        </StatCard>
                    </StatsRow>

                    {/* ── Error banner ── */}
                    {error && (
                        <ErrorBanner>
                            ⚠️ {t('users.error_loading')}
                            <RetryButton onClick={refetch} disabled={isFetching}>
                                {isFetching
                                    ? <><Spinner />{t('users.loading')}</>
                                    : t('users.retry')
                                }
                            </RetryButton>
                        </ErrorBanner>
                    )}

                    {/* ── Filter bar ── */}
                    <FilterBar>
                        <SearchWrapper>
                            <IconSearch />
                            <SearchInput
                                type="text"
                                placeholder={t('users.search_placeholder')}
                                value={searchQuery}
                                onChange={handleSearch}
                            />
                        </SearchWrapper>

                        <RoleFilter value={roleFilter} onChange={handleRoleFilter}>
                            <option value="">{t('users.all_roles')}</option>
                            <option value="ADMIN">{t('users.role_admin')}</option>
                            <option value="SIMPLE_USER">{t('users.role_user')}</option>
                        </RoleFilter>
                    </FilterBar>

                    {/* ── Table ── */}
                    <TableWrapper>
                        <Table>
                            <TableHead>
                                <tr>
                                    <TableHeadCell>{t('users.col_user')}</TableHeadCell>
                                    <TableHeadCell>{t('users.col_email')}</TableHeadCell>
                                    <TableHeadCell>{t('users.col_username')}</TableHeadCell>
                                    <TableHeadCell>{t('users.col_role')}</TableHeadCell>
                                </tr>
                            </TableHead>
                            <TableBody>
                                {isLoading ? (
                                    <LoadingRow>
                                        <td colSpan={4}>
                                            <Spinner />{t('users.loading')}
                                        </td>
                                    </LoadingRow>
                                ) : filteredUsers.length === 0 ? (
                                    <tr>
                                        <td colSpan={4}>
                                            <EmptyState>
                                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                                                    <circle cx="9" cy="7" r="4"/>
                                                    <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                                                    <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                                                </svg>
                                                <p>
                                                    {searchQuery || roleFilter
                                                        ? t('users.no_results_filter')
                                                        : t('users.no_results')
                                                    }
                                                </p>
                                            </EmptyState>
                                        </td>
                                    </tr>
                                ) : (
                                    filteredUsers.map((user) => (
                                        <TableRow key={user.id}>
                                            <TableCell>
                                                <UserInfo>
                                                    <Avatar $color={getAvatarColor(user.id)}>
                                                        {getInitials(user.username || user.fullname)}
                                                    </Avatar>
                                                    <UserDetails>
                                                        <UserName>{user.fullname}</UserName>
                                                        <UserUsername>#{user.id}</UserUsername>
                                                    </UserDetails>
                                                </UserInfo>
                                            </TableCell>
                                            <TableCell>{user.email ?? '—'}</TableCell>
                                            <TableCell>{user.username}</TableCell>
                                            <TableCell>
                                                <RoleBadge $role={user.role}>
                                                    {t(ROLE_KEYS[user.role] ?? 'users.role_user')}
                                                </RoleBadge>
                                            </TableCell>
                                        </TableRow>
                                    ))
                                )}
                            </TableBody>
                        </Table>
                    </TableWrapper>

                </ContentWrapper>
            </PageWithHeader>
        </PageWrapper>
    );
};

export default UserManagementContainer;