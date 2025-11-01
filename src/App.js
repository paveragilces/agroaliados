/**
 * Aplicación de React: Centro de Control AgroAliados
 * Versión: 5.2 - Capacitación Vinculada
 * Fecha: 31 de octubre de 2025
 * * --- NUEVO EN v5.2 ---
 * - Módulo Capacitación: Ahora tiene "Asignadas", "Completadas" y "Biblioteca".
 * - Módulo Planes de Acción: Ahora es "Mis Tareas" para el Productor.
 * - Lógica: Al calificar bajo en Bioseguridad (<= 3 estrellas), se crea una Tarea (Plan de Acción).
 * - Lógica: Esta tarea está VINCULADA a un módulo de capacitación.
 * - Lógica: Cuando el Productor "Completa" la capacitación asignada, la Tarea (Plan de Acción) se marca como "Resuelta" automáticamente.
 * - UI (Manager): El manager ahora ve el progreso de cuántas fincas han completado cada módulo.
 * * --- NUEVO EN v5.1 ---
 * - Nuevo Módulo: "Planes de Acción" (Manager) y "Mis Tareas" (Productor).
 * - Nuevo Módulo: "Biblioteca de Capacitación" (Manager y Productor).
 * - Lógica: Al calificar bajo en Bioseguridad (<= 3 estrellas), se genera automáticamente un "Plan de Acción" (Tarea) para el productor.
 * - UI: Añadidos nuevos iconos para Tareas y Capacitación.
 */

import React, { useState, useEffect, useMemo, useCallback } from 'react';

// --- (INICIO) Iconos SVG como componentes de React ---
// Usamos SVGs en línea para evitar dependencias externas
const IconDashboard = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 20V10M18 20V4M6 20V16" />
  </svg>
);

const IconVisitantes = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="8.5" cy="7" r="4" /><line x1="20" y1="8" x2="20" y2="14" /><line x1="23" y1="11" x2="17" y2="11" />
  </svg>
);

const IconBioseguridad = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>
);

const IconAlerta = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" /><line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" />
  </svg>);

const IconSatelite = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M11.7 5.014A5.82 5.82 0 0 1 16.2 3c3.516 0 6.362 2.766 6.362 6.162 0 3.396-2.846 6.162-6.362 6.162a5.82 5.82 0 0 1-4.5-1.91" />
    <path d="M18.838 12.5C18.378 17.584 13.96 21 8 21s-10-3.582-10-8 3.582-8 8-8c1.39 0 2.682.31 3.838.838" />
    <path d="M16 8l3 4m0 0l-3 4m3-4H8.5" />
  </svg>
);

const IconCertificado = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 10V3M7 10v11h10V10M19 10a7 7 0 0 1-14 0" />
    <path d="M12 15a3 3 0 0 0-3 3h6a3 3 0 0 0-3-3" />
  </svg>
);

const IconProveedores = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12.5 17.5l-3 3-2-2" />
    <path d="M10.5 20.5L2 12l5-5L14 14l-1.5 1.5" />
    <path d="M18 10l-6-6" />
    <path d="M10 10l-1.5 1.5L10 13l1.5-1.5L10 10z" />
  </svg>
);

const IconMapa = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6" />
    <line x1="8" y1="2" x2="8" y2="18" /><line x1="16" y1="6" x2="16" y2="22" />
  </svg>
);

const IconFincas = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 18.5a1.5 1.5 0 0 1-3 0 1.5 1.5 0 0 1 3 0Zm-6.5-1A1.5 1.5 0 0 1 7.5 19a1.5 1.5 0 0 1-1.5-1.5 1.5 1.5 0 0 1 3 0Zm-5-1A1.5 1.5 0 0 1 2.5 19a1.5 1.5 0 0 1-1.5-1.5 1.5 1.5 0 0 1 3 0Z" />
    <path d="M17 17.8a1.5 1.5 0 0 0-3 0v-4.3a1.5 1.5 0 0 1 3 0v4.3Z" />
    <path d="M10.5 17.3a1.5 1.5 0 0 0-3 0v-6.8a1.5 1.5 0 0 1 3 0v6.8Z" />
    <path d="M4 16.5a1.5 1.5 0 0 0-3 0v-9a1.5 1.5 0 0 1 3 0v9Z" />
    <path d="M17 12V7.7a1.5 1.5 0 0 0-3 0V12" />
    <path d="M10.5 10V3.7a1.5 1.5 0 0 0-3 0V10" />
    <path d="M4 6.5V2.2a1.5 1.5 0 0 0-3 0V6.5" />
    <path d="M22 17.5a1.5 1.5 0 0 1-3 0 1.5 1.5 0 0 1 3 0Z" />
    <path d="M22 17.8a1.5 1.5 0 0 0-3 0v-10.3a1.5 1.5 0 0 1 3 0v10.3Z" />
    <path d="M22 6.5V3.7a1.5 1.5 0 0 0-3 0V6.5" />
  </svg>
);

const IconUser = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
  </svg>
);

const IconChevronDown = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="6 9 12 15 18 9"></polyline>
  </svg>
);

const IconChevronRight = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="9 18 15 12 9 6"></polyline>
  </svg>
);

const IconX = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line>
  </svg>
);

const IconCheck = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12"></polyline>
  </svg>
);

const IconCheckCircle = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
    <polyline points="22 4 12 14.01 9 11.01" />
  </svg>
);

const IconBookOpen = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
  </svg>
);

const IconUpload = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="17 8 12 3 7 8" /><line x1="12" y1="3" x2="12" y2="15" />
  </svg>
);

const IconGPS = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="3" /><line x1="12" y1="2" x2="12" y2="5" /><line x1="12" y1="19" x2="12" y2="22" /><line x1="2" y1="12" x2="5" y2="12" /><line x1="19" y1="12" x2="22" y2="12" />
  </svg>
);

const IconFile = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" /><polyline points="13 2 13 9 20 9" />
  </svg>
);

const IconCalendar = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" />
  </svg>
);

const IconUserCheck = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="8.5" cy="7" r="4" /><polyline points="17 11 19 13 23 9" />
  </svg>
);

const IconBell = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.73 21a2 2 0 0 1-3.46 0" />
  </svg>
);

const IconTemp = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z" />
  </svg>
);

const IconRain = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 17a5 5 0 0 0-3-8.29V7a5 5 0 0 0-10 0v1.71A5 5 0 0 0 2 17" /><path d="M16 17v1" /><path d="M8 17v1" /><path d="M12 17v1" /><path d="M12 21v1" /><path d="M16 21v1" /><path d="M8 21v1" />
  </svg>
);

const IconSun = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="5" /><line x1="12" y1="1" x2="12" y2="3" /><line x1="12" y1="21" x2="12" y2="23" /><line x1="4.22" y1="4.22" x2="5.64" y2="5.64" /><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" /><line x1="1" y1="12" x2="3" y2="12" /><line x1="21" y1="12" x2="23" y2="12" /><line x1="4.22" y1="19.78" x2="5.64" y2="18.36" /><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
  </svg>
);

const IconStar = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
  </svg>
);
// --- (FIN) Iconos SVG ---

// --- (INICIO) Datos Simulados ---

// Datos de las Fincas (Proveedores)
const fincasDataInitial = [
  { id: 'F001', nombre: 'Finca La Esperanza', productor: 'Carlos Mendoza', productorId: 'P001', zona: 'Norte', hectareas: 50, lotes: ['Lote 1', 'Lote 2', 'Lote 3', 'Lote 4', 'Lote 5'], coords: { lat: -2.14, lon: -79.88 } },
  { id: 'F002', nombre: 'Finca San Carlos', productor: 'Maria Robles', productorId: 'P002', zona: 'Norte', hectareas: 75, lotes: ['A-1', 'A-2', 'B-1'], coords: { lat: -2.10, lon: -79.90 } },
  { id: 'F003', nombre: 'Finca El Rocío', productor: 'Pedro Zambrano', productorId: 'P003', zona: 'Sur', hectareas: 40, lotes: ['Principal', 'Secundario'], coords: { lat: -2.20, lon: -79.85 } },
  { id: 'F004', nombre: 'Hacienda Miravalle', productor: 'Ana de Franco', productorId: 'P004', zona: 'Central', hectareas: 120, lotes: ['Lote Central', 'Lote Este', 'Lote Oeste'], coords: { lat: -2.15, lon: -79.92 } }
];

// Datos de Visitantes
const visitantesData = [
  { id: 'V001', fincaId: 'F001', nombre: 'Juan Pérez', motivo: 'Inspección Técnica', riesgo: 'Medio', fecha: '2025-10-31' },
  { id: 'V002', fincaId: 'F001', nombre: 'Lucia Gómez', motivo: 'Proveedor Insumos', riesgo: 'Bajo', fecha: '2025-10-31' },
  { id: 'V003', fincaId: 'F002', nombre: 'Equipo AgroPalmar', motivo: 'Capacitación', riesgo: 'Bajo', fecha: '2025-10-30' },
  { id: 'V004', fincaId: 'F003', nombre: 'Marta Solis', motivo: 'Inspección Técnica', riesgo: 'Medio', fecha: '2025-10-30' },
  { id: 'V005', fincaId: 'F001', nombre: 'Roberto J.', motivo: 'Proveedor Insumos', riesgo: 'Bajo', fecha: '2025-10-29' },
  { id: 'V006', fincaId: 'F004', nombre: 'Visita Gerencia', motivo: 'Auditoría', riesgo: 'Alto', fecha: '2025-10-29' },
  { id: 'V007', fincaId: 'F002', nombre: 'Luis Fonsi', motivo: 'Proveedor Insumos', riesgo: 'Bajo', fecha: '2025-10-28' },
];

// Datos de Síntomas (basado en la imagen)
const sintomasData = [
  // Externo
  { id: 'S001', sintoma: 'Amarillamiento de hojas bajas', desc: 'Primeras hojas muestran amarillamiento desde el borde hacia el centro.', severidad: 'Bajo', categoria: 'Externo' },
  { id: 'S002', sintoma: 'Marchitez o colapso de hojas', desc: 'Las hojas se doblan en forma de "paraguas"; planta pierde turgencia rápidamente.', severidad: 'Medio', categoria: 'Externo' },
  { id: 'S003', sintoma: 'Muerte apical / pseudotallo blando', desc: 'La parte superior del pseudotallo se ablanda, colapsa o presenta exudado.', severidad: 'Alto', categoria: 'Externo' },
  { id: 'S004', sintoma: 'Hojas jóvenes torcidas o con bordes secos', desc: 'Indica bloqueo vascular incipiente; hojas no se abren completamente.', severidad: 'Medio', categoria: 'Externo' },
  // Fruto
  { id: 'S005', sintoma: 'Frutos pequeños o deformados', desc: 'Racimos con dedos torcidos, desarrollo irregular o abortados.', severidad: 'Medio', categoria: 'Fruto' },
  { id: 'S006', sintoma: 'Pulpa con manchas marrón-rojizas', desc: 'Al cortar el fruto se observan vetas o anillos marrones, típicos del Moko.', severidad: 'Alto', categoria: 'Fruto' },
  { id: 'S007', sintoma: 'Exudado bacteriano ("ooze") en pedúnculo', desc: 'Gotas blancas o amarillentas viscosas en el corte del racimo.', severidad: 'Alto', categoria: 'Fruto' },
  // Flor Masculina
  { id: 'S008', sintoma: 'Necrosis o ennegrecimiento en el nudo floral', desc: 'Zona de flor masculina muerta o seca, punto frecuente de infección.', severidad: 'Medio', categoria: 'Flor Masculina' },
  // Pseudotallo
  { id: 'S009', sintoma: 'Amarillamiento de hojas bajas (Pseudotallo)', desc: 'Al cortar el pseudotallo transversalmente se ven anillos concéntricos cafés oscuros.', severidad: 'Alto', categoria: 'Pseudotallo' },
  { id: 'S010', sintoma: 'Puntos café en haces vasculares longitudinales', desc: 'Al cortar verticalmente el pseudotallo se aprecian líneas o puntos oscuros en los haces.', severidad: 'Alto', categoria: 'Pseudotallo' },
  { id: 'S011', sintoma: 'Exudado viscoso al presionar corte', desc: 'Sale líquido blanquecino-amarillo de textura mucilaginosa.', severidad: 'Alto', categoria: 'Pseudotallo' },
  // Hoja
  { id: 'S012', sintoma: 'Decoloración en pecíolos o base de hojas', desc: 'Cuando se corta la base del pecíolo se observan líneas marrones.', severidad: 'Medio', categoria: 'Hoja' },
  // Rizoma
  { id: 'S013', sintoma: 'Oscurecimiento en el corazón del rizoma', desc: 'Corte del cormo muestra anillos o puntos marrones, a veces con olor agrio.', severidad: 'Alto', categoria: 'Rizoma' }
];

// Datos iniciales de Alertas
const alertasDataInitial = [
  {
    id: 'A001',
    fincaId: 'F001',
    productorId: 'P001',
    productorNombre: 'Carlos Mendoza',
    lote: 'Lote 2',
    plantaId: 'P-105',
    fechaReporte: '2025-10-30',
    sintomasIds: ['S001', 'S002'],
    fotos: ['foto1.jpg', 'foto2.jpg'],
    coords: { lat: -2.141, lon: -79.882 },
    estado: 'Pendiente', // Pendiente, En Revisión, Resuelta
    gestion: {
      fechaVisita: null,
      inspector: null,
      notas: '',
      prob_moko: 0,
      prob_erwinia: 0,
      prob_foc_r4t: 0,
      prob_otra: 0,
    }
  },
  {
    id: 'A002',
    fincaId: 'F003',
    productorId: 'P003',
    productorNombre: 'Pedro Zambrano',
    lote: 'Principal',
    plantaId: 'P-A',
    fechaReporte: '2025-10-29',
    sintomasIds: ['S003', 'S010', 'S011'],
    fotos: ['foto3.jpg'],
    coords: { lat: -2.205, lon: -79.851 },
    estado: 'En Revisión',
    gestion: {
      fechaVisita: '2025-11-02',
      inspector: 'Ana Torres (Técnico)',
      notas: 'Visita programada. Alta probabilidad de Foc R4T. Aislar área inmediatamente.',
      prob_moko: 10,
      prob_erwinia: 0,
      prob_foc_r4t: 80,
      prob_otra: 0,
    }
  },
];

// Datos de Bioseguridad (Checklist)
const bioseguridadDataInitial = [
  {
    fincaId: 'F001',
    icb: 88, // Índice de Cumplimiento de Bioseguridad
    estrellas: {
      etapa1: [5, 4, 4], // 13
      etapa2: [5, 5, 3], // 13
      etapa3: [5, 4, 4], // 13
      etapa4: [5, 5, 5], // 15
      etapa5: [4, 4, 4]  // 12
    } // Total: 66 / 75 = 88%
  },
  { fincaId: 'F002', icb: 95, estrellas: { etapa1: [5, 5, 5], etapa2: [5, 5, 4], etapa3: [5, 5, 5], etapa4: [5, 5, 4], etapa5: [5, 4, 4] } },
  { fincaId: 'F003', icb: 75, estrellas: { etapa1: [4, 3, 3], etapa2: [4, 4, 3], etapa3: [4, 3, 3], etapa4: [5, 4, 4], etapa5: [4, 3, 3] } },
  { fincaId: 'F004', icb: 82, estrellas: { etapa1: [4, 4, 4], etapa2: [4, 3, 4], etapa3: [5, 4, 4], etapa4: [5, 5, 3], etapa5: [4, 4, 4] } }
];

