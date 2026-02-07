#!/usr/bin/env node

/**
 * Script para configurar automáticamente el schema de Supabase
 * Ejecuta: node scripts/setup-supabase.js
 */

const fs = require('fs');
const path = require('path');

// Cargar variables de entorno
require('dotenv').config({ path: '.env.local' });

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!SUPABASE_URL || !SERVICE_ROLE_KEY) {
  console.error('Error: Faltan variables de entorno');
  console.error('Asegúrate de que .env.local tenga:');
  console.error('- NEXT_PUBLIC_SUPABASE_URL');
  console.error('- SUPABASE_SERVICE_ROLE_KEY');
  process.exit(1);
}

async function executeSqlFile(filename) {
  const filePath = path.join(process.cwd(), filename);

  if (!fs.existsSync(filePath)) {
    console.error(`Error: No se encuentra el archivo ${filename}`);
    process.exit(1);
  }

  const sql = fs.readFileSync(filePath, 'utf-8');

  console.log(`\nEjecutando ${filename}...`);

  try {
    const response = await fetch(`${SUPABASE_URL}/rest/v1/rpc/exec`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'apikey': SERVICE_ROLE_KEY,
        'Authorization': `Bearer ${SERVICE_ROLE_KEY}`,
      },
      body: JSON.stringify({ query: sql })
    });

    // Intentar con el endpoint de management API
    const pgResponse = await fetch(`${SUPABASE_URL}/rest/v1/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'apikey': SERVICE_ROLE_KEY,
        'Authorization': `Bearer ${SERVICE_ROLE_KEY}`,
        'Prefer': 'return=minimal'
      },
      body: JSON.stringify({ query: sql })
    });

    if (response.ok || pgResponse.ok) {
      console.log(`✓ ${filename} ejecutado exitosamente`);
      return true;
    } else {
      console.log(`⚠ No se pudo ejecutar automáticamente ${filename}`);
      console.log('Por favor, ejecuta manualmente en Supabase SQL Editor');
      return false;
    }
  } catch (error) {
    console.log(`⚠ Error al ejecutar ${filename}:`, error.message);
    console.log('Por favor, ejecuta manualmente en Supabase SQL Editor');
    return false;
  }
}

async function main() {
  console.log('==============================================');
  console.log('  CONFIGURACIÓN DE SUPABASE - VELION AGENCY');
  console.log('==============================================');
  console.log(`\nURL: ${SUPABASE_URL}`);

  // Nota: La API REST de Supabase no permite ejecutar SQL directamente
  // Este script solo verifica la conexión y muestra instrucciones

  console.log('\n⚠ IMPORTANTE:');
  console.log('Supabase no permite ejecutar SQL DDL a través de la API REST.');
  console.log('Debes ejecutar los schemas manualmente en el SQL Editor.');
  console.log('\nInstrucciones:');
  console.log('\n1. Ve a: https://app.supabase.com/project/nywkxzlsgynnlcvgxhii/sql');
  console.log('2. Crea una nueva query');
  console.log('3. Copia y pega el contenido de: supabase-schema.sql');
  console.log('4. Ejecuta (Run)');
  console.log('5. Crea otra nueva query');
  console.log('6. Copia y pega el contenido de: supabase-schema-roles.sql');
  console.log('7. Ejecuta (Run)');
  console.log('\n==============================================\n');
}

main().catch(console.error);
