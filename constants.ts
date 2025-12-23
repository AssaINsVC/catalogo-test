
import { Product } from './types';

export const WHATSAPP_NUMBER = '51912863164'; 
export const STORE_NAME = "AR TECHNOLOGY STORE";

/**
 * TU NUEVO LINK DE PUBLICACIÓN (Convertido a CSV)
 * El link que pasaste: https://docs.google.com/spreadsheets/d/e/2PACX-1vRlAdf-ZG4v12IlQ5ZDA8-ip_CtNpQxSu0DGn8Y4DFtC5gkT0NqXmIvpSLRkx8LwIiL3rYigjh_-O13/pubhtml
 * El link que necesita el código:
 */
export const GOOGLE_SHEET_CSV_URL = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vRlAdf-ZG4v12IlQ5ZDA8-ip_CtNpQxSu0DGn8Y4DFtC5gkT0NqXmIvpSLRkx8LwIiL3rYigjh_-O13/pub?output=csv';

export const GOOGLE_SCRIPT_URL = '';
export const ADMIN_USER = 'admin';
export const ADMIN_PASS = 'admin123';

export const STORE_ADDRESS = "Jirón Libertad 1737, Rioja, San Martin";
export const MAPS_URL = "https://www.google.com/maps/search/?api=1&query=Jiron+Libertad+1737+Rioja+San+Martin";

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'loading',
    name: 'Conectando con Inventario...',
    description: 'Estamos sincronizando los productos desde tu Google Sheets...',
    price: 0,
    category: 'Cargando',
    imageUrl: 'https://images.unsplash.com/photo-1584433144859-1fc3ab84a9ec?q=80&w=1000',
    images: []
  }
];
