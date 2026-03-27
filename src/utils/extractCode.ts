/**
 * Extracts the M-Pesa transaction code from the message.
 * Rule: The code is ALWAYS the first block of uppercase letters/numbers at the beginning of the message.
 * Regex: /^[A-Z0-9]+/
 * @param message The full SMS message.
 * @returns The extracted code or an empty string if no match.
 */
export const extractCode = (message: string): string => {
  if (!message) return '';
  const match = message.trim().match(/^[A-Z0-9]+/);
  return match ? match[0] : '';
};
