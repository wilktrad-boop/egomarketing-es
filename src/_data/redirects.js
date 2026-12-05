// Anciennes URL du site d'agence (avant décembre 2026) → nouvelles pages.
// GitHub Pages ne gère pas les 301 : on publie des pages de redirection (meta refresh + canonical).
export default [
  { from: "/servicios/", to: "/guias/" },
  { from: "/servicios/seo/", to: "/guias/seo/" },
  { from: "/servicios/sem-google-ads/", to: "/guias/sem-google-ads/" },
  { from: "/servicios/redes-sociales/", to: "/guias/redes-sociales/" },
  { from: "/servicios/marketing-contenidos/", to: "/guias/marketing-contenidos/" },
  { from: "/servicios/diseno-web/", to: "/guias/diseno-web/" },
  { from: "/servicios/email-marketing/", to: "/guias/email-marketing/" },
  { from: "/tarifas/", to: "/guias/" }
];
