import { DATE_OF_BIRTH } from "@/util/constants"

/**
 * Calculates my age, accounting for whether the birthday has passed this year.
 */
export function calculateAge(now = new Date()) {
  let age = now.getFullYear() - DATE_OF_BIRTH.getFullYear()
  const monthDiff = now.getMonth() - DATE_OF_BIRTH.getMonth()
  if (monthDiff < 0 || (monthDiff === 0 && now.getDate() < DATE_OF_BIRTH.getDate())) age--
  return age
}
