
import type { SearchCriteria, Tender } from '../types';
import { ContractType, TenderStatus } from '../types';

const mockTenders: Tender[] = [
  {
    id: '1',
    expediente: 'EXP-0123/2024-MAD',
    enlace: 'https://contrataciondelestado.es/wps/poc?uri=deeplink:detalle_licitacion&idEvl=nWRy1CXfHn0BPRBxZ6UXrA%3D%3D',
    title: 'Servicio de mantenimiento integral de los edificios del Ayuntamiento de Madrid',
    contractingBody: 'Ayuntamiento de Madrid',
    baseAmount: 1250000.00,
    publicationDate: '2024-05-10',
    deadline: '2024-07-25',
    status: TenderStatus.ABIERTA,
    description: 'Contratación del servicio de mantenimiento preventivo y correctivo para todas las instalaciones y edificios dependientes del Ayuntamiento de Madrid durante un periodo de 2 años.',
    cpvCodes: ['71317210-4', '50710000-5'],
    keyDates: [
        { event: 'Publicación de la licitación', date: '2024-05-10' },
        { event: 'Fin del periodo para preguntas', date: '2024-07-15' },
        { event: 'Fecha límite para ofertas', date: '2024-07-25' },
    ]
  },
  {
    id: '2',
    expediente: 'SALUT/2024/589-BCN',
    enlace: 'https://contrataciondelestado.es/wps/poc?uri=deeplink:detalle_licitacion&idEvl=nWRy1CXfHn0BPRBxZ6UXrA%3D%3D',
    title: 'Construcción de nuevo centro de salud en el barrio de Sants, Barcelona',
    contractingBody: 'Generalitat de Catalunya - Servei Català de la Salut',
    baseAmount: 8300000.00,
    publicationDate: '2024-05-01',
    deadline: '2024-08-15',
    status: TenderStatus.ABIERTA,
    description: 'Ejecución de las obras para la construcción de un nuevo Centro de Atención Primaria (CAP) en el barrio de Sants, incluyendo cimentación, estructura, cerramientos e instalaciones.',
    cpvCodes: ['45215100-8'],
    keyDates: [
        { event: 'Publicación de la licitación', date: '2024-05-01' },
        { event: 'Fecha límite para ofertas', date: '2024-08-15' },
        { event: 'Apertura de ofertas técnicas', date: '2024-08-22' },
    ]
  },
  {
    id: '3',
    expediente: 'SUM-INFO/2024/034',
    enlace: 'https://contrataciondelestado.es/wps/poc?uri=deeplink:detalle_licitacion&idEvl=nWRy1CXfHn0BPRBxZ6UXrA%3D%3D',
    title: 'Suministro de 200 ordenadores portátiles para el personal del Ministerio de Fomento',
    contractingBody: 'Ministerio de Fomento',
    baseAmount: 180000.00,
    publicationDate: '2024-04-20',
    deadline: '2024-05-15',
    status: TenderStatus.ADJUDICADA,
    description: 'Adquisición de 200 ordenadores portátiles de última generación con software preinstalado para la renovación del parque informático del ministerio.',
    cpvCodes: ['30213100-6'],
    keyDates: [
        { event: 'Publicación de la licitación', date: '2024-04-20' },
        { event: 'Fecha límite para ofertas', date: '2024-05-15' },
    ]
  },
  {
    id: '4',
    expediente: 'CONS-TD/2024/JA-01',
    enlace: 'https://contrataciondelestado.es/wps/poc?uri=deeplink:detalle_licitacion&idEvl=nWRy1CXfHn0BPRBxZ6UXrA%3D%3D',
    title: 'Servicios de consultoría para la transformación digital y aseguramiento de calidad (QA)',
    contractingBody: 'Junta de Andalucía',
    baseAmount: 750000.00,
    publicationDate: '2024-05-12',
    deadline: '2024-07-30',
    status: TenderStatus.EVALUACION,
    description: 'Contratación de un equipo de consultores expertos para definir e implementar la estrategia de transformación digital, incluyendo testing y QA de software, de la administración autonómica.',
    cpvCodes: ['72224000-1', '72267100-5'],
    keyDates: [
        { event: 'Publicación de la licitación', date: '2024-05-12' },
        { event: 'Fecha límite para ofertas', date: '2024-07-30' },
    ]
  },
  {
    id: '5',
    expediente: 'OBR-A92-GR/2024-11',
    enlace: 'https://contrataciondelestado.es/wps/poc?uri=deeplink:detalle_licitacion&idEvl=nWRy1CXfHn0BPRBxZ6UXrA%3D%3D',
    title: 'Obras de mejora y acondicionamiento de la carretera A-92 en la provincia de Granada',
    contractingBody: 'Ministerio de Fomento',
    baseAmount: 4500000.00,
    publicationDate: '2024-04-15',
    deadline: '2024-06-01',
    status: TenderStatus.ABIERTA,
    description: 'Realización de obras para la mejora del firme, señalización y sistemas de seguridad en un tramo de 20km de la autovía A-92.',
    cpvCodes: ['45233120-6'],
    keyDates: [
        { event: 'Publicación de la licitación', date: '2024-04-15' },
        { event: 'Fecha límite para ofertas', date: '2024-06-01' },
    ]
  },
   {
    id: '6',
    expediente: 'US-SERV-LIM/2024-08',
    enlace: 'https://contrataciondelestado.es/wps/poc?uri=deeplink:detalle_licitacion&idEvl=nWRy1CXfHn0BPRBxZ6UXrA%3D%3D',
    title: 'Servicio de limpieza para las instalaciones de la Universidad de Sevilla',
    contractingBody: 'Universidad de Sevilla',
    baseAmount: 950000.00,
    publicationDate: '2024-05-18',
    deadline: '2024-08-05',
    status: TenderStatus.ABIERTA,
    description: 'Contratación del servicio de limpieza de todas las facultades, bibliotecas y edificios administrativos de la Universidad de Sevilla por un periodo de 3 años.',
    cpvCodes: ['90910000-9'],
    keyDates: [
        { event: 'Publicación de la licitación', date: '2024-05-18' },
        { event: 'Fecha límite para ofertas', date: '2024-08-05' },
    ]
  },
  {
    id: '9',
    expediente: 'MAETD-QA-EGOV/2024',
    enlace: 'https://contrataciondelestado.es/wps/poc?uri=deeplink:detalle_licitacion&idEvl=nWRy1CXfHn0BPRBxZ6UXrA%3D%3D',
    title: 'Servicios de aseguramiento de calidad (QA) y pruebas de software para la nueva plataforma de e-government',
    contractingBody: 'Ministerio de Asuntos Económicos y Transformación Digital',
    baseAmount: 450000.00,
    publicationDate: '2024-05-25',
    deadline: '2024-08-10',
    status: TenderStatus.ABIERTA,
    description: 'Contratación de un servicio externo para realizar el testing funcional, de rendimiento y de seguridad de la nueva plataforma digital del gobierno. Incluye automatización de pruebas.',
    cpvCodes: ['72267100-5', '72267000-4'],
    keyDates: [
        { event: 'Publicación', date: '2024-05-25' },
        { event: 'Reunión informativa', date: '2024-06-20' },
        { event: 'Fecha Límite', date: '2024-08-10' },
        { event: 'Apertura de ofertas', date: '2024-08-16' },
    ]
  },
];

