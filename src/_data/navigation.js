export default {
  main: [
    { label: "Inicio", url: "/" },
    {
      label: "Servicios",
      url: "/servicios/",
      children: [
        { label: "SEO", url: "/servicios/seo/" },
        { label: "Google Ads", url: "/servicios/sem-google-ads/" },
        { label: "Redes Sociales", url: "/servicios/redes-sociales/" },
        { label: "Marketing de Contenidos", url: "/servicios/marketing-contenidos/" },
        { label: "Diseño Web", url: "/servicios/diseno-web/" },
        { label: "Email Marketing", url: "/servicios/email-marketing/" }
      ]
    },
    { label: "Herramientas", url: "/herramientas/" },
    { label: "Blog", url: "/blog/" },
    { label: "Nosotros", url: "/nosotros/" },
    { label: "Contacto", url: "/contacto/" }
  ]
};
