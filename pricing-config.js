/* Guitar Academy — formules d'abonnement (données publiques affichées dans l'appli)
 *
 * freeLessons : nombre de leçons gratuites (les premières du niveau 1).
 * price       : nombre (ex. 9.9) ou null tant que le tarif n'est pas fixé.
 * checkoutUrl : lien de paiement (ex. « Payment Link » Stripe) ou '' tant que le paiement n'est pas branché.
 *
 * Ne jamais mettre ici de clé secrète.
 */
window.GUITAR_ACADEMY_PRICING = Object.freeze({
  freeLessons: 3,
  currency: 'EUR',
  monthly: { price: 7.99, checkoutUrl: '' },
  yearly:  { price: 79.99, checkoutUrl: '' }
});