// --- NUEVO v5.1: Datos de Biblioteca de Capacitación ---
const bibliotecaCapacitacion = [
  { id: 'C001', titulo: 'Control de Ingreso y Desinfección', categoria: 'Ingreso', duracion: 15, resumen: 'Protocolos para registrar y desinfectar personal, vehículos y herramientas al entrar a la finca.' },
  { id: 'C002', titulo: 'Uso de Ropa y Equipo de Protección', categoria: 'Ingreso', duracion: 10, resumen: 'Importancia de la ropa exclusiva y el EPP para evitar contaminación cruzada.' },
  { id: 'C003', titulo: 'Manejo y Desinfección de Herramientas', categoria: 'Producción', duracion: 20, resumen: 'Procedimientos de limpieza y desinfección de herramientas de trabajo entre lotes y plantas.' },
  { id: 'C004', titulo: 'Guía de Aislamiento de Plantas Sospechosas', categoria: 'Producción', duracion: 25, resumen: 'Pasos para identificar, marcar y aislar plantas con síntomas de Foc R4T, Moko u otras.' },
  { id: 'C005', titulo: 'Protocolo de Puntos de Lavado', categoria: 'Infraestructura', duracion: 15, resumen: 'Mantenimiento y uso correcto de pediluvios y estaciones de lavado de manos.' },
  { id: 'C006', titulo: 'Bioseguridad en Áreas de Empaque', categoria: 'Empaque', duracion: 20, resumen: 'Limpieza, desinfección y control de acceso en la zona de empaque para proteger la fruta.' },
  { id: 'C007', titulo: 'Gestión de Registros y Documentación', categoria: 'Gestión', duracion: 30, resumen: 'Cómo llevar una bitácora de ingresos, limpieza y monitoreo de plagas y enfermedades.' },
];

// --- NUEVO v5.1: Vinculación Pregunta -> Capacitación ---
const bioseguridadPreguntas = {
  etapa1: [
    { id: 'B01', preg: '¿Existe control y registro de ingreso de personas y vehículos?', capId: 'C001' },
    { id: 'B02', preg: '¿Se realiza desinfección de calzado, llantas y herramientas?', capId: 'C001' },
    { id: 'B03', preg: '¿El personal usa ropa exclusiva para la finca o equipo limpio?', capId: 'C002' },
  ],
  etapa2: [
    { id: 'B04', preg: '¿Se limpian y desinfectan las herramientas después del uso?', capId: 'C003' },
    { id: 'B05', preg: '¿Se controla el ingreso de personas ajenas a las áreas de cultivo?', capId: 'C004' },
    { id: 'B06', preg: '¿Se identifican y aíslan plantas sospechosas o enfermas?', capId: 'C004' },
  ],
  etapa3: [
    { id: 'B07', preg: '¿Los puntos de lavado y desinfección están operativos?', capId: 'C005' },
    { id: 'B08', preg: '¿Se realiza limpieza frecuente en zonas comunes (bodegas, baños, comedores)?', capId: 'C005' },
    { id: 'B09', preg: '¿El agua utilizada proviene de una fuente segura y tratada?', capId: 'C005' },
  ],
  etapa4: [
    { id: 'B10', preg: '¿Se limpia y desinfecta el área de empaque antes de cada jornada?', capId: 'C006' },
    { id: 'B11', preg: '¿Los materiales de empaque se almacenan en lugar limpio y cerrado?', capId: 'C006' },
    { id: 'B12', preg: '¿Los vehículos que transportan fruta son inspeccionados y desinfectados antes del ingreso?', capId: 'C006' },
  ],
  etapa5: [
    { id: 'B13', preg: '¿El personal ha recibido capacitación reciente en bioseguridad?', capId: 'C007' },
    { id: 'B14', preg: '¿Se mantiene registro de limpieza, ingreso y monitoreo de enfermedades?', capId: 'C007' },
    { id: 'B15', preg: '¿Se dispone de productos de limpieza y desinfección aprobados?', capId: 'C007' },
  ]
};

// --- NUEVO v5.1: Datos iniciales de Planes de Acción (Tareas) ---
const planesAccionInitial = [
  { 
    id: 'PA001', 
    fincaId: 'F003', 
    productorId: 'P003',
    titulo: 'Revisar desinfección de ingreso', 
    origen: 'Bioseguridad (B02)',
    capacitacionId: 'C001', // --- NUEVO v5.2: Vínculo con capacitación
    estado: 'Pendiente' // Pendiente, Resuelto
  },
  { 
    id: 'PA002', 
    fincaId: 'F003', 
    productorId: 'P003',
    titulo: 'Mejorar aislamiento de plantas', 
    origen: 'Bioseguridad (B06)',
    capacitacionId: 'C004', // --- NUEVO v5.2: Vínculo con capacitación
    estado: 'Pendiente'
  },
  { 
    id: 'PA003', 
    fincaId: 'F001', 
    productorId: 'P001',
    titulo: 'Mejorar desinfección de herramientas', 
    origen: 'Bioseguridad (B04)',
    capacitacionId: 'C003', // --- NUEVO v5.2: Vínculo con capacitación
    estado: 'Pendiente'
  },
];

// --- NUEVO v5.2: Datos de Capacitaciones Completadas por Finca ---
const capacitacionCompletadaInitial = {
  'F001': new Set(['C001']), // Finca 1 ha completado C001
  'F002': new Set(['C001', 'C002', 'C003', 'C004', 'C005', 'C006', 'C007']), // Finca 2 ha completado todo
  'F003': new Set(),
  'F004': new Set(['C001', 'C003']),
};

// --- (FIN) Datos Simulados ---

// --- (INICIO) Componentes de UI ---

// Componente Tarjeta KPI (Indicador Clave de Desempeño)
const KpiCard = ({ title, value, unit = '', children }) => (
  <div className="kpi-card">
    <span className="kpi-title">{title}</span>
    <span className="kpi-value">{value}{unit && <span className="kpi-unit"> {unit}</span>}</span>
    {children}
  </div>
);

// Componente para una Fila en la Tabla de Proveedores
const ProviderRow = ({ finca, icb, alertas, tareas }) => (
  <div className="provider-row">
    <div className="provider-cell provider-name">
      <strong>{finca.nombre}</strong>
      <span className="provider-sub">{finca.productor}</span>
    </div>
    <div className="provider-cell">{finca.zona}</div>
    <div className="provider-cell text-center">{icb ? `${icb}%` : 'N/A'}</div>
    <div className="provider-cell text-center">{alertas}</div>
    <div className="provider-cell text-center">{tareas}</div>
  </div>
);

// Componente Modal (Pop-up)
const Modal = ({ children, onClose }) => (
  <div className="modal-overlay" onClick={onClose}>
    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
      <button className="modal-close-btn" onClick={onClose}>
        <IconX />
      </button>
      {children}
    </div>
  </div>
);

// Componente Notificación "Toast"
const Toast = ({ message, onDismiss }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onDismiss();
    }, 3000); // Se oculta después de 3 segundos
    return () => clearTimeout(timer);
  }, [onDismiss]);

  return (
    <div className="toast-notification">
      <IconCheck /> {message}
    </div>
  );
};

// Componente Calificación por Estrellas (¡Nuevo con SVG!)
const StarRating = ({ totalStars = 5, rating, onRate }) => {
  return (
    <div className="star-rating">
      {[...Array(totalStars)].map((_, index) => {
        const starValue = index + 1;
        return (
          <span
            key={starValue}
            className={starValue <= rating ? 'star-filled' : 'star-empty'}
            onClick={() => onRate(starValue)}
          >
            <IconStar />
          </span>
        );
      })}
    </div>
  );
};

// --- NUEVO v5.1: Componente de Gráfico de Barras Simple ---
const ReportChart = ({ data, title }) => {
  const maxValue = useMemo(() => Math.max(...data.map(d => d.value)), [data]);
  
  return (
    <div className="card">
      <h3>{title}</h3>
      <div className="chart-container">
        {data.length === 0 ? <p>No hay datos.</p> :
          data.map(item => (
            <div key={item.label} className="chart-bar-item">
              <span className="chart-label">{item.label}</span>
              <div className="chart-bar-wrapper">
                <div 
                  className="chart-bar" 
                  style={{ width: `${(item.value / maxValue) * 100}%` }}
                >
                  <span className="chart-bar-value">{item.value}</span>
                </div>
              </div>
            </div>
          ))
        }
      </div>
    </div>
  );
};
// --- (FIN) Componentes de UI ---

// --- (INICIO) Módulos de la Aplicación ---

