
import React, { useState, useCallback } from 'react';
import { SearchForm } from './components/SearchForm';
import { ResultsPanel } from './components/ResultsPanel';
import { DetailView } from './components/DetailView';
import { searchTenders } from './services/tenderService';
import type { SearchCriteria, Tender } from './types';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ResultsCalendar } from './components/ResultsCalendar';

type View = 'search' | 'detail';

const App: React.FC = () => {
  const [view, setView] = useState<View>('search');
  const [searchResults, setSearchResults] = useState<Tender[]>([]);
  const [selectedTender, setSelectedTender] = useState<Tender | null>(null);
  const [isSearching, setIsSearching] = useState<boolean>(false);
  const [noResults, setNoResults] = useState<boolean>(false);
  const [initialSearch, setInitialSearch] = useState<boolean>(true);


  const handleSearch = useCallback(async (criteria: SearchCriteria) => {
    setIsSearching(true);
    setInitialSearch(false);
    setNoResults(false);
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    const results = await searchTenders(criteria);
    setSearchResults(results);
    if (results.length === 0) {
        setNoResults(true);
    }
    setIsSearching(false);
  }, []);

  const handleSelectTender = useCallback((tenderId: string) => {
    const tender = searchResults.find(t => t.id === tenderId);
    if (tender) {
      setSelectedTender(tender);
      setView('detail');
    }
  }, [searchResults]);

  const handleBackToSearch = useCallback(() => {
    setSelectedTender(null);
    setView('search');
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto p-4 md:p-8">
        {view === 'search' && (
          <div>
            <SearchForm onSearch={handleSearch} isSearching={isSearching} />
            {isSearching && (
                 <div className="flex justify-center items-center mt-8">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                    <p className="ml-4 text-gray-600">Buscando licitaciones...</p>
                 </div>
            )}
            {!isSearching && noResults && (
                <div className="text-center mt-8 p-6 bg-white rounded-lg shadow-md">
                    <p className="text-gray-600">No se encontraron resultados para los criterios de búsqueda seleccionados.</p>
                </div>
            )}
            {!isSearching && searchResults.length > 0 && (
              <>
                <ResultsCalendar tenders={searchResults} />
                <ResultsPanel tenders={searchResults} onSelectTender={handleSelectTender} />
              </>
            )}
            {!isSearching && searchResults.length === 0 && !noResults && initialSearch && (
                 <div className="text-center mt-8 p-6 bg-white rounded-lg shadow-md">
                    <p className="text-gray-600">Utilice el formulario para encontrar licitaciones de su interés. Se han pre-cargado filtros relacionados con QA de Software.</p>
                </div>
            )}
          </div>
        )}
        {view === 'detail' && selectedTender && (
          <DetailView tender={selectedTender} onBack={handleBackToSearch} />
        )}
      </main>
      <Footer />
    </div>
  );
};

export default App;
