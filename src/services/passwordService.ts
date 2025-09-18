import bcrypt from 'bcrypt';
import { INTERNAL_ERROR_SERVER } from '../utils/constants.js';
import { Result } from '../utils/Result.js';

export class PasswordService {
    private saltRounds: number = 10;

    /**
   * Encrypts (hashes) a plain text password
   * @param {string} plainPassword - The plain text password to encrypt
   * @returns {Promise<string>} - The hashed password
   */
    async encrypt(plainPassword: string) : Promise<Result<string>> {
        try {
            if (!plainPassword || typeof plainPassword !== 'string') {
                throw new Error('Password must be a non-empty string');
            }

            const hashedPassword = await bcrypt.hash(plainPassword, this.saltRounds);

            return Result.ok(hashedPassword);
        } catch (error) {
            const message = error instanceof Error ? error.message : INTERNAL_ERROR_SERVER;

            return Result.fail(message);
        }
    }

    /**
     * Compares a plain text password with a hashed password
     * @param {string} plainPassword - The plain text password to verify
     * @param {string} hashedPassword - The hashed password to compare against
     * @returns {Promise<boolean>} - True if passwords match, false otherwise
     */
    async compare(plainPassword: string, hashedPassword: string) : Promise<boolean> {
        try {
            if (!plainPassword || !hashedPassword) {
                throw new Error('Both plain password and hashed password are required');
            }

            const isMatch = await bcrypt.compare(plainPassword, hashedPassword);
            
            return isMatch;
        } catch (error) {
            const message = error instanceof Error ? error.message : INTERNAL_ERROR_SERVER;

            return false;
        }
    }
}