// --- MÓDULO 0: RESUMEN GLOBAL (DASHBOARD) ---
const Dashboard = ({ 
  filteredFincas, 
  filteredVisitantes, 
  filteredAlertas, 
  filteredBioseguridad, 
  filteredTareas,
  allSintomas, 
  fincas,
  filterTitle
}) => {
  
  // KPIs del Dashboard (calculados)
  const kpis = useMemo(() => {
    const totalFincas = filteredFincas.length;
    const totalVisitantes = filteredVisitantes.length;
    const totalAlertas = filteredAlertas.filter(a => a.estado !== 'Resuelta').length;
    const totalTareas = filteredTareas.filter(t => t.estado === 'Pendiente').length;
    
    let icbPromedio = 0;
    if (filteredBioseguridad.length > 0) {
      const sumIcb = filteredBioseguridad.reduce((acc, curr) => acc + curr.icb, 0);
      icbPromedio = Math.round(sumIcb / filteredBioseguridad.length);
    }
    
    return { totalFincas, totalVisitantes, totalAlertas, icbPromedio, totalTareas };
  }, [filteredFincas, filteredVisitantes, filteredAlertas, filteredBioseguridad, filteredTareas]);
  
  // Análisis de Visitantes por Finca
  const visitantesPorFinca = useMemo(() => {
    return filteredFincas.map(finca => {
      const count = filteredVisitantes.filter(v => v.fincaId === finca.id).length;
      return { label: finca.nombre, value: count };
    }).sort((a, b) => b.value - a.value);
  }, [filteredFincas, filteredVisitantes]);

  // Análisis de Síntomas
  const sintomasComunes = useMemo(() => {
    const sintomasCount = {};
    filteredAlertas.forEach(alerta => {
      alerta.sintomasIds.forEach(id => {
        sintomasCount[id] = (sintomasCount[id] || 0) + 1;
      });
    });
    
    return Object.entries(sintomasCount)
      .map(([id, count]) => {
        const sintoma = allSintomas.find(s => s.id === id);
        return {
          label: sintoma ? sintoma.sintoma : 'Desconocido',
          value: count,
          severidad: sintoma ? sintoma.severidad : 'Bajo'
        };
      })
      .sort((a, b) => b.value - a.value)
      .slice(0, 5); // Top 5
      
  }, [filteredAlertas, allSintomas]);

  // Componente del Clima (Simulado)
  const ClimaWidget = () => {
    const [clima, setClima] = useState(null);
    const [fincaClima, setFincaClima] = useState(null);
    const [isLoading, setIsLoading] = useState(false);

    const getClima = useCallback((finca) => {
      setIsLoading(true);
      
      if (!finca) {
        setClima(null);
        setFincaClima(null);
        setIsLoading(false);
        return;
      }
      
      setFincaClima(finca.nombre);
      
      // Simulación de API
      setTimeout(() => {
        const simulatedData = {
          current: {
            temperature_2m: (Math.random() * 10 + 22).toFixed(1), // Temp entre 22 y 32
            precipitation: (Math.random() * 5).toFixed(1),   // Precipitación baja
            direct_radiation: (Math.random() * 300 + 500).toFixed(0) // Radiación alta
          }
        };
        setClima(simulatedData);
        setIsLoading(false);
      }, 500);
    }, []); // No hay dependencias, la función es estable

    useEffect(() => {
      if (filteredFincas.length > 0) {
        // Cargar clima de la primera finca en la lista filtrada
        getClima(filteredFincas[0]);
      } else {
        // Si no hay fincas (ej. filtro sin resultados), limpiar
        getClima(null);
      }
    }, [filteredFincas, getClima]); // Depende de las fincas filtradas

    return (
      <div className="card">
        <h3>Clima en Fincas</h3>
        {isLoading && <p>Cargando clima...</p>}
        
        {clima && fincaClima && (
          <div>
            <p className="kpi-title">Datos climáticos (simulados) para: <strong>{fincaClima}</strong></p>
            <div className="clima-grid">
              <div className="clima-item">
                <IconTemp />
                <span>{clima.current.temperature_2m}°C</span>
                <small>Temperatura</small>
              </div>
              <div className="clima-item">
                <IconRain />
                <span>{clima.current.precipitation} mm</span>
                <small>Precipitación</small>
              </div>
              <div className="clima-item">
                <IconSun />
                <span>{clima.current.direct_radiation} W/m²</span>
                <small>Radiación</small>
              </div>
            </div>
          </div>
        )}
        
        {!clima && !isLoading && <p>No hay fincas seleccionadas para mostrar el clima.</p>}
      </div>
    );
  };
  
  return (
    <div className="page-content fade-in">
      <h2>Resumen Global: {filterTitle}</h2>
      
      {/* KPIs Principales */}
      <div className="kpi-grid-5"> {/* 5 columnas */}
        <KpiCard title="Fincas" value={kpis.totalFincas} />
        <KpiCard title="Visitantes Hoy" value={kpis.totalVisitantes} />
        <KpiCard title="Alertas Activas" value={kpis.totalAlertas} />
        <KpiCard title="Tareas Pendientes" value={kpis.totalTareas} />
        <KpiCard title="ICB Promedio" value={kpis.icbPromedio} unit="%" />
      </div>
      
      {/* Grid del Dashboard (Columnas) */}
      <div className="dashboard-grid">
        <ClimaWidget />
        
        <ReportChart 
          title="Visitantes por Finca"
          data={visitantesPorFinca}
        />
        
        <div className="card">
          <h3>Top 5 Síntomas Reportados</h3>
          <div className="list-widget">
            {sintomasComunes.length === 0 && <p>No hay síntomas reportados.</p>}
            {sintomasComunes.map(item => (
              <div key={item.label} className="list-item">
                <span>
                  <span className={`severidad-dot severidad-${item.severidad.toLowerCase()}`}>●</span>
                  {item.label}
                </span>
                <strong>{item.value}</strong>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// --- MÓDULO 1: CONTROL DE VISITANTES ---
const ModuloVisitantes = ({ filteredData, filterTitle }) => {
  return (
    <div className="page-content fade-in">
      <h2>Módulo 1: Registro y Control de Visitantes</h2>
      <p className="page-subtitle">{filterTitle}</p>
      
      <div className="card">
        <div className="provider-table">
          <div className="provider-header">
            <div className="provider-cell">Nombre</div>
            <div className="provider-cell">Motivo</div>
            <div className="provider-cell">Fecha</div>
            <div className="provider-cell text-center">Nivel de Riesgo</div>
          </div>
          {filteredData.map(visita => (
            <div key={visita.id} className="provider-row">
              <div className="provider-cell">{visita.nombre}</div>
              <div className="provider-cell">{visita.motivo}</div>
              <div className="provider-cell">{visita.fecha}</div>
              <div className="provider-cell text-center">
                <span className={`status-badge status-riesgo-${visita.riesgo.toLowerCase()}`}>
                  {visita.riesgo}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// --- MÓDULO 2: BIOSEGURIDAD (PRODUCTOR) ---
const ModuloBioseguridadProductor = ({ fincaId, fincaNombre, data, onSave }) => {
  const [etapaActual, setEtapaActual] = useState(1);
  const [calificaciones, setCalificaciones] = useState(
    data ? data.estrellas : { etapa1: [0,0,0], etapa2: [0,0,0], etapa3: [0,0,0], etapa4: [0,0,0], etapa5: [0,0,0] }
  );
  const [completado, setCompletado] = useState(false);
  
  const allPreguntas = useMemo(() => Object.values(bioseguridadPreguntas).flat(), []);

  const etapasInfo = [
    { id: 1, nombre: 'Ingreso', key: 'etapa1' },
    { id: 2, nombre: 'Zonas', key: 'etapa2' },
    { id: 3, nombre: 'Infraestructura', key: 'etapa3' },
    { id: 4, nombre: 'Empaque', key: 'etapa4' },
    { id: 5, nombre: 'Gestión', key: 'etapa5' },
  ];

  const handleRate = (etapaKey, preguntaIndex, rating) => {
    const nuevasCalificaciones = { ...calificaciones };
    nuevasCalificaciones[etapaKey][preguntaIndex] = rating;
    setCalificaciones(nuevasCalificaciones);
  };

  const etapaEstaCompleta = (etapaKey) => {
    return calificaciones[etapaKey].every(r => r > 0);
  };

  const handleNext = () => {
    if (etapaActual < 5) {
      setEtapaActual(etapaActual + 1);
    } else {
      setCompletado(true);
      // Guardar datos
      const totalEstrellas = Object.values(calificaciones).flat().reduce((a, b) => a + b, 0);
      const icb = Math.round((totalEstrellas / 75) * 100);
      
      // --- NUEVO v5.1: Detectar incumplimientos y generar tareas ---
      const planesAccionGenerados = [];
      Object.entries(calificaciones).forEach(([etapaKey, ratings]) => {
        const preguntas = bioseguridadPreguntas[etapaKey];
        ratings.forEach((rating, index) => {
          if (rating <= 3) { // Umbral de incumplimiento
            const pregunta = preguntas[index];
            const capModulo = bibliotecaCapacitacion.find(c => c.id === pregunta.capId);
            
            planesAccionGenerados.push({
              id: `PA${Date.now()}-${pregunta.id}`,
              fincaId: fincaId,
              titulo: `Acción Requerida: ${capModulo ? capModulo.titulo : pregunta.preg}`,
              origen: `Bioseguridad (${pregunta.id})`,
              capacitacionId: pregunta.capId, // v5.2: Vincular capacitación
              estado: 'Pendiente'
            });
          }
        });
      });
      
      onSave(fincaId, { icb, estrellas: calificaciones }, planesAccionGenerados);
    }
  };

  const handlePrev = () => {
    if (etapaActual > 1) {
      setEtapaActual(etapaActual - 1);
      setCompletado(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };
  
  const calcularResultado = () => {
    const totalEstrellas = Object.values(calificaciones).flat().reduce((a, b) => a + b, 0);
    const icb = Math.round((totalEstrellas / 75) * 100);
    return { total: totalEstrellas, icb };
  };

  const { total, icb } = calcularResultado();

  // --- Renderizado ---
  if (completado) {
    return (
      <div className="card reporte-bioseguridad">
        <h2>Reporte de Bioseguridad - {fincaNombre}</h2>
        <div className="reporte-bioseguridad-total">
          <div className="reporte-total-score">
            <span>ICB Total</span>
            <strong>{icb}%</strong>
            <small>({total} de 75 estrellas)</small>
          </div>
          <button className="button-primary" onClick={handlePrint}><IconFile /> Generar PDF</button>
        </div>
        
        {/* Desglose para el PDF */}
        <div className="list-widget print-only">
          <h3>Desglose por Pilar</h3>
          {etapasInfo.map(etapa => {
            const puntaje = calificaciones[etapa.key].reduce((a,b) => a+b, 0);
            return (
              <div key={etapa.id} className="list-item-progress">
                <div className="progress-label">
                  <span>{etapa.id}. {etapa.nombre}</span>
                  <strong>{puntaje} / 15</strong>
                </div>
                <div className="progress-bar-container">
                  <div 
                    className="progress-bar" 
                    style={{ width: `${(puntaje / 15) * 100}%` }} 
                  />
                </div>
              </div>
            );
          })}
        </div>
        
        <button className="button-secondary no-print" onClick={handlePrev} style={{marginTop: '20px'}}>Volver a Editar</button>
      </div>
    );
  }

  const etapaKeyActual = etapasInfo.find(e => e.id === etapaActual).key;
  const preguntasActuales = bioseguridadPreguntas[etapaKeyActual];
  const calificacionesActuales = calificaciones[etapaKeyActual];
  
  return (
    <div className="card">
      {/* Ruta de Progreso */}
      <div className="ruta-progreso">
        {etapasInfo.map(etapa => (
          <div key={etapa.id} className="ruta-etapa">
            <div 
              className={`ruta-nodo ${etapa.id === etapaActual ? 'active' : ''} ${etapa.id < etapaActual ? 'completed' : ''}`}
            >
              {etapa.id < etapaActual ? <IconCheck /> : etapa.id}
            </div>
            <span className="ruta-label">{etapa.nombre}</span>
          </div>
        ))}
        <div className="ruta-linea"></div>
      </div>
      
      {/* Preguntas de la Etapa */}
      <div className="ruta-preguntas">
        <h3>Etapa {etapaActual}: {etapasInfo.find(e => e.id === etapaActual).nombre}</h3>
        {preguntasActuales.map((pregunta, index) => (
          <div key={pregunta.id} className="ruta-pregunta-item">
            <p>{pregunta.preg}</p>
            <StarRating 
              rating={calificacionesActuales[index]}
              onRate={(rating) => handleRate(etapaKeyActual, index, rating)}
            />
          </div>
        ))}
      </div>
      
      {/* Navegación */}
      <div className="ruta-navegacion">
        <button 
          className="button-secondary" 
          onClick={handlePrev} 
          disabled={etapaActual === 1}
        >
          Anterior
        </button>
        <button 
          className="button-primary" 
          onClick={handleNext}
          disabled={!etapaEstaCompleta(etapaKeyActual)}
        >
          {etapaActual === 5 ? 'Finalizar y Guardar' : 'Siguiente'}
        </button>
      </div>
    </div>
  );
};

// --- MÓDULO 2: BIOSEGURIDAD (MANAGER) ---
const ModuloBioseguridadManager = ({ filteredData, allFincas, filterTitle, isSingleFinca }) => {
  
  const dataConNombres = useMemo(() => {
    return filteredData
      .map(b => {
        const finca = allFincas.find(f => f.id === b.fincaId);
        return { ...b, nombre: finca ? finca.nombre : 'N/A' };
      })
      .sort((a, b) => b.icb - a.icb); // Ordenar por ranking
  }, [filteredData, allFincas]);

  // Vista de Reporte (si es 1 finca)
  if (isSingleFinca && dataConNombres.length === 1) {
    const fincaData = dataConNombres[0];
    const { icb, estrellas, nombre } = fincaData;
    
    const pilares = [
      { nombre: '1. Ingreso', puntaje: estrellas.etapa1.reduce((a,b) => a+b, 0) },
      { nombre: '2. Zonas', puntaje: estrellas.etapa2.reduce((a,b) => a+b, 0) },
      { nombre: '3. Infraestructura', puntaje: estrellas.etapa3.reduce((a,b) => a+b, 0) },
      { nombre: '4. Empaque', puntaje: estrellas.etapa4.reduce((a,b) => a+b, 0) },
      { nombre: '5. Gestión', puntaje: estrellas.etapa5.reduce((a,b) => a+b, 0) },
    ];
    
    return (
      <div className="card reporte-bioseguridad">
        <h2>Reporte de Bioseguridad - {nombre}</h2>
        <div className="reporte-bioseguridad-total">
          <div className="reporte-total-score">
            <span>ICB Total</span>
            <strong>{icb}%</strong>
            <small>({pilares.reduce((a,b) => a + b.puntaje, 0)} de 75 estrellas)</small>
          </div>
        </div>
        
        <h3>Desglose por Pilar</h3>
        <div className="list-widget">
          {pilares.map(pilar => (
            <div key={pilar.nombre} className="list-item-progress">
              <div className="progress-label">
                <span>{pilar.nombre}</span>
                <strong>{pilar.puntaje} / 15</strong>
              </div>
              <div className="progress-bar-container">
                <div 
                  className="progress-bar" 
                  style={{ width: `${(pilar.puntaje / 15) * 100}%` }} 
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Vista de Ranking (si son varias fincas)
  return (
    <div className="card">
      <h3>Ranking de Bioseguridad</h3>
      <div className="provider-table">
        <div className="provider-header">
          <div className="provider-cell">Posición</div>
          <div className="provider-cell">Finca</div>
          <div className="provider-cell text-center">ICB (Índice)</div>
        </div>
        {dataConNombres.map((item, index) => (
          <div key={item.fincaId} className="provider-row">
            <div className="provider-cell text-center"><strong>{index + 1}</strong></div>
            <div className="provider-cell">{item.nombre}</div>
            <div className="provider-cell text-center">{item.icb}%</div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Componente Wrapper Módulo 2
const ModuloBioseguridad = ({ 
  filteredData, 
  allFincas, 
  currentUserRole, 
  currentUserFincaId,
  filterTitle,
  isSingleFinca,
  onSave
}) => {
  const isManager = currentUserRole === 'CEO' || currentUserRole === 'Técnico';
  
  if (!isManager) {
    // Vista Productor
    const dataProductor = filteredData.find(f => f.fincaId === currentUserFincaId);
    const fincaProductor = allFincas.find(f => f.id === currentUserFincaId);
    
    return (
      <div className="page-content fade-in">
        <h2>Módulo 2: Ruta de Bioseguridad</h2>
        <ModuloBioseguridadProductor 
          fincaId={currentUserFincaId}
          fincaNombre={fincaProductor ? fincaProductor.nombre : 'Mi Finca'}
          data={dataProductor} 
          onSave={onSave}
        />
      </div>
    );
  }
  
  // Vista Manager
  return (
    <div className="page-content fade-in">
      <h2>Módulo 2: Cumplimiento de Bioseguridad</h2>
      <p className="page-subtitle">{filterTitle}</p>
      <ModuloBioseguridadManager 
        filteredData={filteredData}
        allFincas={allFincas}
        filterTitle={filterTitle}
        isSingleFinca={isSingleFinca}
      />
    </div>
  );
};


// --- MÓDULO 3: ALERTAS (VISTA MANAGER) ---
const ModuloAlertasManager = ({ filteredData, allFincas, allSintomas, currentUserRole, onUpdateAlerta, alertaToOpenId, setAlertaToOpenId, filterTitle }) => {
  const [selectedAlerta, setSelectedAlerta] = useState(null);
  
  useEffect(() => {
    // Abrir alerta si viene de una notificación
    if (alertaToOpenId) {
      const alerta = filteredData.find(a => a.id === alertaToOpenId);
      if (alerta) setSelectedAlerta(alerta);
      setAlertaToOpenId(null); // Limpiar
    }
  }, [alertaToOpenId, filteredData, setAlertaToOpenId]);

  const kpis = useMemo(() => {
    const activas = filteredData.filter(a => a.estado !== 'Resuelta').length;
    const plantasUnicas = [...new Set(filteredData.map(a => `${a.fincaId}-${a.lote}-${a.plantaId}`))].length;
    
    const severidadAlta = filteredData.filter(alerta => {
      return alerta.sintomasIds.some(id => {
        const sintoma = allSintomas.find(s => s.id === id);
        return sintoma && sintoma.severidad === 'Alto';
      });
    }).length;
    
    return { activas, plantasUnicas, severidadAlta };
  }, [filteredData, allSintomas]);
  
  const handleOpenModal = (alerta) => {
    setSelectedAlerta(alerta);
  };

  const handleCloseModal = () => {
    setSelectedAlerta(null);
  };
  
  const handleSaveAlerta = (alertaId, gestionData) => {
    onUpdateAlerta(alertaId, gestionData);
    handleCloseModal();
  };

  return (
    <div className="page-content fade-in">
      <h2>Módulo 3: Reporte de Alertas Fitosanitarias</h2>
      <p className="page-subtitle">{filterTitle}</p>
      
      <div className="alertas-kpi-grid">
        <KpiCard title="Alertas Activas" value={kpis.activas} />
        <KpiCard title="Plantas Reportadas" value={kpis.plantasUnicas} />
        <KpiCard title="Alertas de Severidad Alta" value={kpis.severidadAlta} />
      </div>

      <div className="alertas-layout">
        {/* Columna Izquierda: Mapa de Calor (Placeholder) */}
        <div className="alertas-mapa-container">
          <div className="card">
            <h3>Mapa de Calor de Alertas</h3>
            <div className="mapa-placeholder">
              <p>Vista de mapa simulada</p>
              {filteredData.map((alerta, index) => (
                <div 
                  key={alerta.id} 
                  className={`mapa-dot severidad-${alerta.estado === 'Resuelta' ? 'bajo' : 'alto'}`}
                  style={{ 
                    top: `${(alerta.coords.lat - -2.22) * 2000}%`, 
                    left: `${(alerta.coords.lon - -79.92) * 2000}%` 
                  }}
                ></div>
              ))}
            </div>
          </div>
        </div>
        
        {/* Columna Derecha: Feed de Alertas */}
        <div className="alertas-feed-container">
          <h3>Feed de Alertas</h3>
          {filteredData.length === 0 && <p>No hay alertas para esta selección.</p>}
          
          {filteredData.sort((a, b) => new Date(b.fechaReporte) - new Date(a.fechaReporte)).map(alerta => (
            <div key={alerta.id} className="alerta-card">
              <div className="alerta-card-header">
                <strong>{alerta.productorNombre}</strong>
                <span className={`status-badge status-${alerta.estado.toLowerCase().replace(' ', '-')}`}>{alerta.estado}</span>
              </div>
              <div className="alerta-card-body">
                <p><strong>Finca:</strong> {allFincas.find(f => f.id === alerta.fincaId)?.nombre}</p>
                <p><strong>Planta:</strong> {alerta.lote} / {alerta.plantaId}</p>
                <p><strong>Fecha:</strong> {alerta.fechaReporte}</p>
              </div>
              <div className="alerta-card-footer">
                <button className="button-secondary" onClick={() => handleOpenModal(alerta)}>
                  Ver Detalles
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Modal de Detalles */}
      {selectedAlerta && (
        <AlertaModal
          alerta={selectedAlerta}
          allFincas={allFincas}
          allSintomas={allSintomas}
          currentUserRole={currentUserRole}
          onClose={handleCloseModal}
          onSave={handleSaveAlerta}
        />
      )}
    </div>
  );
};

// --- MÓDULO 3: ALERTAS (VISTA PRODUCTOR) ---
const ModuloAlertasProductor = ({ 
  fincaId, 
  productorId, 
  productorNombre, 
  allFincas, 
  allAlertas, 
  allSintomas, 
  currentUserRole, 
  onSaveAlerta,
  onUpdateAlerta,
  onShowToast,
  alertaToOpenId, 
  setAlertaToOpenId
}) => {
  const [showNuevaAlerta, setShowNuevaAlerta] = useState(false);
  const [selectedAlerta, setSelectedAlerta] = useState(null);
  
  const misAlertas = useMemo(() => {
    return allAlertas
      .filter(a => a.fincaId === fincaId)
      .sort((a, b) => new Date(b.fechaReporte) - new Date(a.fechaReporte));
  }, [allAlertas, fincaId]);
  
  const miFinca = allFincas.find(f => f.id === fincaId);
  const misLotes = miFinca ? miFinca.lotes : [];
  
  useEffect(() => {
    // Abrir alerta si viene de una notificación
    if (alertaToOpenId) {
      const alerta = misAlertas.find(a => a.id === alertaToOpenId);
      if (alerta) setSelectedAlerta(alerta);
      setAlertaToOpenId(null); // Limpiar
    }
  }, [alertaToOpenId, misAlertas, setAlertaToOpenId]);
  
  const handleOpenModal = (alerta) => {
    setSelectedAlerta(alerta);
  };
  
  const handleCloseModal = () => {
    setSelectedAlerta(null);
  };
  
  const handleSaveNuevaAlerta = (nuevaAlertaData) => {
    onSaveAlerta(nuevaAlertaData);
    setShowNuevaAlerta(false);
  };

  return (
    <div className="page-content fade-in">
      <div className="page-header">
        <h2>Módulo 3: Mis Alertas Reportadas</h2>
        <button className="button-primary" onClick={() => setShowNuevaAlerta(true)}>
          Reportar Nueva Alerta
        </button>
      </div>
      
      {misAlertas.length === 0 && (
        <div className="card">
          <p>Aún no has reportado ninguna alerta. ¡Gracias por mantener tu finca segura!</p>
        </div>
      )}
      
      <div className="alertas-feed-container" style={{width: '100%'}}>
        {misAlertas.map(alerta => (
          <div key={alerta.id} className="alerta-card">
            <div className="alerta-card-header">
              <strong>Planta: {alerta.lote} / {alerta.plantaId}</strong>
              <span className={`status-badge status-${alerta.estado.toLowerCase().replace(' ', '-')}`}>{alerta.estado}</span>
            </div>
            <div className="alerta-card-body">
              <p><strong>Fecha Reporte:</strong> {alerta.fechaReporte}</p>
              <p><strong>Síntomas:</strong> {alerta.sintomasIds.length}</p>
            </div>
            <div className="alerta-card-footer">
              <button className="button-secondary" onClick={() => handleOpenModal(alerta)}>
                Ver Detalles
              </button>
            </div>
          </div>
        ))}
      </div>
      
      {/* Modal para Nueva Alerta */}
      {showNuevaAlerta && (
        <NuevaAlertaModal
          fincaId={fincaId}
          fincaCoords={miFinca.coords}
          lotes={misLotes}
          productorId={productorId}
          productorNombre={productorNombre}
          allSintomas={allSintomas}
          onClose={() => setShowNuevaAlerta(false)}
          onSave={handleSaveNuevaAlerta}
          onShowToast={onShowToast}
        />
      )}
      
      {/* Modal de Detalles de Alerta */}
      {selectedAlerta && (
        <AlertaModal
          alerta={selectedAlerta}
          allFincas={allFincas}
          allSintomas={allSintomas}
          currentUserRole={currentUserRole}
          onClose={handleCloseModal}
          onSave={onUpdateAlerta} // Productores no guardan cambios de gestión
        />
      )}
    </div>
  );
};

// --- MÓDULO 3.1: MODAL NUEVA ALERTA (PRODUCTOR) ---
const NuevaAlertaModal = ({ fincaId, fincaCoords, lotes, productorId, productorNombre, allSintomas, onClose, onSave, onShowToast }) => {
  const [lote, setLote] = useState(lotes[0] || '');
  const [plantaId, setPlantaId] = useState('');
  const [selectedSintomas, setSelectedSintomas] = useState(new Set());
  const [fotos, setFotos] = useState([]);
  const [coords, setCoords] = useState(fincaCoords); // Coords de la finca por defecto
  const [isGettingLocation, setIsGettingLocation] = useState(false);

  const handleSintomaToggle = (id) => {
    const newSet = new Set(selectedSintomas);
    if (newSet.has(id)) {
      newSet.delete(id);
    } else {
      newSet.add(id);
    }
    setSelectedSintomas(newSet);
  };
  
  const handleFileChange = (e) => {
    setFotos(Array.from(e.target.files));
  };

  const handleGetLocation = () => {
    // SIMULACIÓN (como se solicitó en v3.1)
    setIsGettingLocation(true);
    setTimeout(() => {
      // Simular coordenadas ligeramente diferentes a las de la finca
      const simCoords = {
        lat: fincaCoords.lat + (Math.random() - 0.5) * 0.01,
        lon: fincaCoords.lon + (Math.random() - 0.5) * 0.01
      };
      setCoords(simCoords);
      setIsGettingLocation(false);
      onShowToast("Ubicación simulada capturada.");
    }, 800);
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!lote || !plantaId || selectedSintomas.size === 0) {
      alert('Por favor complete Lote, ID de Planta y seleccione al menos un síntoma.');
      return;
    }
    
    const nuevaAlerta = {
      id: `A${Date.now()}`, // ID temporal
      fincaId,
      productorId,
      productorNombre,
      lote,
      plantaId,
      fechaReporte: new Date().toISOString().split('T')[0],
      sintomasIds: Array.from(selectedSintomas),
      fotos: fotos.map(f => f.name), // Guardamos solo nombres por ahora
      coords,
      estado: 'Pendiente',
      gestion: {
        fechaVisita: null,
        inspector: null,
        notas: '',
        prob_moko: 0,
        prob_erwinia: 0,
        prob_foc_r4t: 0,
        prob_otra: 0,
      }
    };
    
    onSave(nuevaAlerta);
    onShowToast("¡Alerta reportada con éxito!");
  };
  
  const sintomasPorCategoria = useMemo(() => {
    return allSintomas.reduce((acc, sintoma) => {
      const cat = sintoma.categoria;
      if (!acc[cat]) acc[cat] = [];
      acc[cat].push(sintoma);
      return acc;
    }, {});
  }, [allSintomas]);

  return (
    <Modal onClose={onClose}>
      <form onSubmit={handleSubmit} className="alerta-modal-form">
        <h2>Reportar Nueva Alerta</h2>
        
        {/* --- Info Básica --- */}
        <div className="form-section">
          <h3>1. Identificación de la Planta</h3>
          <div className="form-grid-2">
            <div className="form-group">
              <label>Lote</label>
              <div className="custom-select-wrapper">
                <select value={lote} onChange={(e) => setLote(e.target.value)} required>
                  {lotes.map(l => <option key={l} value={l}>{l}</option>)}
                </select>
                <IconChevronDown />
              </div>
            </div>
            <div className="form-group">
              <label>ID de Planta (Ej: P-105)</label>
              <input 
                type="text" 
                value={plantaId} 
                onChange={(e) => setPlantaId(e.target.value)} 
                required 
              />
            </div>
          </div>
        </div>
        
        {/* --- Síntomas --- */}
        <div className="form-section">
          <h3>2. Síntomas Observados</h3>
          <div className="sintomas-categorias">
            {Object.entries(sintomasPorCategoria).map(([categoria, sintomas]) => (
              <div key={categoria}>
                <h4>{categoria}</h4>
                <div className="sintomas-checkbox-grid">
                  {sintomas.map(s => (
                    <label 
                      key={s.id} 
                      className={`sintoma-checkbox ${selectedSintomas.has(s.id) ? 'checked' : ''}`}
                    >
                      <input 
                        type="checkbox" 
                        checked={selectedSintomas.has(s.id)}
                        onChange={() => handleSintomaToggle(s.id)}
                      />
                      {s.sintoma}
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* --- Evidencia --- */}
        <div className="form-section">
          <h3>3. Evidencia (Opcional)</h3>
          <div className="form-grid-2">
            <div className="form-group">
              <label>Fotos</label>
              <input 
                type="file" 
                id="file-upload" 
                multiple 
                onChange={handleFileChange}
                style={{ display: 'none' }}
              />
              <label htmlFor="file-upload" className="button-secondary button-full">
                <IconUpload /> {fotos.length === 0 ? 'Seleccionar fotos' : `${fotos.length} fotos seleccionadas`}
              </label>
            </div>
            <div className="form-group">
              <label>Ubicación</label>
              <button 
                type="button" 
                className="button-secondary button-full" 
                onClick={handleGetLocation}
                disabled={isGettingLocation}
              >
                <IconGPS /> {isGettingLocation ? 'Obteniendo...' : 'Capturar Ubicación'}
              </button>
            </div>
          </div>
          <small>
            Coords: {coords.lat.toFixed(4)}, {coords.lon.toFixed(4)}
            {fotos.length > 0 && ` | Fotos: ${fotos.map(f => f.name).join(', ')}`}
          </small>
        </div>
        
        {/* --- Acciones --- */}
        <div className="form-actions">
          <button type="button" className="button-secondary" onClick={onClose}>Cancelar</button>
          <button type="submit" className="button-primary">Enviar Reporte</button>
        </div>
        
      </form>
    </Modal>
  );
};

// --- MÓDULO 3.2: MODAL DETALLES ALERTA (COMPARTIDO) ---
const AlertaModal = ({ alerta, allFincas, allSintomas, currentUserRole, onClose, onSave }) => {
  const finca = allFincas.find(f => f.id === alerta.fincaId);
  const isManager = currentUserRole === 'CEO' || currentUserRole === 'Técnico';
  
  // Estado local para el formulario de gestión del técnico
  const [gestionState, setGestionState] = useState(alerta.gestion);
  const [estado, setEstado] = useState(alerta.estado);

  const handleGestionChange = (e) => {
    const { name, value } = e.target;
    setGestionState(prev => ({ ...prev, [name]: value }));
  };
  
  const handleSliderChange = (name, value) => {
    setGestionState(prev => ({ ...prev, [name]: parseInt(value, 10) }));
  };

  const handleSaveGestion = () => {
    onSave(alerta.id, { gestion: gestionState, estado });
  };
  
  return (
    <Modal onClose={onClose}>
      <div className="alerta-modal-details">
        {/* Columna Izquierda: Detalles del Productor */}
        <div className="alerta-modal-column">
          <h3>Reporte del Productor</h3>
          <div className="detail-item">
            <span>Finca</span>
            <strong>{finca?.nombre}</strong>
          </div>
          <div className="detail-item">
            <span>Productor</span>
            <strong>{alerta.productorNombre}</strong>
          </div>
          <div className="detail-item">
            <span>Planta</span>
            <strong>{alerta.lote} / {alerta.plantaId}</strong>
          </div>
          <div className="detail-item">
            <span>Fecha de Reporte</span>
            <strong>{alerta.fechaReporte}</strong>
          </div>
          
          <div className="form-section">
            <h4>Síntomas Reportados</h4>
            <ul className="sintomas-list">
              {alerta.sintomasIds.map(id => {
                const sintoma = allSintomas.find(s => s.id === id);
                return sintoma ? (
                  <li key={id}>
                    <span className={`severidad-dot severidad-${sintoma.severidad.toLowerCase()}`}>●</span>
                    {sintoma.sintoma}
                  </li>
                ) : null;
              })}
            </ul>
          </div>
          
          <div className="form-section">
            <h4>Evidencia Adjunta</h4>
            <p><strong>Evidencia Fotográfica:</strong></p>
            <div className="evidence-list">
              {alerta.fotos.length > 0 
                ? alerta.fotos.map((foto, idx) => (
                    <span key={idx} className="evidence-item"><IconFile /> {foto}</span>
                  ))
                : <p>No se adjuntaron fotos.</p>
              }
            </div>
            <p><strong>Ubicación (Simulada):</strong></p>
            <span>{alerta.coords.lat.toFixed(4)}, {alerta.coords.lon.toFixed(4)}</span>
          </div>
        </div>
        
        {/* Columna Derecha: Gestión Técnica */}
        <div className="alerta-modal-column gestion-tecnica">
          <h3>Gestión Técnica</h3>
          
          {/* Vista para el Productor (solo lectura) */}
          {!isManager && (
            <div className="form-section">
              <h4>Respuesta del Técnico</h4>
              {alerta.estado === 'Pendiente' ? (
                <p>Un técnico revisará tu reporte pronto.</p>
              ) : (
                <>
                  <div className="detail-item">
                    <span>Estado</span>
                    <span className={`status-badge status-${alerta.estado.toLowerCase().replace(' ', '-')}`}>{alerta.estado}</span>
                  </div>
                  <div className="detail-item">
                    <span>Fecha de Visita</span>
                    <strong>{alerta.gestion.fechaVisita || 'N/A'}</strong>
                  </div>
                  <div className="detail-item">
                    <span>Inspector Asignado</span>
                    <strong>{alerta.gestion.inspector || 'N/A'}</strong>
                  </div>
                  <div className="detail-item">
                    <span>Análisis de Probabilidad</span>
                    {alerta.gestion.prob_moko > 0 && <small>Moko: {alerta.gestion.prob_moko}%</small>}
                    {alerta.gestion.prob_erwinia > 0 && <small>Erwinia: {alerta.gestion.prob_erwinia}%</small>}
                    {alerta.gestion.prob_foc_r4t > 0 && <small>Foc R4T: {alerta.gestion.prob_foc_r4t}%</small>}
                    {alerta.gestion.prob_otra > 0 && <small>Otra: {alerta.gestion.prob_otra}%</small>}
                  </div>
                  <div className="detail-item">
                    <span>Notas del Técnico</span>
                    <p>{alerta.gestion.notas || 'Sin notas.'}</p>
                  </div>
                </>
              )}
            </div>
          )}
          
          {/* Vista para el Manager (editable) */}
          {isManager && (
            <div className="form-section">
              <div className="form-group">
                <label>Estado de la Alerta</label>
                <div className="custom-select-wrapper">
                  <select name="estado" value={estado} onChange={(e) => setEstado(e.target.value)}>
                    <option value="Pendiente">Pendiente</option>
                    <option value="En Revisión">En Revisión</option>
                    <option value="Resuelta">Resuelta</option>
                  </select>
                  <IconChevronDown />
                </div>
              </div>
              <div className="form-grid-2">
                <div className="form-group">
                  <label><IconCalendar /> Fecha de Visita</label>
                  <input
                    type="date"
                    name="fechaVisita"
                    value={gestionState.fechaVisita || ''}
                    onChange={handleGestionChange}
                  />
                </div>
                <div className="form-group">
                  <label><IconUserCheck /> Inspector Asignado</label>
                  <input
                    type="text"
                    name="inspector"
                    value={gestionState.inspector || ''}
                    onChange={handleGestionChange}
                  />
                </div>
              </div>
              
              <div className="form-group">
                <label>Análisis de Probabilidad</label>
                <div className="slider-group">
                  <label>Moko: {gestionState.prob_moko}%</label>
                  <input 
                    type="range" min="0" max="100" step="10"
                    value={gestionState.prob_moko}
                    onChange={(e) => handleSliderChange('prob_moko', e.target.value)}
                  />
                </div>
                <div className="slider-group">
                  <label>Erwinia: {gestionState.prob_erwinia}%</label>
                  <input 
                    type="range" min="0" max="100" step="10"
                    value={gestionState.prob_erwinia}
                    onChange={(e) => handleSliderChange('prob_erwinia', e.target.value)}
                  />
                </div>
                <div className="slider-group">
                  <label>Foc R4T: {gestionState.prob_foc_r4t}%</label>
                  <input 
                    type="range" min="0" max="100" step="10"
                    value={gestionState.prob_foc_r4t}
                    onChange={(e) => handleSliderChange('prob_foc_r4t', e.target.value)}
                  />
                </div>
                <div className="slider-group">
                  <label>Otra: {gestionState.prob_otra}%</label>
                  <input 
                    type="range" min="0" max="100" step="10"
                    value={gestionState.prob_otra}
                    onChange={(e) => handleSliderChange('prob_otra', e.target.value)}
                  />
                </div>
              </div>
              
              <div className="form-group">
                <label>Notas Técnicas</label>
                <textarea
                  name="notas"
                  rows="4"
                  value={gestionState.notas || ''}
                  onChange={handleGestionChange}
                ></textarea>
              </div>
              
              <div className="form-actions">
                <button type="button" className="button-primary" onClick={handleSaveGestion}>
                  Guardar Cambios
                </button>
              </div>
            </div>
          )}
          
        </div>
      </div>
    </Modal>
  );
};


// --- MÓDULO 4: MONITOREO SATELITAL ---
const ModuloSatelital = ({ filterTitle }) => {
  return (
    <div className="page-content fade-in">
      <h2>Módulo 4: Monitoreo Satelital y Análisis Hídrico</h2>
      <p className="page-subtitle">{filterTitle}</p>
      
      <div className="card">
        <h3>Análisis NDVI (Simulado)</h3>
        <p>Integración con imágenes Sentinel-2 y Landsat-8.</p>
        <div className="mapa-placeholder" style={{height: '400px', background: '#e0f0e0'}}>
          <p>Mapa de Estrés Hídrico (Placeholder)</p>
        </div>
        <div className="kpi-grid" style={{marginTop: '20px'}}>
          <KpiCard title="NDVI Promedio" value="0.68" />
          <KpiCard title="Déficit Hídrico (IDH)" value="15" unit="%" />
          <KpiCard title="Zonas de Riesgo (ZRF)" value="3" />
        </div>
      </div>
    </div>
  );
};

// --- MÓDULO 5: CERTIFICACIÓN ---
const ModuloCertificacion = ({ filteredData, filterTitle }) => {
  return (
    <div className="page-content fade-in">
      <h2>Módulo 5: Certificación Interna y Reportes</h2>
      <p className="page-subtitle">{filterTitle}</p>
      
      <div className="card">
        <h3>Sello AgroAliados</h3>
        <p>Productores con {'>'}90% de ICB durante 6 semanas consecutivas obtienen el Sello.</p>
        <div className="provider-table">
          <div className="provider-header">
            <div className="provider-cell">Finca</div>
            <div className="provider-cell text-center">ICB Actual</div>
            <div className="provider-cell text-center">Semanas {'>'} 90%</div>
            <div className="provider-cell text-center">Estado</div>
          </div>
          {filteredData.map(finca => (
            <div key={finca.id} className="provider-row">
              <div className="provider-cell">{finca.nombre}</div>
              <div className="provider-cell text-center">{finca.icb}%</div>
              <div className="provider-cell text-center">{finca.icb > 90 ? (finca.id === 'F002' ? 8 : 4) : 0}</div>
              <div className="provider-cell text-center">
                <span className={`status-badge ${finca.id === 'F002' ? 'status-active' : 'status-pending'}`}>
                  {finca.id === 'F002' ? 'Certificado' : 'En Proceso'}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// --- MÓDULO 6: GESTIÓN DE PROVEEDORES ---
const ModuloProveedores = ({ filteredFincas, filteredBioseguridad, filteredAlertas, filteredTareas, filterTitle }) => {
  
  const data = useMemo(() => {
    return filteredFincas.map(finca => {
      const icbData = filteredBioseguridad.find(b => b.fincaId === finca.id);
      const alertasCount = filteredAlertas.filter(a => a.fincaId === finca.id && a.estado !== 'Resuelta').length;
      const tareasCount = filteredTareas.filter(t => t.fincaId === finca.id && t.estado === 'Pendiente').length;
      return {
        ...finca,
        icb: icbData ? icbData.icb : null,
        alertas: alertasCount,
        tareas: tareasCount,
      };
    });
  }, [filteredFincas, filteredBioseguridad, filteredAlertas, filteredTareas]);
  
  return (
    <div className="page-content fade-in">
      <h2>Módulo 6: Gestión de Proveedores</h2>
      <p className="page-subtitle">{filterTitle}</p>
      
      <div className="card">
        <div className="provider-table">
          {/* Cabecera */}
          <div className="provider-header">
            <div className="provider-cell provider-name">Finca / Productor</div>
            <div className="provider-cell">Zona</div>
            <div className="provider-cell text-center">ICB %</div>
            <div className="provider-cell text-center">Alertas Activas</div>
            <div className="provider-cell text-center">Tareas Pendientes</div>
          </div>
          {/* Filas */}
          {data.map(finca => (
            <ProviderRow 
              key={finca.id}
              finca={finca}
              icb={finca.icb}
              alertas={finca.alertas}
              tareas={finca.tareas}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

// --- MÓDULO 7: VISTA GEOGRÁFICA ---
const ModuloMapa = ({ filterTitle }) => {
  return (
    <div className="page-content fade-in">
      <h2>Módulo 7: Vista Geográfica</h2>
      <p className="page-subtitle">{filterTitle}</p>
      
      <div className="card">
        <h3>Mapa Interactivo de Zonas y Fincas</h3>
        <div className="mapa-placeholder" style={{height: '500px', background: '#eee'}}>
          <p>Mapa Interactivo (Placeholder)</p>
          <p>Aquí se usaría una librería como Leaflet para mostrar las zonas coloreadas por riesgo y las fincas con pines.</p>
        </div>
      </div>
    </div>
  );
};

// --- MÓDULO 8: MI FINCA (PRODUCTOR) ---
const ModuloMiFinca = ({ finca, onSave, onShowToast }) => {
  const [hectareas, setHectareas] = useState(finca.hectareas);
  const [lotesString, setLotesString] = useState(finca.lotes.join(', '));
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = () => {
    setIsSaving(true);
    const lotesArray = lotesString.split(',').map(l => l.trim()).filter(l => l);
    
    // Simular guardado
    setTimeout(() => {
      onSave(finca.id, {
        hectareas: parseInt(hectareas, 10),
        lotes: lotesArray
      });
      setIsSaving(false);
      onShowToast("Datos de la finca guardados.");
    }, 500);
  };
  
  return (
    <div className="page-content fade-in">
      <h2>Módulo: Información de Mi Finca</h2>
      
      <div className="card">
        <h3>Detalles de la Finca: {finca.nombre}</h3>
        <div className="form-section">
          <div className="form-group">
            <label>Productor</label>
            <input type="text" value={finca.productor} disabled />
          </div>
          <div className="form-group">
            <label>Zona</label>
            <input type="text" value={finca.zona} disabled />
          </div>
          <div className="form-group">
            <label>Hectáreas Totales</label>
            <input 
              type="number" 
              value={hectareas} 
              onChange={(e) => setHectareas(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>Nombres de Lotes (separados por coma)</label>
            <textarea 
              rows="3"
              value={lotesString}
              onChange={(e) => setLotesString(e.target.value)}
            ></textarea>
          </div>
          <div className="form-actions">
            <button className="button-primary" onClick={handleSave} disabled={isSaving}>
              {isSaving ? 'Guardando...' : 'Guardar Cambios'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- MÓDULO 9: PLANES DE ACCIÓN (TAREAS) ---
const ModuloPlanesAccion = ({ filteredTareas, allFincas, currentUserRole, filterTitle, onUpdateTarea }) => {
  const isManager = currentUserRole === 'CEO' || currentUserRole === 'Técnico';
  
  const tareasConFinca = useMemo(() => {
    return filteredTareas.map(t => {
      const finca = allFincas.find(f => f.id === t.fincaId);
      return { ...t, fincaNombre: finca ? finca.nombre : 'N/A' };
    });
  }, [filteredTareas, allFincas]);
  
  const tareasPendientes = tareasConFinca.filter(t => t.estado === 'Pendiente');
  const tareasResueltas = tareasConFinca.filter(t => t.estado === 'Resuelto');
  
  return (
    <div className="page-content fade-in">
      <h2>{isManager ? 'Planes de Acción' : 'Mis Tareas'}</h2>
      <p className="page-subtitle">{filterTitle}</p>
      
      <div className="tareas-layout">
        {/* Columna Pendientes */}
        <div className="tareas-columna">
          <h3>Pendientes ({tareasPendientes.length})</h3>
          <div className="tareas-feed">
            {tareasPendientes.length === 0 && <p>No hay tareas pendientes.</p>}
            {tareasPendientes.map(t => (
              <div key={t.id} className="tarea-card">
                <h4>{t.titulo}</h4>
                {isManager && <small>Finca: {t.fincaNombre}</small>}
                <small>Origen: {t.origen}</small>
                {isManager && ( // Manager puede forzar la resolución
                  <button 
                    className="button-secondary" 
                    style={{padding: '5px 10px', fontSize: '0.8rem', marginTop: '10px'}}
                    onClick={() => onUpdateTarea(t.id, 'Resuelto')}
                  >
                    Marcar como Resuelto
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
        
        {/* Columna Resueltas */}
        <div className="tareas-columna">
          <h3>Resueltas ({tareasResueltas.length})</h3>
          <div className="tareas-feed">
            {tareasResueltas.length === 0 && <p>No hay tareas resueltas.</p>}
            {tareasResueltas.map(t => (
              <div key={t.id} className="tarea-card resuelta">
                <h4>{t.titulo}</h4>
                {isManager && <small>Finca: {t.fincaNombre}</small>}
                <small>Origen: {t.origen}</small>
                {isManager && ( // Manager puede re-abrir
                  <button 
                    className="button-secondary" 
                    style={{padding: '5px 10px', fontSize: '0.8rem', marginTop: '10px'}}
                    onClick={() => onUpdateTarea(t.id, 'Pendiente')}
                  >
                    Re-abrir Tarea
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// --- MÓDULO 10: CAPACITACIÓN ---
const ModuloCapacitacion = ({ 
  currentUserRole, 
  filterTitle, 
  allFincas, 
  fincaId, // Solo para productor
  allTareas,
  capacitacionesCompletadas,
  onCompletarCapacitacion
}) => {
  const isManager = currentUserRole === 'CEO' || currentUserRole === 'Técnico';
  const [modalContent, setModalContent] = useState(null);

  // --- Lógica de Manager ---
  const progresoModulos = useMemo(() => {
    if (!isManager) return [];
    
    return bibliotecaCapacitacion.map(modulo => {
      let fincasCompletadas = 0;
      allFincas.forEach(finca => {
        if (capacitacionesCompletadas[finca.id]?.has(modulo.id)) {
          fincasCompletadas++;
        }
      });
      return {
        ...modulo,
        completado: fincasCompletadas,
        totalFincas: allFincas.length
      };
    });
  }, [isManager, allFincas, capacitacionesCompletadas]);
  
  // --- Lógica de Productor ---
  const { modulosAsignados, modulosCompletados, bibliotecaGeneral } = useMemo(() => {
    if (isManager) return { modulosAsignados: [], modulosCompletados: [], bibliotecaGeneral: [] };

    const tareasAsignadas = allTareas.filter(t => t.fincaId === fincaId && t.estado === 'Pendiente');
    const capIdsAsignados = new Set(tareasAsignadas.map(t => t.capacitacionId).filter(id => id));
    const capIdsCompletados = capacitacionesCompletadas[fincaId] || new Set();

    const asignados = bibliotecaCapacitacion
      .filter(m => capIdsAsignados.has(m.id) && !capIdsCompletados.has(m.id));
      
    const completados = bibliotecaCapacitacion
      .filter(m => capIdsCompletados.has(m.id));
      
    const general = bibliotecaCapacitacion
      .filter(m => !capIdsAsignados.has(m.id) && !capIdsCompletados.has(m.id));

    return { modulosAsignados: asignados, modulosCompletados: completados, bibliotecaGeneral: general };
  }, [isManager, fincaId, allTareas, capacitacionesCompletadas]);

  const handleOpenModal = (modulo) => {
    setModalContent(modulo);
  };

  const handleCompletar = (moduloId) => {
    onCompletarCapacitacion(fincaId, moduloId);
    setModalContent(null);
  };
  
  // --- Renderizado ---
  return (
    <div className="page-content fade-in">
      <h2>Módulo 10: Biblioteca de Capacitación</h2>
      <p className="page-subtitle">{filterTitle}</p>
      
      {/* --- VISTA MANAGER --- */}
      {isManager && (
        <div className="card">
          <h3>Progreso de Capacitación por Finca</h3>
          <div className="list-widget">
            {progresoModulos.map(m => (
              <div key={m.id} className="list-item-progress">
                <div className="progress-label">
                  <span>{m.titulo}</span>
                  <strong>{m.completado} / {m.totalFincas} Fincas</strong>
                </div>
                <div className="progress-bar-container">
                  <div 
                    className="progress-bar" 
                    style={{ width: `${(m.completado / m.totalFincas) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      
      {/* --- VISTA PRODUCTOR --- */}
      {!isManager && (
        <>
          {modulosAsignados.length > 0 && (
            <div className="card">
              <h3>Capacitación Asignada (Tareas Pendientes)</h3>
              <div className="capacitacion-grid">
                {modulosAsignados.map(m => (
                  <div key={m.id} className="capacitacion-card asignada">
                    <h4>{m.titulo}</h4>
                    <p>{m.resumen}</p>
                    <button className="button-primary" onClick={() => handleOpenModal(m)}>
                      Iniciar Módulo ({m.duracion} min)
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
          
          <div className="card">
            <h3>Biblioteca General</h3>
            <div className="capacitacion-grid">
              {bibliotecaGeneral.map(m => (
                <div key={m.id} className="capacitacion-card">
                  <h4>{m.titulo}</h4>
                  <p>{m.resumen}</p>
                  <button className="button-secondary" onClick={() => handleOpenModal(m)}>
                    Leer Módulo ({m.duracion} min)
                  </button>
                </div>
              ))}
            </div>
          </div>
          
          <div className="card">
            <h3>Módulos Completados</h3>
            <div className="capacitacion-grid">
              {modulosCompletados.length === 0 && <p>No has completado módulos.</p>}
              {modulosCompletados.map(m => (
                <div key={m.id} className="capacitacion-card completada">
                  <h4><IconCheckCircle /> {m.titulo}</h4>
                  <p>{m.resumen}</p>
                  <button className="button-secondary" onClick={() => handleOpenModal(m)}>
                    Revisar
                  </button>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
      
      {/* --- MODAL DE LECTURA --- */}
      {modalContent && (
        <Modal onClose={() => setModalContent(null)}>
          <h2>{modalContent.titulo}</h2>
          <p><strong>Categoría:</strong> {modalContent.categoria} | <strong>Duración:</strong> {modalContent.duracion} min.</p>
          <div className="form-section">
            <p>{modalContent.resumen}</p>
            <p>Contenido del módulo de capacitación (simulado)...</p>
            <p>...</p>
            <p>...</p>
          </div>
          <div className="form-actions">
            <button className="button-secondary" onClick={() => setModalContent(null)}>Cerrar</button>
            {!isManager && !capacitacionesCompletadas[fincaId]?.has(modalContent.id) && (
              <button className="button-primary" onClick={() => handleCompletar(modalContent.id)}>
                Marcar como Completado
              </button>
            )}
          </div>
        </Modal>
      )}
      
    </div>
  );
};

// --- (INICIO) Componente Principal de la Aplicación ---
const App = () => {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [filterZona, setFilterZona] = useState('Todas');
  const [filterFinca, setFilterFinca] = useState('Todas');
  const [currentUserRole, setCurrentUserRole] = useState('CEO'); // 'CEO', 'Técnico', 'Productor'
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [notifications, setNotifications] = useState([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [alertaToOpenId, setAlertaToOpenId] = useState(null);

  // --- Estados Globales de Datos ---
  // (Usamos estado para que los cambios persistan)
  const [allFincas, setAllFincas] = useState(fincasDataInitial);
  const [allAlertas, setAllAlertas] = useState(alertasDataInitial);
  const [allBioseguridad, setAllBioseguridad] = useState(bioseguridadDataInitial);
  const [allTareas, setAllTareas] = useState(planesAccionInitial);
  const [capacitacionesCompletadas, setCapacitacionesCompletadas] = useState(capacitacionCompletadaInitial);
  
  const currentUserFincaId = 'F001'; // Finca asignada al productor (simulado)
  const currentUserProductorId = 'P001'; // ID del productor (simulado)
  
  // Derivados del estado
  const currentUserProductorNombre = useMemo(() => {
    return allFincas.find(f => f.id === currentUserFincaId)?.productor || 'Productor';
  }, [allFincas, currentUserFincaId]);
  
  const isManager = currentUserRole === 'CEO' || currentUserRole === 'Técnico';
  
  // --- Lógica de Filtros ---
  const { 
    filteredFincas, 
    filteredVisitantes, 
    filteredAlertas, 
    filteredBioseguridad,
    filteredTareas,
    filterTitle,
    isSingleFinca
  } = useMemo(() => {
    let fincas = allFincas;
    let visitantes = visitantesData;
    let alertas = allAlertas;
    let bioseguridad = allBioseguridad;
    let tareas = allTareas;
    let title = 'Resumen Global (Todas las Zonas)';
    let singleFinca = false;

    if (filterFinca !== 'Todas') {
      // Filtro por Finca Específica (Prioridad 1)
      fincas = allFincas.filter(f => f.id === filterFinca);
      title = fincas[0]?.nombre || 'Finca';
      singleFinca = true;
    } else if (filterZona !== 'Todas') {
      // Filtro por Zona (Prioridad 2)
      fincas = allFincas.filter(f => f.zona === filterZona);
      title = `Resumen Zona: ${filterZona}`;
      singleFinca = false;
    }
    
    // Si es Productor, forzar filtros
    if (!isManager) {
      fincas = allFincas.filter(f => f.id === currentUserFincaId);
      title = fincas[0]?.nombre || 'Mi Finca';
      singleFinca = true;
    }
    
    // Aplicar filtros de IDs de fincas al resto de los datos
    const fincaIds = fincas.map(f => f.id);
    const hoy = new Date('2025-10-31').toISOString().split('T')[0];
    
    visitantes = visitantesData.filter(v => fincaIds.includes(v.fincaId) && v.fecha === hoy);
    alertas = allAlertas.filter(a => fincaIds.includes(a.fincaId));
    bioseguridad = allBioseguridad.filter(b => fincaIds.includes(b.fincaId));
    tareas = allTareas.filter(t => fincaIds.includes(t.fincaId));
    
    return { 
      filteredFincas: fincas, 
      filteredVisitantes: visitantes, 
      filteredAlertas: alertas, 
      filteredBioseguridad: bioseguridad,
      filteredTareas: tareas,
      filterTitle: title,
      isSingleFinca: singleFinca
    };
  }, [filterZona, filterFinca, allFincas, allAlertas, allBioseguridad, allTareas, currentUserRole, isManager, currentUserFincaId]);
  
  // Opciones del menú de filtros (se basan en la zona seleccionada)
  const fincaOptions = useMemo(() => {
    if (filterZona === 'Todas') {
      return allFincas;
    }
    return allFincas.filter(f => f.zona === filterZona);
  }, [filterZona, allFincas]);

  // --- Handlers (Controladores de eventos) ---

  // Notificación Toast
  const handleShowToast = (message) => {
    setToastMessage(message);
    setShowToast(true);
  };
  
  // Crear una notificación para la campana
  const createNotification = (message, alertaId) => {
    const newNotification = {
      id: `N${Date.now()}`,
      message,
      alertaId,
      isRead: false
    };
    setNotifications(prev => [newNotification, ...prev]);
  };
  
  const handleReadNotification = (id) => {
    setNotifications(
      notifications.map(n => n.id === id ? { ...n, isRead: true } : n)
    );
  };
  
  const handleClickNotification = (notification) => {
    // Marcar como leída
    handleReadNotification(notification.id);
    
    // Si tiene un ID de alerta, navegar a ella
    if (notification.alertaId) {
      setCurrentPage('alertas'); // Cambiar al módulo de alertas
      setAlertaToOpenId(notification.alertaId); // Indicar qué alerta abrir
      setShowNotifications(false); // Cerrar el popover
    }
  };

  // Guardar nueva alerta (desde Productor)
  const handleSaveAlerta = (nuevaAlerta) => {
    setAllAlertas(prev => [nuevaAlerta, ...prev]);
    // Notificar a todos los managers
    createNotification(
      `Nueva alerta de ${nuevaAlerta.productorNombre} (Planta: ${nuevaAlerta.plantaId})`,
      nuevaAlerta.id
    );
  };
  
  // Actualizar alerta (desde Técnico/CEO)
  const handleUpdateAlerta = (alertaId, data) => {
    const { gestion, estado } = data;
    
    setAllAlertas(allAlertas.map(a => {
      if (a.id === alertaId) {
        // Notificar al productor
        createNotification(
          `Tu alerta (Planta: ${a.plantaId}) ha sido actualizada a "${estado}" por un técnico.`,
          a.id
        );
        return { ...a, gestion, estado };
      }
      return a;
    }));
  };
  
  // Actualizar datos de la finca (desde Productor)
  const handleUpdateFinca = (fincaId, data) => {
    setAllFincas(allFincas.map(f => 
      f.id === fincaId ? { ...f, ...data } : f
    ));
  };
  
  // Actualizar Tarea (v5.1)
  const handleUpdateTarea = (tareaId, estado) => {
    setAllTareas(allTareas.map(t => 
      t.id === tareaId ? { ...t, estado } : t
    ));
  };

  // Actualizar datos de Bioseguridad (desde Productor)
  const handleSaveBioseguridad = (fincaId, data, planesAccionGenerados) => {
    const exists = allBioseguridad.some(b => b.fincaId === fincaId);
    let newBioseguridad;
    
    if (exists) {
      newBioseguridad = allBioseguridad.map(b => 
        b.fincaId === fincaId ? { ...b, ...data } : b
      );
    } else {
      newBioseguridad = [...allBioseguridad, { fincaId, ...data }];
    }
    
    setAllBioseguridad(newBioseguridad);
    
    // --- NUEVO v5.1: Añadir nuevos planes de acción ---
    if (planesAccionGenerados.length > 0) {
      // Filtrar para no duplicar tareas pendientes
      const tareasNuevas = planesAccionGenerados.filter(nuevaTarea => {
        return !allTareas.some(t => 
          t.fincaId === nuevaTarea.fincaId && 
          t.origen === nuevaTarea.origen &&
          t.estado === 'Pendiente'
        );
      });
      
      if (tareasNuevas.length > 0) {
        setAllTareas(prev => [...prev, ...tareasNuevas]);
        handleShowToast(`Ruta guardada. Se generaron ${tareasNuevas.length} tareas nuevas.`);
      } else {
        handleShowToast("Ruta guardada. No hay tareas nuevas.");
      }
    } else {
      handleShowToast("Ruta guardada. ¡Todo en orden!");
    }
  };
  
  // --- NUEVO v5.2: Completar Capacitación ---
  const handleCompletarCapacitacion = (fincaId, capacitacionId) => {
    // 1. Marcar la capacitación como completada
    setCapacitacionesCompletadas(prev => {
      const newSet = new Set(prev[fincaId] || []);
      newSet.add(capacitacionId);
      return { ...prev, [fincaId]: newSet };
    });
    
    // 2. Buscar tareas vinculadas y resolverlas
    const tareasAResolver = allTareas.filter(t => 
      t.fincaId === fincaId && 
      t.capacitacionId === capacitacionId &&
      t.estado === 'Pendiente'
    );
    
    if (tareasAResolver.length > 0) {
      const tareasIdsAResolver = tareasAResolver.map(t => t.id);
      setAllTareas(allTareas.map(t => 
        tareasIdsAResolver.includes(t.id) ? { ...t, estado: 'Resuelto' } : t
      ));
      
      handleShowToast(`Módulo completado. ¡Se resolvieron ${tareasAResolver.length} tareas!`);
    } else {
      handleShowToast("Módulo completado.");
    }
  };

  // --- Definición de Navegación ---
  const navItemsManager = [
    { id: 'dashboard', label: 'Resumen Global', icon: IconDashboard },
    { id: 'visitantes', label: 'Control de Visitantes', icon: IconVisitantes },
    { id: 'bioseguridad', label: 'Bioseguridad', icon: IconBioseguridad },
    { id: 'alertas', label: 'Alertas Fitosanitarias', icon: IconAlerta },
    { id: 'planesAccion', label: 'Planes de Acción', icon: IconCheckCircle }, // v5.1
    { id: 'capacitacion', label: 'Capacitación', icon: IconBookOpen }, // v5.1
    { id: 'proveedores', label: 'Gestión de Proveedores', icon: IconProveedores },
    { id: 'mapa', label: 'Vista Geográfica', icon: IconMapa },
    { id: 'satelital', label: 'Monitoreo Satelital', icon: IconSatelite },
    { id: 'certificacion', label: 'Certificación', icon: IconCertificado },
  ];
  
  const navItemsProductor = [
    { id: 'dashboard', label: 'Resumen de Finca', icon: IconDashboard },
    { id: 'bioseguridad', label: 'Bioseguridad', icon: IconBioseguridad },
    { id: 'alertas', label: 'Mis Alertas', icon: IconAlerta },
    { id: 'planesAccion', label: 'Mis Tareas', icon: IconCheckCircle }, // v5.1
    { id: 'capacitacion', label: 'Capacitación', icon: IconBookOpen }, // v5.1
    { id: 'miFinca', label: 'Mi Finca', icon: IconFincas },
    { id: 'visitantes', label: 'Registro de Visitantes', icon: IconVisitantes },
  ];
  
  const navItems = isManager ? navItemsManager : navItemsProductor;
  const unreadNotifications = notifications.filter(n => !n.isRead).length;

  // --- Renderizado del Componente ---
  return (
    <div className="app-container">
      
      {/* --- Barra Lateral de Navegación --- */}
      <nav className="sidebar">
        <div className="sidebar-header">
          <IconBioseguridad />
          <span>AgroAliados</span>
        </div>
        <ul className="sidebar-nav">
          {navItems.map(item => (
            <li 
              key={item.id}
              className={`nav-item ${currentPage === item.id ? 'active' : ''}`}
              onClick={() => setCurrentPage(item.id)}
            >
              <item.icon />
              <span>{item.label}</span>
            </li>
          ))}
        </ul>
      </nav>
      
      {/* --- Contenido Principal --- */}
      <main className="main-content">
        
        {/* --- Cabecera Superior --- */}
        <header className="header">
          
          <div className="global-filters">
            {/* Selector de Rol (Simulación) - AHORA VISIBLE SIEMPRE */}
            <div className="role-selector">
              <button 
                className={currentUserRole === 'CEO' ? 'active' : ''} 
                onClick={() => setCurrentUserRole('CEO')}
              >
                CEO
              </button>
              <button 
                className={currentUserRole === 'Técnico' ? 'active' : ''} 
                onClick={() => setCurrentUserRole('Técnico')}
              >
                Técnico
              </button>
              <button 
                className={currentUserRole === 'Productor' ? 'active' : ''} 
                onClick={() => setCurrentUserRole('Productor')}
              >
                Productor
              </button>
            </div>

            {/* Filtros de Datos (Solo para Managers) */}
            {isManager && (
              <>
                <div className="custom-select-wrapper">
                  <select value={filterZona} onChange={(e) => { setFilterZona(e.target.value); setFilterFinca('Todas'); }}>
                    <option value="Todas">Todas las Zonas</option>
                    <option value="Norte">Zona Norte</option>
                    <option value="Sur">Zona Sur</option>
                    <option value="Central">Zona Central</option>
                  </select>
                  <IconChevronDown />
                </div>
                
                <div className="custom-select-wrapper">
                  <select value={filterFinca} onChange={(e) => setFilterFinca(e.target.value)}>
                    <option value="Todas">Todas las Fincas</option>
                    {fincaOptions.map(finca => (
                      <option key={finca.id} value={finca.id}>{finca.nombre}</option>
                    ))}
                  </select>
                  <IconChevronDown />
                </div>
              </>
            )}
          </div>
          
          {/* Perfil de Usuario y Notificaciones */}
          <div className="header-profile">
            <div className="notification-bell" onClick={() => setShowNotifications(!showNotifications)}>
              <IconBell />
              {unreadNotifications > 0 && (
                <span className="notification-badge">{unreadNotifications}</span>
              )}
              {/* Popover de Notificaciones */}
              {showNotifications && (
                <div className="notifications-popover">
                  <h3>Notificaciones</h3>
                  {notifications.length === 0 ? (
                    <p>No hay notificaciones nuevas.</p>
                  ) : (
                    notifications.map(n => (
                      <div 
                        key={n.id} 
                        className={`notification-item ${n.isRead ? 'read' : ''}`}
                        onClick={() => handleClickNotification(n)}
                      >
                        {!n.isRead && <div className="notification-dot"></div>}
                        <p>{n.message}</p>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
            
            <div className="profile-info">
              <span className="profile-name">{isManager ? (currentUserRole === 'CEO' ? 'Gerencia' : 'Técnico') : currentUserProductorNombre}</span>
              <span className="profile-role">{isManager ? 'Grupo Palmar' : `Productor (${allFincas.find(f => f.id === currentUserFincaId)?.nombre})`}</span>
            </div>
            <div className="profile-icon">
              <IconUser />
            </div>
          </div>
        </header>
        
        {/* --- Renderizado de la Página Actual --- */}
        {currentPage === 'dashboard' && (
          <Dashboard 
            filteredFincas={filteredFincas}
            filteredVisitantes={filteredVisitantes}
            filteredAlertas={filteredAlertas}
            filteredBioseguridad={filteredBioseguridad}
            filteredTareas={filteredTareas}
            allSintomas={sintomasData}
            fincas={allFincas}
            filterTitle={filterTitle}
          />
        )}
        
        {currentPage === 'visitantes' && (
          <ModuloVisitantes 
            filteredData={filteredVisitantes}
            filterTitle={filterTitle}
          />
        )}
        
        {currentPage === 'bioseguridad' && (
          <ModuloBioseguridad
            filteredData={filteredBioseguridad}
            allFincas={allFincas}
            currentUserRole={currentUserRole}
            currentUserFincaId={currentUserFincaId}
            filterTitle={filterTitle}
            isSingleFinca={isSingleFinca}
            onSave={handleSaveBioseguridad}
          />
        )}
        
        {currentPage === 'alertas' && isManager && (
          <ModuloAlertasManager 
            filteredData={filteredAlertas}
            allFincas={allFincas}
            allSintomas={sintomasData}
            currentUserRole={currentUserRole}
            onUpdateAlerta={handleUpdateAlerta}
            alertaToOpenId={alertaToOpenId}
            setAlertaToOpenId={setAlertaToOpenId}
            filterTitle={filterTitle}
          />
        )}
        
        {currentPage === 'alertas' && !isManager && (
          <ModuloAlertasProductor
            fincaId={currentUserFincaId}
            productorId={currentUserProductorId}
            productorNombre={currentUserProductorNombre}
            allFincas={allFincas}
            allAlertas={allAlertas}
            allSintomas={sintomasData}
            currentUserRole={currentUserRole}
            onSaveAlerta={handleSaveAlerta}
            onUpdateAlerta={handleUpdateAlerta} // Pasa para leer
            onShowToast={handleShowToast}
            alertaToOpenId={alertaToOpenId}
            setAlertaToOpenId={setAlertaToOpenId}
          />
        )}
        
        {/* --- NUEVO v5.1: Ruta para Planes de Acción --- */}
        {currentPage === 'planesAccion' && (
          <ModuloPlanesAccion 
            filteredTareas={filteredTareas}
            allFincas={allFincas}
            currentUserRole={currentUserRole}
            filterTitle={filterTitle}
            onUpdateTarea={handleUpdateTarea}
          />
        )}
        
        {/* --- NUEVO v5.1: Ruta para Capacitación --- */}
        {currentPage === 'capacitacion' && (
          <ModuloCapacitacion 
            currentUserRole={currentUserRole}
            filterTitle={filterTitle}
            allFincas={allFincas}
            fincaId={currentUserFincaId}
            allTareas={allTareas}
            capacitacionesCompletadas={capacitacionesCompletadas}
            onCompletarCapacitacion={handleCompletarCapacitacion}
          />
        )}
        
        {currentPage === 'satelital' && (
          <ModuloSatelital filterTitle={filterTitle} />
        )}
        
        {currentPage === 'certificacion' && (
          <ModuloCertificacion 
            filteredData={
              filteredFincas.map(f => {
                const icbData = filteredBioseguridad.find(b => b.fincaId === f.id);
                return { ...f, icb: icbData ? icbData.icb : 0 };
              })
            }
            filterTitle={filterTitle}
          />
        )}
        
        {currentPage === 'proveedores' && (
          <ModuloProveedores 
            filteredFincas={filteredFincas}
            filteredBioseguridad={filteredBioseguridad}
            filteredAlertas={filteredAlertas}
            filteredTareas={filteredTareas}
            filterTitle={filterTitle}
          />
        )}

        {currentPage === 'mapa' && (
          <ModuloMapa filterTitle={filterTitle} />
        )}
        
        {currentPage === 'miFinca' && !isManager && (
          <ModuloMiFinca 
            finca={filteredFincas[0]}
            onSave={handleUpdateFinca}
            onShowToast={handleShowToast}
          />
        )}

      </main>
      
      {/* Contenedor de Notificaciones Toast */}
      {showToast && (
        <Toast 
          message={toastMessage} 
          onDismiss={() => setShowToast(false)} 
        />
      )}
      
      {/* Contenido para Impresión (Reporte Bioseguridad) */}
      <div className="print-report">
        {currentPage === 'bioseguridad' && !isManager && (
          <ModuloBioseguridadProductor 
            fincaId={currentUserFincaId}
            fincaNombre={allFincas.find(f => f.id === currentUserFincaId)?.nombre || 'Mi Finca'}
            data={allBioseguridad.find(f => f.fincaId === currentUserFincaId)} 
            onSave={() => {}}
          />
        )}
      </div>
      
    </div>
  );
};
// --- (FIN) Componente Principal de la Aplicación ---


// --- (INICIO) Estilos CSS ---
// No usamos Tailwind, definimos todos los estilos aquí.
const styles = `
  :root {
    --font-sans: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
    
    --color-primary-dark: #004d40; /* Verde oscuro (para sidebar) */
    --color-primary: #00796b; /* Verde principal (hover sidebar) */
    --color-primary-light: #e0f2f1; /* Verde muy claro (hover sidebar) */
    --color-secondary: #ffc107; /* Amarillo (para acentos) */
    --color-success: #4CAF50;
    --color-danger: #f44336;
    --color-warning: #ffa000;
    --color-info: #03a9f4;
    
    --text-light: #6c757d;
    --text-dark: #212529;
    --text-on-dark: #ffffff;
    
    --bg-color: #f8f9fa; /* Fondo principal (gris muy claro) */
    --bg-sidebar: var(--color-primary-dark);
    --bg-header: #ffffff;
    --bg-card: #ffffff;
    
    --border-color: #e9ecef;
    --shadow: 0 4px 12px rgba(0,0,0,0.05);
    --shadow-lg: 0 8px 24px rgba(0,0,0,0.1);
    
    --radius-sm: 4px;
    --radius-md: 8px;
    --radius-lg: 16px;
  }
  
  /* Reset Básico */
  *, *::before, *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }
  
  body, html {
    font-family: var(--font-sans);
    background-color: var(--bg-color);
    color: var(--text-dark);
    line-height: 1.6;
    font-size: 16px;
  }
  
  h1, h2, h3, h4, h5, h6 {
    margin-bottom: 0.75rem;
    font-weight: 600;
  }
  
  h2 { font-size: 1.75rem; }
  h3 { font-size: 1.25rem; }
  
  p {
    margin-bottom: 1rem;
    color: var(--text-light);
  }
  
  .page-subtitle {
    font-size: 1rem;
    color: var(--text-light);
    margin-top: -1rem;
    margin-bottom: 1.5rem;
  }
  
  /* --- Estructura Principal --- */
  .app-container {
    display: flex;
    height: 100vh;
    overflow: hidden;
  }
  
  .sidebar {
    width: 260px;
    background-color: var(--bg-sidebar);
    color: var(--text-on-dark);
    padding: 1.5rem 1rem;
    display: flex;
    flex-direction: column;
    transition: width 0.3s ease;
    flex-shrink: 0;
  }
  
  .sidebar-header {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    font-size: 1.5rem;
    font-weight: 700;
    padding: 0 0.5rem 1.5rem 0.5rem;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  }
  .sidebar-header svg {
    stroke-width: 2.5;
    width: 28px;
    height: 28px;
  }
  
  .sidebar-nav {
    list-style: none;
    margin-top: 1.5rem;
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    overflow-y: auto;
  }
  
  .nav-item {
    display: flex;
    align-items: center;
    gap: 0.85rem;
    padding: 0.85rem 1rem;
    border-radius: var(--radius-md);
    cursor: pointer;
    font-size: 0.95rem;
    font-weight: 500;
    transition: background-color 0.2s ease, color 0.2s ease;
    color: rgba(255, 255, 255, 0.7);
    white-space: nowrap;
  }
  
  .nav-item:hover {
    background-color: var(--color-primary);
    color: var(--text-on-dark);
  }
  
  .nav-item.active {
    background-color: var(--text-on-dark);
    color: var(--color-primary-dark);
    font-weight: 600;
  }
  
  .main-content {
    flex: 1;
    display: flex;
    flex-direction: column;
    overflow-y: auto;
    background-color: var(--bg-color);
  }
  
  /* --- Cabecera (Header) --- */
  .header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem 2rem;
    background-color: var(--bg-header);
    border-bottom: 1px solid var(--border-color);
  }
  
  /* Estilos del Selector de Rol */
  .role-selector {
    display: flex;
    background-color: var(--bg-color);
    border-radius: var(--radius-md);
    padding: 4px;
  }
  .role-selector button {
    border: none;
    background: transparent;
    padding: 0.5rem 1rem;
    border-radius: var(--radius-sm);
    font-weight: 500;
    cursor: pointer;
    transition: background-color 0.2s ease, color 0.2s ease;
    color: var(--text-light);
  }
  .role-selector button.active {
    background-color: var(--bg-card);
    color: var(--color-primary-dark);
    font-weight: 600;
    box-shadow: 0 2px 4px rgba(0,0,0,0.05);
  }
  
  .global-filters {
    display: flex;
    align-items: center;
    gap: 1rem;
  }
  
  .header-profile {
    display: flex;
    align-items: center;
    gap: 1rem;
    position: relative;
  }
  
  .profile-info {
    text-align: right;
  }
  .profile-name {
    display: block;
    font-weight: 600;
  }
  .profile-role {
    font-size: 0.85rem;
    color: var(--text-light);
  }
  .profile-icon {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background-color: var(--border-color);
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--text-light);
  }
  
  /* --- Notificaciones --- */
  .notification-bell {
    position: relative;
    cursor: pointer;
    color: var(--text-light);
    padding: 0.5rem;
  }
  .notification-bell:hover {
    color: var(--text-dark);
  }
  .notification-badge {
    position: absolute;
    top: 0;
    right: 0;
    width: 18px;
    height: 18px;
    background-color: var(--color-danger);
    color: white;
    font-size: 0.75rem;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 600;
  }
  .notifications-popover {
    position: absolute;
    top: 100%;
    right: 0;
    width: 350px;
    background: var(--bg-card);
    border-radius: var(--radius-md);
    box-shadow: var(--shadow-lg);
    border: 1px solid var(--border-color);
    z-index: 100;
    padding: 1rem;
    max-height: 400px;
    overflow-y: auto;
  }
  .notification-item {
    padding: 0.75rem 0.5rem;
    border-bottom: 1px solid var(--border-color);
    cursor: pointer;
    position: relative;
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .notification-item:last-child {
    border-bottom: none;
  }
  .notification-item:hover {
    background-color: var(--bg-color);
  }
  .notification-item p {
    margin: 0;
    font-size: 0.9rem;
    color: var(--text-dark);
  }
  .notification-item.read p {
    color: var(--text-light);
  }
  .notification-dot {
    width: 8px;
    height: 8px;
    background-color: var(--color-info);
    border-radius: 50%;
    flex-shrink: 0;
  }
  
  /* --- Contenido de Página --- */
  .page-content {
    padding: 2rem;
    height: 100%;
  }
  
  .page-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1.5rem;
  }
  
  .fade-in {
    animation: fadeIn 0.3s ease-out;
  }
  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
  }
  
  /* --- Tarjetas (Cards) --- */
  .card {
    background-color: var(--bg-card);
    border-radius: var(--radius-lg);
    border: 1px solid var(--border-color);
    padding: 1.5rem;
    margin-bottom: 1.5rem;
    box-shadow: var(--shadow);
  }
  
  /* --- Grilla de KPIs --- */
  .kpi-grid-5 {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
    gap: 1.5rem;
    margin-bottom: 1.5rem;
  }
  
  .kpi-card {
    background-color: var(--bg-card);
    border: 1px solid var(--border-color);
    border-radius: var(--radius-lg);
    padding: 1.5rem;
    box-shadow: var(--shadow);
  }
  .kpi-title {
    font-size: 0.9rem;
    color: var(--text-light);
    display: block;
    margin-bottom: 0.5rem;
  }
  .kpi-value {
    font-size: 2rem;
    font-weight: 700;
    color: var(--text-dark);
  }
  .kpi-unit {
    font-size: 1.25rem;
    font-weight: 500;
    color: var(--text-light);
    margin-left: 0.25rem;
  }
  
  /* --- Columnas del Dashboard --- */
  .dashboard-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
    gap: 1.5rem;
    align-items: start;
  }
  
  /* --- Widget de Lista --- */
  .list-widget {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    height: 100%;
  }
  .list-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 0.9rem;
  }
  .list-item span {
    color: var(--text-light);
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .list-item strong {
    font-weight: 600;
  }
  
  /* Widget de Lista con Progreso */
  .list-item-progress {
    font-size: 0.9rem;
  }
  .progress-label {
    display: flex;
    justify-content: space-between;
    margin-bottom: 0.5rem;
  }
  .progress-label span { color: var(--text-dark); }
  .progress-label strong { font-weight: 600; color: var(--text-light); }
  .progress-bar-container {
    width: 100%;
    height: 8px;
    background-color: var(--border-color);
    border-radius: 4px;
    overflow: hidden;
  }
  .progress-bar {
    height: 100%;
    background-color: var(--color-primary);
    border-radius: 4px;
    transition: width 0.3s ease;
  }
  
  /* --- Gráfico de Barras --- */
  .chart-container {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    height: 100%;
  }
  .chart-bar-item {
    display: flex;
    align-items: center;
    gap: 1rem;
  }
  .chart-label {
    font-size: 0.9rem;
    color: var(--text-light);
    width: 120px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    flex-shrink: 0;
  }
  .chart-bar-wrapper {
    flex-grow: 1;
    background-color: var(--bg-color);
    border-radius: var(--radius-sm);
  }
  .chart-bar {
    height: 30px;
    line-height: 30px;
    background-color: var(--color-primary-light);
    border-radius: var(--radius-sm);
    transition: width 0.3s ease;
    min-width: 40px;
    position: relative;
  }
  .chart-bar-value {
    position: absolute;
    right: 0.5rem;
    font-size: 0.85rem;
    font-weight: 600;
    color: var(--color-primary-dark);
  }
  
  /* --- Tabla de Proveedores --- */
  .provider-table {
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    overflow: hidden;
  }
  .provider-header, .provider-row {
    display: grid;
    grid-template-columns: 2fr 1fr 1fr 1fr 1fr;
    gap: 1rem;
    padding: 1rem 1.5rem;
    align-items: center;
  }
  .provider-header {
    background-color: var(--bg-color);
    font-weight: 600;
    font-size: 0.9rem;
    color: var(--text-light);
  }
  .provider-row {
    border-top: 1px solid var(--border-color);
  }
  .provider-cell {
    font-size: 0.95rem;
  }
  .provider-cell.text-center {
    text-align: center;
  }
  .provider-name strong {
    display: block;
    color: var(--text-dark);
  }
  .provider-sub {
    font-size: 0.85rem;
    color: var(--text-light);
  }
  
  /* --- Badges de Estado --- */
  .status-badge {
    padding: 0.25rem 0.75rem;
    border-radius: 1rem;
    font-size: 0.8rem;
    font-weight: 600;
    white-space: nowrap;
  }
  .status-active, .status-riesgo-bajo, .status-resuelta {
    background-color: var(--color-success);
    color: white;
  }
  .status-pending, .status-riesgo-medio, .status-pendiente {
    background-color: var(--color-warning);
    color: white;
  }
  .status-riesgo-alto {
    background-color: var(--color-danger);
    color: white;
  }
  .status-en-revisión {
    background-color: var(--color-info);
    color: white;
  }
  
  /* --- Módulo Alertas --- */
  .alertas-kpi-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1.5rem;
    margin-bottom: 1.5rem;
  }
  
  .alertas-layout {
    display: flex;
    gap: 1.5rem;
  }
  .alertas-mapa-container {
    flex: 1;
  }
  .alertas-feed-container {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 1rem;
    max-height: 70vh;
    overflow-y: auto;
  }
  
  .mapa-placeholder {
    height: 300px;
    background: var(--bg-color);
    border-radius: var(--radius-md);
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--text-light);
    position: relative;
    overflow: hidden;
  }
  
  .mapa-dot {
    position: absolute;
    width: 10px;
    height: 10px;
    border-radius: 50%;
    transform: translate(-50%, -50%);
  }
  .severidad-alto {
    background-color: var(--color-danger);
    box-shadow: 0 0 8px var(--color-danger);
  }
  .severidad-medio {
    background-color: var(--color-warning);
  }
  .severidad-bajo {
    background-color: var(--color-success);
  }
  
  .alerta-card {
    background: var(--bg-card);
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
  }
  .alerta-card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0.75rem 1rem;
    border-bottom: 1px solid var(--border-color);
  }
  .alerta-card-header strong { font-weight: 600; }
  .alerta-card-body {
    padding: 1rem;
  }
  .alerta-card-body p {
    margin: 0.25rem 0;
    font-size: 0.9rem;
    color: var(--text-light);
  }
  .alerta-card-body p strong { color: var(--text-dark); }
  .alerta-card-footer {
    padding: 0.75rem 1rem;
    border-top: 1px solid var(--border-color);
    background: var(--bg-color);
    display: flex;
    justify-content: flex-end;
  }
  
  /* --- Estilos de Modales (Pop-up) --- */
  .modal-overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.6);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1000;
  }
  
  .modal-content {
    background: var(--bg-card);
    border-radius: var(--radius-lg);
    padding: 2rem;
    max-width: 900px; /* Ancho máximo aumentado */
    width: 90%;
    max-height: 90vh;
    overflow-y: auto;
    position: relative;
    box-shadow: var(--shadow-lg);
  }
  
  .modal-close-btn {
    position: absolute;
    top: 1rem;
    right: 1rem;
    background: transparent;
    border: none;
    cursor: pointer;
    color: var(--text-light);
  }
  
  /* --- Estilos de Formularios --- */
  .form-section {
    margin-bottom: 1.5rem;
    border-bottom: 1px solid var(--border-color);
    padding-bottom: 1.5rem;
  }
  .form-section:last-child {
    border-bottom: none;
    padding-bottom: 0;
  }
  
  .form-grid-2 {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1.5rem;
  }
  
  .form-group {
    margin-bottom: 1rem;
  }
  .form-group label {
    display: block;
    font-weight: 500;
    font-size: 0.9rem;
    margin-bottom: 0.5rem;
    display: flex;
    align-items: center;
    gap: 8px;
  }
  
  input[type="text"], input[type="number"], input[type="date"], textarea {
    width: 100%;
    padding: 0.75rem;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    font-size: 0.95rem;
    background-color: var(--bg-color);
  }
  
  textarea {
    font-family: var(--font-sans);
    resize: vertical;
  }
  
  .form-actions {
    display: flex;
    justify-content: flex-end;
    gap: 1rem;
    margin-top: 1.5rem;
  }
  
  /* --- Botones --- */
  .button-primary, .button-secondary {
    padding: 0.75rem 1.25rem;
    border: 2px solid transparent;
    border-radius: var(--radius-md);
    font-size: 0.95rem;
    font-weight: 600;
    cursor: pointer;
    transition: background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease;
    display: inline-flex;
    align-items: center;
    gap: 8px;
  }
  
  .button-primary {
    background-color: var(--color-primary-dark);
    color: white;
  }
  .button-primary:hover {
    background-color: var(--color-primary);
  }
  .button-primary:disabled {
    background-color: var(--text-light);
    cursor: not-allowed;
  }
  
  .button-secondary {
    background-color: transparent;
    color: var(--color-primary-dark);
    border-color: var(--color-primary-dark);
  }
  .button-secondary:hover {
    background-color: var(--color-primary-light);
  }
  .button-secondary.button-full {
    width: 100%;
    justify-content: center;
  }
  
  /* --- Select Personalizado --- */
  .custom-select-wrapper {
    position: relative;
  }
  .custom-select-wrapper select {
    width: 100%;
    padding: 0.75rem;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    font-size: 0.95rem;
    background-color: var(--bg-color);
    appearance: none; /* Quita la flecha nativa */
    -webkit-appearance: none;
    -moz-appearance: none;
    cursor: pointer;
  }
  .custom-select-wrapper svg {
    position: absolute;
    right: 1rem;
    top: 50%;
    transform: translateY(-50%);
    pointer-events: none;
    color: var(--text-light);
  }
  
  /* --- Modal de Alerta (Formulario Productor) --- */
  .sintomas-categorias {
    max-height: 250px;
    overflow-y: auto;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    padding: 1rem;
    background: var(--bg-color);
  }
  .sintomas-categorias h4 {
    font-size: 0.9rem;
    font-weight: 600;
    color: var(--color-primary-dark);
    margin-top: 1rem;
    margin-bottom: 0.5rem;
  }
  .sintomas-categorias h4:first-child {
    margin-top: 0;
  }
  
  .sintomas-checkbox-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 0.5rem;
  }
  .sintoma-checkbox {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.5rem;
    border-radius: var(--radius-sm);
    cursor: pointer;
    font-size: 0.9rem;
    transition: background-color 0.2s ease;
  }
  .sintoma-checkbox input {
    margin-right: 0.5rem;
  }
  .sintoma-checkbox:hover {
    background-color: var(--color-primary-light);
  }
  .sintoma-checkbox.checked {
    font-weight: 500;
    background-color: var(--color-primary-light);
  }
  
  /* --- Modal de Alerta (Detalles) --- */
  .alerta-modal-details {
    display: flex;
    gap: 2rem;
  }
  .alerta-modal-column {
    flex: 1;
  }
  .alerta-modal-column.gestion-tecnica {
    background-color: var(--bg-color);
    padding: 1.5rem;
    border-radius: var(--radius-md);
  }
  
  .detail-item {
    margin-bottom: 1rem;
  }
  .detail-item span {
    display: block;
    font-size: 0.85rem;
    color: var(--text-light);
    margin-bottom: 0.25rem;
  }
  .detail-item strong {
    font-size: 1rem;
    font-weight: 500;
  }
  .detail-item small {
    font-size: 0.9rem;
    color: var(--text-dark);
    display: inline-block;
    margin-right: 10px;
  }
  
  .sintomas-list {
    list-style: none;
    margin: 0;
    padding: 0;
  }
  .sintomas-list li {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 0.9rem;
    margin-bottom: 0.25rem;
  }
  .severidad-dot {
    font-size: 1.25rem;
    line-height: 1;
  }
  .severidad-alto { color: var(--color-danger); }
  .severidad-medio { color: var(--color-warning); }
  .severidad-bajo { color: var(--color-success); }
  
  .evidence-list {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin-top: 0.5rem;
  }
  .evidence-item {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 0.9rem;
    background-color: var(--border-color);
    padding: 0.25rem 0.75rem;
    border-radius: var(--radius-sm);
  }
  
  /* Sliders de Probabilidad */
  .slider-group {
    margin-bottom: 0.75rem;
  }
  .slider-group label {
    font-size: 0.9rem;
    color: var(--text-dark);
    margin-bottom: 0.25rem;
  }
  .slider-group input[type="range"] {
    width: 100%;
    cursor: pointer;
  }
  
  /* --- Notificación Toast --- */
  .toast-notification {
    position: fixed;
    top: 2rem;
    left: 50%;
    transform: translateX(-50%);
    background-color: var(--color-success);
    color: white;
    padding: 1rem 1.5rem;
    border-radius: var(--radius-md);
    box-shadow: var(--shadow-lg);
    z-index: 2000;
    display: flex;
    align-items: center;
    gap: 0.75rem;
    font-weight: 600;
    animation: fadeInDown 0.3s ease-out;
  }
  @keyframes fadeInDown {
    from { opacity: 0; transform: translate(-50%, -20px); }
    to { opacity: 1; transform: translate(-50%, 0); }
  }
  
  /* --- Módulo Bioseguridad (Ruta) --- */
  .ruta-progreso {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    position: relative;
    padding-bottom: 1rem;
    margin-bottom: 2rem;
  }
  .ruta-linea {
    position: absolute;
    top: 20px;
    left: 10%;
    right: 10%;
    height: 4px;
    background-color: var(--border-color);
    z-index: 1;
  }
  .ruta-etapa {
    display: flex;
    flex-direction: column;
    align-items: center;
    z-index: 2;
    width: 80px;
  }
  .ruta-nodo {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background-color: var(--bg-card);
    border: 4px solid var(--border-color);
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 600;
    color: var(--text-light);
    transition: all 0.3s ease;
  }
  .ruta-nodo.completed {
    background-color: var(--color-primary);
    border-color: var(--color-primary);
    color: white;
  }
  .ruta-nodo.active {
    border-color: var(--color-primary);
    color: var(--color-primary);
    transform: scale(1.1);
  }
  .ruta-label {
    margin-top: 0.5rem;
    font-size: 0.85rem;
    font-weight: 500;
    text-align: center;
    color: var(--text-light);
  }
  .ruta-etapa .active + .ruta-label {
    color: var(--text-dark);
  }
  
  .ruta-preguntas {
    margin-bottom: 2rem;
  }
  .ruta-pregunta-item {
    padding: 1rem 0;
    border-bottom: 1px solid var(--border-color);
  }
  .ruta-pregunta-item:last-child {
    border-bottom: none;
  }
  .ruta-pregunta-item p {
    font-size: 1rem;
    color: var(--text-dark);
    margin-bottom: 0.75rem;
  }
  
  .star-rating {
    display: flex;
    gap: 0.25rem;
  }
  .star-rating span {
    cursor: pointer;
    color: var(--border-color);
    transition: all 0.2s ease;
  }
  .star-rating span svg {
    fill: var(--border-color);
    stroke: none;
  }
  .star-rating span:hover {
    color: var(--color-secondary);
  }
  .star-rating span:hover svg {
    fill: var(--color-secondary);
    opacity: 0.5;
  }
  .star-rating span.star-filled {
    color: var(--color-secondary);
  }
  .star-rating span.star-filled svg {
    fill: var(--color-secondary);
  }
  
  .ruta-navegacion {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 1.5rem;
  }
  
  /* --- Módulo Clima --- */
  .clima-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1.5rem;
    text-align: center;
    margin-top: 1rem;
  }
  .clima-item {
    background-color: var(--bg-color);
    padding: 1.5rem;
    border-radius: var(--radius-md);
  }
  .clima-item svg {
    width: 32px;
    height: 32px;
    color: var(--color-primary);
    margin-bottom: 0.5rem;
  }
  .clima-item span {
    font-size: 1.5rem;
    font-weight: 600;
    display: block;
    margin-bottom: 0.25rem;
  }
  .clima-item small {
    font-size: 0.9rem;
    color: var(--text-light);
  }
  
  /* --- Módulo Tareas (Planes de Acción) --- */
  .tareas-layout {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1.5rem;
    align-items: start;
  }
  .tareas-columna h3 {
    padding-bottom: 1rem;
    border-bottom: 2px solid var(--border-color);
  }
  .tareas-feed {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    background: var(--bg-color);
    padding: 1rem;
    border-radius: var(--radius-md);
    min-height: 200px;
  }
  .tarea-card {
    background: var(--bg-card);
    padding: 1rem;
    border-radius: var(--radius-md);
    border: 1px solid var(--border-color);
    box-shadow: var(--shadow);
    border-left: 5px solid var(--color-warning);
  }
  .tarea-card h4 {
    font-size: 1rem;
    font-weight: 600;
    margin-bottom: 0.5rem;
  }
  .tarea-card small {
    display: block;
    font-size: 0.85rem;
    color: var(--text-light);
  }
  .tarea-card.resuelta {
    border-left-color: var(--color-success);
  }
  .tarea-card.resuelta h4 {
    text-decoration: line-through;
    color: var(--text-light);
  }
  
  /* --- Módulo Capacitación --- */
  .capacitacion-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 1.5rem;
  }
  .capacitacion-card {
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    padding: 1.5rem;
    display: flex;
    flex-direction: column;
  }
  .capacitacion-card h4 {
    font-size: 1.1rem;
    margin-bottom: 0.5rem;
  }
  .capacitacion-card p {
    font-size: 0.9rem;
    flex-grow: 1;
    margin-bottom: 1rem;
  }
  .capacitacion-card.asignada {
    border-color: var(--color-warning);
    background-color: #fffaf0;
  }
  .capacitacion-card.completada {
    background-color: var(--bg-color);
  }
  .capacitacion-card.completada h4 {
    color: var(--color-success);
    display: flex;
    align-items: center;
    gap: 8px;
  }
  
  /* --- Estilos para Impresión (Reporte Bioseguridad) --- */
  .print-report {
    display: none;
  }
  .print-only {
    display: none; /* Oculto por defecto */
  }
  
  @media print {
    body {
      background-color: #fff;
    }
    .app-container {
      display: block;
      height: auto;
      overflow: visible;
    }
    .sidebar, .main-content .header, .page-content > h2, .no-print {
      display: none !important;
    }
    .main-content {
      overflow: visible;
      padding: 0;
    }
    .page-content {
      padding: 0;
    }
    .print-report {
      display: block;
      padding: 1rem;
    }
    .print-only {
      display: block; /* Visible solo al imprimir */
    }
    .card, .reporte-bioseguridad {
      box-shadow: none;
      border: none;
      padding: 0;
      margin: 0;
    }
    .reporte-bioseguridad-total {
      display: flex;
      justify-content: space-between;
      border-bottom: 2px solid var(--border-color);
      padding-bottom: 1rem;
    }
    .reporte-total-score {
      border: 2px solid var(--color-primary-dark);
      padding: 1rem;
      border-radius: var(--radius-md);
    }
    .reporte-total-score strong {
      font-size: 2rem;
      color: var(--color-primary-dark);
    }
    .list-item-progress {
      page-break-inside: avoid;
    }
    .progress-bar {
      background-color: var(--color-primary-dark) !important;
      -webkit-print-color-adjust: exact !important; 
      color-adjust: exact !important;
    }
  }

  /* Vista de Reporte de Bioseguridad (Manager) */
  .reporte-bioseguridad {
    padding: 1.5rem;
  }
  .reporte-bioseguridad h2 {
    border-bottom: 1px solid var(--border-color);
    padding-bottom: 1rem;
  }
  .reporte-bioseguridad-total {
    display: flex;
    justify-content: space-between;
    align-items: center;
    background-color: var(--bg-color);
    padding: 1.5rem;
    border-radius: var(--radius-md);
    margin-bottom: 1.5rem;
  }
  .reporte-total-score span {
    display: block;
    font-size: 1rem;
    color: var(--text-light);
    margin-bottom: 0.25rem;
  }
  .reporte-total-score strong {
    font-size: 2.5rem;
    color: var(--color-primary-dark);
  }
  .reporte-total-score small {
    font-size: 0.9rem;
    color: var(--text-light);
    margin-left: 0.5rem;
  }
`;

// Insertar los estilos en el <head>
const styleSheet = document.createElement("style");
styleSheet.type = "text/css";
styleSheet.innerText = styles;
document.head.appendChild(styleSheet);
// --- (FIN) Estilos CSS ---

export default App;

