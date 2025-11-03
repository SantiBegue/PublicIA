
import React from 'react';
import type { Tender } from '../types';

interface ResultsCalendarProps {
  tenders: Tender[];
}

export const ResultsCalendar: React.FC<ResultsCalendarProps> = ({ tenders }) => {
  const allEvents = tenders
    .flatMap(tender => 
      tender.keyDates.map(dateInfo => ({
        ...dateInfo,
        tenderId: tender.id,
        tenderTitle: tender.title,
      }))
    )
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  if (allEvents.length === 0) {
    return null;
  }
  
  const today = new Date();
  today.setHours(0, 0, 0, 0); // Set to start of day for accurate comparison
  const upcomingEvents = allEvents.filter(event => new Date(event.date) >= today);

  return (
    <div className="bg-white p-6 md:p-8 rounded-xl shadow-lg mb-8">
      <div className="flex items-center mb-6">
        <svg className="h-8 w-8 text-blue-600 mr-3" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
        <h2 className="text-2xl font-bold text-gray-800">Calendario de Fechas Clave Próximas</h2>
      </div>
      {upcomingEvents.length > 0 ? (
        <ul className="space-y-4">
          {upcomingEvents.map((event, index) => (
            <li key={`${event.tenderId}-${index}`} className="flex items-start space-x-4 p-4 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors duration-150">
              <div className="flex-shrink-0 text-center w-16">
                <p className="text-blue-600 font-bold text-xl">
                  {new Date(event.date).toLocaleDateString('es-ES', { day: '2-digit' })}
                </p>
                <p className="text-gray-500 text-sm uppercase font-semibold">
                  {new Date(event.date).toLocaleDateString('es-ES', { month: 'short' })}
                </p>
              </div>
              <div className="flex-grow border-l-2 border-blue-200 pl-4">
                <p className="font-semibold text-gray-800">{event.event}</p>
                <p className="text-sm text-gray-600">{event.tenderTitle}</p>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-gray-600 text-center py-4">No hay fechas clave próximas en los resultados de la búsqueda.</p>
      )}
    </div>
  );
};
