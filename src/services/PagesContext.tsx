import React, { createContext, useContext, useEffect, useState } from 'react';

interface PagesContextValue {
    pages: Pages | null;
    ready: boolean;
}

const PagesContext = createContext<PagesContextValue>({
    pages: null,
    ready: false,
});

export function usePages(): PagesContextValue {
    return useContext(PagesContext);
}

interface PagesProviderProps {
    children: React.ReactNode;
}

export function PagesProvider({ children }: PagesProviderProps) {
    const [pages, setPages] = useState<Pages | null>(null);
    const [ready, setReady] = useState(false);

    useEffect(() => {
        if (typeof Microsoft.Dynamic365.Portal.onPagesClientApiReady === 'function') {
            Microsoft.Dynamic365.Portal.onPagesClientApiReady(($pages) => {
                setPages($pages);
                setReady(true);
            });
        } else {
            setReady(true);
        }
    }, []);

    return (
        <PagesContext.Provider value={{ pages, ready }}>
            {children}
        </PagesContext.Provider>
    );
}
