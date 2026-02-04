export function getUserInitial(user) {
  if (!user) return '?';
  if (user.nom && typeof user.nom === 'string' && user.nom.length > 0) {
    return user.nom.charAt(0).toUpperCase();
  }
  if (user.prenom && typeof user.prenom === 'string' && user.prenom.length > 0) {
    return user.prenom.charAt(0).toUpperCase();
  }
  return '?';
}