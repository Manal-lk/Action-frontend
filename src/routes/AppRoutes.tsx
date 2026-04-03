import { Navigate, Route, Routes, useParams } from 'react-router-dom';
import NotFoundPage from 'pages/NotFoundPage';
import WorkspacePage from 'pages/WorkspacePage';
import BoardPage from 'pages/BoardPage';
import BoardManagementPage from 'pages/BoardManagementPage';
import DashboardPage from 'pages/DashboardPage';
import { CreateBoardPage } from 'pages/CreateBoardPage';
import { CreateWorkspacePage } from 'pages/CreateWorkspacePage';
import UserManagementPage from 'pages/UserManagementPage';

const VALID_REALMS = ['public', 'xelops'];

const isValidRealm = (realm: any) => VALID_REALMS.includes(realm);

function RealmGuard() {
    const { realm } = useParams();
    if (!realm || !isValidRealm(realm)) {
        return <NotFoundPage />;
    }
    return (
        <Routes>
            <Route path="" element={<DashboardPage />} />
            <Route path="workspace" element={<WorkspacePage />} />
            <Route path="create-workspace" element={<CreateWorkspacePage />} />
            <Route path="board-management" element={<BoardManagementPage />} />
            <Route path="boards/:boardId" element={<BoardPage />} />
            <Route path="create-board" element={<CreateBoardPage />} />
            <Route path="user-management" element={<UserManagementPage />} />
            <Route path="*" element={<NotFoundPage />} />
        </Routes>
    );
}

export const appRoutes = () => {
    return (
        <>
            {/* Redirect root to default realm */}
            <Route path="/" element={<Navigate to="/public" replace />} />
            {/* Protected Routes - Require Authentication */}
            <Route path="/:realm/*" element={<RealmGuard />} />
            {/* 404 Route */}
            <Route path="*" element={<NotFoundPage />} />
        </>
    );
};