/**
 * i18n - Translations FR / EN
 * Usage: import { useTranslation } from 'hooks/useTranslation';
 */

export type Lang = 'fr' | 'en';

export const translations = {
  fr: {
    // Page
    page_title: 'Utilisateurs',
    page_subtitle: 'Gérez les membres et leurs permissions',

    // Stats
    total_users: 'Total utilisateurs',
    admins: 'Administrateurs',
    regular_users: 'Utilisateurs',

    // Toolbar
    filter_placeholder: 'Rechercher par nom, email ou username...',
    all_roles: 'Tous les rôles',
    role_admin: 'Admin',
    role_user: 'Utilisateur',

    // Table columns
    col_user: 'UTILISATEUR',
    col_email: 'EMAIL',
    col_username: 'USERNAME',
    col_role: 'RÔLE',
    col_actions: 'ACTIONS',

    // Badges
    badge_admin: 'Admin',
    badge_user: 'Utilisateur',

    // Action buttons
    action_view: 'Voir',
    action_edit: 'Modifier',
    action_delete: 'Supprimer',

    // States
    loading: 'Chargement...',
    error: 'Erreur lors du chargement',
    retry: 'Réessayer',
    no_users: 'Aucun utilisateur trouvé',
    no_email: '—',

    // Refresh
    refresh: 'Actualiser',
  },
  en: {
    // Page
    page_title: 'Users',
    page_subtitle: 'Manage members and their permissions',

    // Stats
    total_users: 'Total users',
    admins: 'Administrators',
    regular_users: 'Users',

    // Toolbar
    filter_placeholder: 'Search by name, email or username...',
    all_roles: 'All roles',
    role_admin: 'Admin',
    role_user: 'User',

    // Table columns
    col_user: 'USER',
    col_email: 'EMAIL',
    col_username: 'USERNAME',
    col_role: 'ROLE',
    col_actions: 'ACTIONS',

    // Badges
    badge_admin: 'Admin',
    badge_user: 'User',

    // Action buttons
    action_view: 'View',
    action_edit: 'Edit',
    action_delete: 'Delete',

    // States
    loading: 'Loading...',
    error: 'Error loading users',
    retry: 'Retry',
    no_users: 'No users found',
    no_email: '—',

    // Refresh
    refresh: 'Refresh',
  },
} as const;

export type TranslationKey = keyof typeof translations.fr;