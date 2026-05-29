interface Pages {
    webAPI: {
        retrieveMultipleRecords(entityType: string, options?: string, maxPageSize?: number): Promise<unknown>;
    };
}

interface User {
    contactId: Guid | null;
    email: string | null;
    firstName: string | null;
    lastName: string | null;
    userName: string | null;
    userRoles: string[];
}

declare namespace Microsoft.Dynamic365.Portal {
    function onPagesClientApiReady(callback: ($pages: Pages) => void): void;
    const User: User | null;
}