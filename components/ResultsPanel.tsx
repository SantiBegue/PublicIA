
import React from 'react';
import type { Tender } from '../types';

interface ResultsPanelProps {
  tenders: Tender[];
  onSelectTender: (id: string) => void;
}

const statusColorMap: { [key: string]: string } = {
  'Abierta': 'bg-green-100 text-green-800',
  'Adjudicada': 'bg-blue-100 text-blue-800',
  'Desierta': 'bg-yellow-100 text-yellow-800',
  'Anulada': 'bg-red-100 text-red-800',
  'En Evaluación': 'bg-indigo-100 text-indigo-800',
};

export const ResultsPanel: React.FC<ResultsPanelProps> = ({ tenders, onSelectTender }) => {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' }).format(value);
  };

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden">
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-800">Resultados de la Búsqueda</h3>
        <p className="text-sm text-gray-500 mt-1">Se han encontrado {tenders.length} licitaciones.</p>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Título de la Licitación</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Expediente</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Órgano Contratación</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Importe Base</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Fecha Límite</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Estado</th>
              <th scope="col" className="relative px-6 py-3">
                <span className="sr-only">Acciones</span>
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {tenders.map((tender) => (
              <tr key={tender.id} className="hover:bg-gray-50 transition-colors duration-150">
                <td className="px-6 py-4 whitespace-normal max-w-sm">
                  <a 
                    href={tender.enlace} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-blue-600 hover:text-blue-800 hover:underline"
                    title="Ver publicación oficial"
                  >
                    {tender.title}
                  </a>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-600 font-mono">{tender.expediente}</div>
                </td>
                <td className="px-6 py-4 whitespace-normal">
                  <div className="text-sm text-gray-600">{tender.contractingBody}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900 font-medium">{formatCurrency(tender.baseAmount)}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{tender.deadline}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${statusColorMap[tender.status]}`}>
                    {tender.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <button
                    onClick={() => onSelectTender(tender.id)}
                    className="text-blue-600 hover:text-blue-900 font-semibold"
                  >
                    Ver Detalles
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
