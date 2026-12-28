/* Guitar Academy — formules d'abonnement (données publiques affichées dans l'appli)
 *
 * freeLessons : nombre de leçons gratuites (les premières du niveau 1).
 * price       : nombre (ex. 9.9) ou null tant que le tarif n'est pas fixé.
 * contactEmail : adresse affichée dans la page « À propos » (laisser '' pour ne rien afficher).
 * checkoutUrl : lien de paiement (ex. « Payment Link » Stripe) ou '' tant que le paiement n'est pas branché.
 *
 * Ne jamais mettre ici de clé secrète.
 */
window.GUITAR_ACADEMY_PRICING = Object.freeze({
  freeLessons: 5,
  currency: 'EUR',
  contactEmail: 'contact@riffoctav.com',
  monthly: { price: 8.99, checkoutUrl: '' },
  yearly:  { price: 89.90, checkoutUrl: '' }
});
