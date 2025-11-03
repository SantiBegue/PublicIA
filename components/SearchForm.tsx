
import React, { useState } from 'react';
import type { SearchCriteria } from '../types';
import { ContractType, TenderStatus } from '../types';
import { CONTRACT_TYPES, TENDER_STATUSES, LOCATIONS, QA_KEYWORDS, QA_CPV_CODES } from '../constants';

interface SearchFormProps {
  onSearch: (criteria: SearchCriteria) => void;
  isSearching: boolean;
}

const TagInput: React.FC<{
  label: string;
  id: string;
  tags: string[];
  onTagsChange: (newTags: string[]) => void;
  placeholder: string;
}> = ({ label, id, tags, onTagsChange, placeholder }) => {
  const [inputValue, setInputValue] = useState('');

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      const newTag = inputValue.trim();
      if (newTag && !tags.includes(newTag)) {
        onTagsChange([...tags, newTag]);
      }
      setInputValue('');
    }
  };

  const removeTag = (tagToRemove: string) => {
    onTagsChange(tags.filter(tag => tag !== tagToRemove));
  };
  
  return (
      <div>
        <label htmlFor={id} className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
        <div className="flex flex-wrap gap-2 p-2 border border-gray-300 rounded-md shadow-sm">
            {tags.map(tag => (
                <span key={tag} className="flex items-center gap-1 bg-blue-100 text-blue-800 text-sm font-medium px-2.5 py-0.5 rounded-full">
                    {tag}
                    <button type="button" onClick={() => removeTag(tag)} className="text-blue-600 hover:text-blue-900">
                        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd"></path></svg>
                    </button>
                </span>
            ))}
            <input
              type="text"
              id={id}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={placeholder}
              className="flex-grow p-1 border-0 focus:ring-0"
            />
        </div>
      </div>
  );
};


export const SearchForm: React.FC<SearchFormProps> = ({ onSearch, isSearching }) => {
  const [criteria, setCriteria] = useState<SearchCriteria>({
    keywords: [...QA_KEYWORDS],
    cpvCodes: [...QA_CPV_CODES],
    contractType: ContractType.TODOS,
    contractingBody: '',
    status: TenderStatus.TODOS,
    minAmount: '',
    maxAmount: '',
    location: 'Todas',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setCriteria(prev => ({ ...prev, [name]: value }));
  };

  const handleListChange = (field: 'keywords' | 'cpvCodes', newList: string[]) => {
      setCriteria(prev => ({ ...prev, [field]: newList }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSearch(criteria);
  };

  return (
    <div className="bg-white p-6 md:p-8 rounded-xl shadow-lg mb-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Búsqueda Avanzada de Licitaciones</h2>
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          <div className="md:col-span-2 lg:col-span-3">
            <TagInput 
                id="keywords"
                label="Palabras Clave (presiona Enter o ',' para añadir)"
                tags={criteria.keywords}
                onTagsChange={(newTags) => handleListChange('keywords', newTags)}
                placeholder="Añadir palabra clave..."
            />
          </div>

          <div className="md:col-span-2 lg:col-span-3">
            <TagInput 
                id="cpvCodes"
                label="Códigos CPV (presiona Enter o ',' para añadir)"
                tags={criteria.cpvCodes}
                onTagsChange={(newTags) => handleListChange('cpvCodes', newTags)}
                placeholder="Añadir código CPV..."
            />
          </div>
          
          <div>
            <label htmlFor="contractType" className="block text-sm font-medium text-gray-700 mb-1">Tipo de Contrato</label>
            <select
              name="contractType"
              id="contractType"
              value={criteria.contractType}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
            >
              {CONTRACT_TYPES.map(type => <option key={type} value={type}>{type}</option>)}
            </select>
          </div>

          <div>
            <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-1">Estado</label>
            <select
              name="status"
              id="status"
              value={criteria.status}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
            >
              {TENDER_STATUSES.map(status => <option key={status} value={status}>{status}</option>)}
            </select>
          </div>

          <div>
            <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-1">Ubicación Geográfica</label>
            <select
              name="location"
              id="location"
              value={criteria.location}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
            >
              {LOCATIONS.map(loc => <option key={loc} value={loc}>{loc}</option>)}
            </select>
          </div>

          <div className="md:col-span-2">
            <label htmlFor="contractingBody" className="block text-sm font-medium text-gray-700 mb-1">Órgano de Contratación</label>
            <input
              type="text"
              name="contractingBody"
              id="contractingBody"
              value={criteria.contractingBody}
              onChange={handleChange}
              placeholder="Ej: Ayuntamiento de Madrid, Ministerio de Fomento..."
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div className="md:col-span-2 lg:col-span-1 grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="minAmount" className="block text-sm font-medium text-gray-700 mb-1">Importe Mínimo (€)</label>
              <input
                type="number"
                name="minAmount"
                id="minAmount"
                value={criteria.minAmount}
                onChange={handleChange}
                placeholder="Desde"
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div>
              <label htmlFor="maxAmount" className="block text-sm font-medium text-gray-700 mb-1">Importe Máximo (€)</label>
              <input
                type="number"
                name="maxAmount"
                id="maxAmount"
                value={criteria.maxAmount}
                onChange={handleChange}
                placeholder="Hasta"
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>
        </div>

        <div className="mt-8 flex justify-end">
          <button
            type="submit"
            disabled={isSearching}
            className="flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-blue-300 disabled:cursor-not-allowed"
          >
            {isSearching ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Buscando...
              </>
            ) : (
                'Buscar'
            )}
          </button>
        </div>
      </form>
    </div>
  );
};
