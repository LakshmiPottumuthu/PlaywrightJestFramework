/**
 * Converts a given string to Title Case.
 * Each word in the string will have its first letter capitalized and the rest in lowercase.
 *
 * @param input - The string to be converted.
 * @returns A new string in Title Case format.
 *
 * @example
 * toTitleCase("hello world"); // "Hello World"
 * toTitleCase("JAVA script"); // "Java Script"
 */
const toTitleCase = (input: string): string =>
    input
        .toLowerCase()
        .split(' ')
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');

export default toTitleCase;
