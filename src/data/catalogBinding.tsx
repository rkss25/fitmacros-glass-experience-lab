// Compatibility provider for non-iOS and development environments.
import React from 'react';
import {legacyCatalog} from './legacyCatalogAccess';
import {CatalogContext} from './catalogAccess';
export function CatalogProvider({children}:{children:React.ReactNode}){return <CatalogContext.Provider value={legacyCatalog}>{children}</CatalogContext.Provider>;}
