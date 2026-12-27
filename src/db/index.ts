import { neon, Pool } from '@neondatabase/serverless';

const connectionString = process.env.DATABASE_URL;

/**
 * Инициализация легковесного HTTP SQL-клиента для быстрых однократных запросов
 */
export const sql = connectionString ? neon(connectionString) : null;

/**
 * Инициализация пула соединений WebSocket для транзакций и пакетных операций
 */
export const pool = connectionString ? new Pool({ connectionString }) : null;

/**
 * Проверка доступности подключения к базе данных
 */
export async function checkDbConnection(): Promise<{ ok: boolean; message: string }> {
  if (!process.env.DATABASE_URL || !sql) {
    return {
      ok: false,
      message: 'DATABASE_URL не настроена в переменных окружения',
    };
  }

  try {
    const result = await sql`SELECT NOW() as current_time`;
    return {
      ok: true,
      message: `Подключение успешно: ${result[0]?.current_time}`,
    };
  } catch (error) {
    return {
      ok: false,
      message: `Ошибка подключения к Neon DB: ${error instanceof Error ? error.message : String(error)}`,
    };
  }
}
