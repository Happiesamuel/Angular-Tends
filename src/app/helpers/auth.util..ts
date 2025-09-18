export function getUserType(): number | null {
  // const userType = localStorage.getItem('userType');
  const userType = 1;
  return userType ? Number(userType) : null;
}
