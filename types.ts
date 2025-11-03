
export enum ContractType {
  OBRAS = 'Obras',
  SERVICIOS = 'Servicios',
  SUMINISTROS = 'Suministros',
  ADMINISTRATIVO_ESPECIAL = 'Administrativo Especial',
  PRIVADO = 'Privado',
  TODOS = 'Todos',
}

export enum TenderStatus {
  ABIERTA = 'Abierta',
  ADJUDICADA = 'Adjudicada',
  DESIERTA = 'Desierta',
  ANULADA = 'Anulada',
  EVALUACION = 'En Evaluación',
  TODOS = 'Todos',
}

export interface SearchCriteria {
  keywords: string[];
  cpvCodes: string[];
  contractType: ContractType;
  contractingBody: string;
  status: TenderStatus;
  minAmount: number | '';
  maxAmount: number | '';
  location: string;
}

export interface Tender {
  id: string;
  expediente: string;
  enlace: string;
  title: string;
  contractingBody: string;
  baseAmount: number;
  publicationDate: string;
  deadline: string;
  status: TenderStatus;
  description: string;
  cpvCodes: string[];
  keyDates: { event: string; date: string }[];
}

export interface TenderAnalysis {
  informacionGeneral: {
    resumen: string;
    objetoContrato: string;
    valorEstimado: string;
    tipoContrato: string;
  };
  requisitosSolvencia: {
    economica: string[];
    tecnica: string[];
  };
  criteriosAdjudicacion: {
    criterio: string;
    ponderacion: string;
  }[];
  prescripcionesTecnicas: string[];
  fechasClave: {
    evento: string;
    fecha: string;
  }[];
}
