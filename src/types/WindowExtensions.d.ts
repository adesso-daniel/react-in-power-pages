interface Pages {
    webAPI: {
        retrieveMultipleRecords(entityType: string, options?: string, maxPageSize?: number): Promise<unknown>;
    };
}

declare namespace Microsoft.Dynamic365.Portal {
    function onPagesClientApiReady(callback: ($pages: Pages) => void): void;
}