export const searchTenders = async (criteria: SearchCriteria): Promise<Tender[]> => {
  return mockTenders.filter(tender => {
    const keywordsMatch = criteria.keywords.length === 0 || criteria.keywords.some(kw => 
        tender.title.toLowerCase().includes(kw.toLowerCase()) || 
        tender.description.toLowerCase().includes(kw.toLowerCase())
    );
    
    const cpvMatch = criteria.cpvCodes.length === 0 || criteria.cpvCodes.some(cpv => tender.cpvCodes.includes(cpv));
    
    const contractTypeMatch = criteria.contractType === ContractType.TODOS || 
      (tender.description.toLowerCase().includes('obra') && criteria.contractType === ContractType.OBRAS) ||
      (tender.description.toLowerCase().includes('servicio') && criteria.contractType === ContractType.SERVICIOS) ||
      (tender.description.toLowerCase().includes('suministro') && criteria.contractType === ContractType.SUMINISTROS);
      
    const contractingBodyMatch = !criteria.contractingBody || tender.contractingBody.toLowerCase().includes(criteria.contractingBody.toLowerCase());
    const statusMatch = criteria.status === TenderStatus.TODOS || tender.status === criteria.status;
    const minAmountMatch = !criteria.minAmount || tender.baseAmount >= criteria.minAmount;
    const maxAmountMatch = !criteria.maxAmount || tender.baseAmount <= criteria.maxAmount;
    const locationMatch = criteria.location === 'Todas' || tender.contractingBody.toLowerCase().includes(criteria.location.toLowerCase());

    return keywordsMatch && cpvMatch && contractTypeMatch && contractingBodyMatch && statusMatch && minAmountMatch && maxAmountMatch && locationMatch;
  });
};
