import sql from 'mssql';
import { Result } from '../utils/Result.js';

const config: sql.config = {
    server: 'localhost',
    database: 'notes',
    driver: 'msnodesqlv8',
    options: {
        trustedConnection: true,
        encrypt: false,
        trustServerCertificate: true,
        instanceName: '', // Instancia por defecto
        useUTC: false
    },
    // Connection string directo como fallback
    //connectionString: 'Driver={SQL Server Native Client 11.0};Server=localhost;Database=notes;Trusted_Connection=yes;'
};


let pool: sql.ConnectionPool | null = null;

async function getPool(): Promise<sql.ConnectionPool> {
    if (pool && pool.connected) {
        return pool;
    }

    try {
        if (pool && !pool.connected) {
            await pool.close();
            pool = null;
        }

        // IMPORTANTE: Asegurar que se use msnodesqlv8
        pool = new sql.ConnectionPool(config);
        
        pool.on('connect', () => {
            console.log('✅ Connected to SQL Server with msnodesqlv8');
        });
        
        pool.on('close', () => {
            console.log('🔒 SQL Server connection closed');
        });
        
        pool.on('error', (err) => {
            console.error('❌ SQL Pool Error:', err);
            pool = null;
        });

        await pool.connect();
        return pool;

    } catch (err) {
        console.error('❌ Error connecting to SQL Server:', err);
        pool = null;
        throw err;
    }
}

export async function queryFirst<T>(query: string, params?: { [key: string]: any }): Promise<Result<T | null>> {
    try {
        const pool = await getPool();
        const request = pool.request();

        if (params) {
            for (const key in params) {
                request.input(key, params[key]);
            }
        }

        const result = await request.query(query);

        if (result.recordset.length === 0) return Result.fail('No records found');

        return Result.ok(result.recordset[0] as T);
    } catch (e) {
        return Result.fail((e as Error).message);
    }
}

export async function queryAll<T>(sqlQuery: string, params?: { [key: string]: any }): Promise<Result<T[]>> {
    try {
        const pool = await getPool();
        const request = pool.request();

        for (const key in params) {
            request.input(key, params[key]);
        }

        const result = await request.query<T>(sqlQuery);
        return Result.ok(result.recordset);
    } catch (err) {
        console.error('❌ Error en queryAll:', err);
        return Result.fail('Error en la consulta SQL');
    }
}

export async function closeConnection() {
    if (pool) {
        await pool.close();
        pool = null;
        console.log('🔌 Conexión a SQL cerrada');
    }
}