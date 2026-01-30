export const API_ROUTES = {
    AUTH: {
        LOGIN: () =>'/auth/login',
        REGISTER: () =>'/auth/register',
        LOGOUT: () =>'/auth/logout',
        REFRESH: () =>'/auth/refresh',
    },
    USERS: {
        CREATE: () =>'/users',
        UPDATE: (id: string) =>'/users/' +id,
        DELETE: (id: string) =>'/users/' + id,
        ALL: () =>'/users',
        FIND: (id: string) =>`/users/`+ id,
    },
    CATEGORIES: {
        CREATE: () =>'/categories',
        UPDATE: (id: string) =>'/categories/' +id,
        DELETE: (id: string) =>'/categories' + id,
        ALL: () =>'/categories',
        FIND: (id: string) =>`/categories/`+ id,
    },
    NEWS: {
        CREATE: () =>'/news',
        UPDATE: (id: string) =>'/news/update/' +id,
        DELETE: (id: string) =>'/news/' + id,
        ALL: () =>'/news/',
        FIND: (id: string) =>'/news/'+ id,
    },
} as const;