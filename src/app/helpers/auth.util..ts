export function getUserType(): number | null {
  const userType = localStorage.getItem('userType');
  return userType ? Number(userType) : null;
}
