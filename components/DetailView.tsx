
import React, { useState, useEffect } from 'react';
import type { Tender, TenderAnalysis } from '../types';
import { analyzeTender } from '../services/geminiService';
import { AnalysisSection } from './AnalysisSection';

interface DetailViewProps {
  tender: Tender;
  onBack: () => void;
}

const DetailCard: React.FC<{ title: string; value: string | number; currency?: boolean }> = ({ title, value, currency }) => (
    <div className="bg-gray-50 p-4 rounded-lg">
        <h4 className="text-sm font-medium text-gray-500">{title}</h4>
        <p className="text-lg font-semibold text-gray-900 mt-1">
            {currency ? new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' }).format(value as number) : value}
        </p>
    </div>
);

const SkeletonLoader: React.FC = () => (
    <div className="animate-pulse">
        <div className="h-6 bg-gray-200 rounded w-3/4 mb-4"></div>
        <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
        <div className="h-4 bg-gray-200 rounded w-5/6 mb-6"></div>
        
        <div className="h-6 bg-gray-200 rounded w-1/2 mb-4"></div>
        <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
        <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
        <div className="h-4 bg-gray-200 rounded w-3/4 mb-6"></div>

        <div className="h-6 bg-gray-200 rounded w-1/2 mb-4"></div>
        <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
        <div className="h-4 bg-gray-200 rounded w-full mb-6"></div>
    </div>
);

export const DetailView: React.FC<DetailViewProps> = ({ tender, onBack }) => {
  const [analysis, setAnalysis] = useState<TenderAnalysis | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const getAnalysis = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const result = await analyzeTender(tender);
        setAnalysis(result);
      } catch (err) {
        setError('No se pudo generar el análisis. Por favor, inténtelo de nuevo más tarde.');
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    getAnalysis();
  }, [tender]);

  return (
    <div className="bg-white p-6 md:p-8 rounded-xl shadow-lg">
      <button onClick={onBack} className="flex items-center text-sm font-semibold text-blue-600 hover:text-blue-800 mb-6">
        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
        Volver a Resultados
      </button>

      <h2 className="text-2xl md:text-3xl font-bold text-gray-900">{tender.title}</h2>
      
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mt-2">
        <div>
          <p className="text-md text-gray-600">{tender.contractingBody}</p>
          <p className="text-sm text-gray-500 mt-1 font-mono">
            <strong>Expediente:</strong> {tender.expediente}
          </p>
        </div>
        <a 
            href={tender.enlace} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="inline-flex items-center mt-4 sm:mt-0 px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        >
            Ver Publicación Oficial
            <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
        </a>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 border-t border-b border-gray-200 py-6">
          <DetailCard title="Importe Base" value={tender.baseAmount} currency />
          <DetailCard title="Estado" value={tender.status} />
          <DetailCard title="Publicación" value={tender.publicationDate} />
          <DetailCard title="Fecha Límite" value={tender.deadline} />
      </div>

      <h3 className="text-xl font-bold text-gray-800 mt-8 mb-4">Análisis por IA de los Pliegos</h3>
      
      {isLoading && <SkeletonLoader />}
      {error && <div className="text-center p-6 bg-red-50 text-red-700 rounded-lg">{error}</div>}

      {analysis && !isLoading && (
        <div className="space-y-8">
            <AnalysisSection title="Información General">
                <p className="text-gray-700 leading-relaxed">{analysis.informacionGeneral.resumen}</p>
                <ul className="mt-4 space-y-2 list-disc list-inside">
                    <li><strong>Objeto del Contrato:</strong> {analysis.informacionGeneral.objetoContrato}</li>
                    <li><strong>Valor Estimado:</strong> {analysis.informacionGeneral.valorEstimado}</li>
                    <li><strong>Tipo de Contrato:</strong> {analysis.informacionGeneral.tipoContrato}</li>
                </ul>
            </AnalysisSection>

            <AnalysisSection title="Requisitos de Solvencia">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <h5 className="font-semibold text-gray-800 mb-2">Económica y Financiera</h5>
                        <ul className="space-y-2 list-disc list-inside text-gray-700">
                            {analysis.requisitosSolvencia.economica.map((req, i) => <li key={i}>{req}</li>)}
                        </ul>
                    </div>
                    <div>
                        <h5 className="font-semibold text-gray-800 mb-2">Técnica y Profesional</h5>
                        <ul className="space-y-2 list-disc list-inside text-gray-700">
                            {analysis.requisitosSolvencia.tecnica.map((req, i) => <li key={i}>{req}</li>)}
                        </ul>
                    </div>
                </div>
            </AnalysisSection>

            <AnalysisSection title="Criterios de Adjudicación">
                 <div className="flow-root">
                    <ul className="-my-4 divide-y divide-gray-200">
                        {analysis.criteriosAdjudicacion.map((c, i) => (
                            <li key={i} className="flex items-center py-4 space-x-4">
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-medium text-gray-900 truncate">{c.criterio}</p>
                                </div>
                                <div className="inline-flex items-center text-base font-semibold text-gray-900">
                                    {c.ponderacion}
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </AnalysisSection>

            <AnalysisSection title="Prescripciones Técnicas Clave">
                <ul className="space-y-2 list-disc list-inside text-gray-700">
                    {analysis.prescripcionesTecnicas.map((pt, i) => <li key={i}>{pt}</li>)}
                </ul>
            </AnalysisSection>

             <AnalysisSection title="Fechas Clave">
                <ul className="space-y-2 list-disc list-inside text-gray-700">
                    {analysis.fechasClave.map((fc, i) => <li key={i}><strong>{fc.evento}:</strong> {fc.fecha}</li>)}
                </ul>
            </AnalysisSection>
        </div>
      )}
    </div>
  );
};
