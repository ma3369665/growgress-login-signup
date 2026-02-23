/**
 * Checks whether a given birth date represents an age of 18 years or older.
 *
 * @param {string} dateString - Birth date in ISO format (YYYY-MM-DD), e.g. "2000-02-27"
 * @returns {boolean} - Returns true if age is 18 or above, otherwise false.
 *
 * How it works:
 * 1. Calculates the difference between the current year and birth year.
 * 2. Adjusts the age if the birthday hasn't occurred yet this year.
 * 3. Returns true if the final calculated age is >= 18.
 */
export function isAbove18(dateString) {
    const birthDate = new Date(dateString);
    const today = new Date();
  
    let age = today.getFullYear() - birthDate.getFullYear();
  
    const monthDifference = today.getMonth() - birthDate.getMonth();
  
    // If birthday hasn't happened yet this year, subtract 1 from age
    if (
      monthDifference < 0 ||
      (monthDifference === 0 && today.getDate() < birthDate.getDate())
    ) {
      age--;
    }
  
    return age >= 18;
  }