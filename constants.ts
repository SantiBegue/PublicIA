
import { ContractType, TenderStatus } from './types';

export const CONTRACT_TYPES: ContractType[] = [
  ContractType.TODOS,
  ContractType.OBRAS,
  ContractType.SERVICIOS,
  ContractType.SUMINISTROS,
  ContractType.ADMINISTRATIVO_ESPECIAL,
  ContractType.PRIVADO,
];

export const TENDER_STATUSES: TenderStatus[] = [
  TenderStatus.TODOS,
  TenderStatus.ABIERTA,
  TenderStatus.ADJUDICADA,
  TenderStatus.DESIERTA,
  TenderStatus.ANULADA,
  TenderStatus.EVALUACION,
];

export const LOCATIONS: string[] = [
  'Todas',
  'A Coruña', 'Álava', 'Albacete', 'Alicante', 'Almería', 'Asturias', 'Ávila', 'Badajoz', 'Barcelona', 
  'Burgos', 'Cáceres', 'Cádiz', 'Cantabria', 'Castellón', 'Ciudad Real', 'Córdoba', 'Cuenca', 
  'Girona', 'Granada', 'Guadalajara', 'Gipuzkoa', 'Huelva', 'Huesca', 'Illes Balears', 'Jaén', 
  'La Rioja', 'Las Palmas', 'León', 'Lleida', 'Lugo', 'Madrid', 'Málaga', 'Murcia', 'Navarra', 
  'Ourense', 'Palencia', 'Pontevedra', 'Salamanca', 'Santa Cruz de Tenerife', 'Segovia', 'Sevilla', 
  'Soria', 'Tarragona', 'Teruel', 'Toledo', 'Valencia', 'Valladolid', 'Bizkaia', 'Zamora', 'Zaragoza', 
  'Ceuta', 'Melilla'
];

export const QA_KEYWORDS: string[] = [
  "calidad de software",
  "testing",
  "QA",
  "aseguramiento de calidad",
  "pruebas de software",
  "automatización de pruebas",
];

export const QA_CPV_CODES: string[] = [
    "72267000-4",
    "72267100-5",
    "72263000-6",
    "48810000-9",
    "48900000-7",
];
