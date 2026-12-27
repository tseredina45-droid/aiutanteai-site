import { sql } from '../index';
import { CreateLeadInput, Lead } from '../types';

/**
 * Создание новой заявки / лида в базе данных
 */
export async function createLead(data: CreateLeadInput): Promise<Lead | null> {
  if (!sql) {
    console.warn('Neon DB клиент не инициализирован (отсутствует DATABASE_URL)');
    return null;
  }

  const result = await sql`
    INSERT INTO leads (
      name,
      phone,
      email,
      message,
      source_url,
      utm_source,
      utm_medium,
      utm_campaign,
      ip_address,
      user_agent
    ) VALUES (
      ${data.name},
      ${data.phone},
      ${data.email || null},
      ${data.message || null},
      ${data.source_url || null},
      ${data.utm_source || null},
      ${data.utm_medium || null},
      ${data.utm_campaign || null},
      ${data.ip_address || null},
      ${data.user_agent || null}
    )
    RETURNING *;
  `;

  return (result[0] as unknown as Lead) || null;
}

/**
 * Получение последних заявок для панели управления
 */
export async function getRecentLeads(limit: number = 20): Promise<Lead[]> {
  if (!sql) return [];

  const result = await sql`
    SELECT * FROM leads
    ORDER BY created_at DESC
    LIMIT ${limit};
  `;

  return result as unknown as Lead[];
}
