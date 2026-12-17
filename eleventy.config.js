export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("src/assets");
  eleventyConfig.addPassthroughCopy("src/CNAME");
  // Fichiers de vérification des plateformes de liens, servis à la racine
  eleventyConfig.addPassthroughCopy({ "src/verif": "/" });
  eleventyConfig.addPassthroughCopy({ "src/favicons": "/" });

  eleventyConfig.addFilter("fechaLegible", (dateObj) => {
    return new Date(dateObj).toLocaleDateString("es-ES", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  });

  eleventyConfig.addFilter("isoDate", (dateObj) => {
    return new Date(dateObj).toISOString().split("T")[0];
  });

  eleventyConfig.addFilter("absoluteUrl", (url, base) => {
    try {
      return new URL(url, base).href;
    } catch {
      return base + url;
    }
  });

  eleventyConfig.addFilter("startsWith", (str, prefix) => {
    return typeof str === "string" && str.startsWith(prefix);
  });

  eleventyConfig.addFilter("split", (str, separator) => {
    return typeof str === "string" ? str.split(separator) : [];
  });

  eleventyConfig.addFilter("slice", (arr, start, end) => {
    if (!Array.isArray(arr)) return [];
    return end !== undefined ? arr.slice(start, end) : arr.slice(start);
  });

  eleventyConfig.addFilter("capitalize", (str) => {
    if (typeof str !== "string") return str;
    return str.charAt(0).toUpperCase() + str.slice(1);
  });

  eleventyConfig.addFilter("year", () => {
    return new Date().getFullYear();
  });

  eleventyConfig.addFilter("rejectUrl", (arr, url) => {
    if (!Array.isArray(arr)) return [];
    return arr.filter((p) => p.url !== url);
  });

  eleventyConfig.addCollection("guias", (api) =>
    api
      .getFilteredByGlob("src/guias/*.md")
      .sort((a, b) => (a.data.order || 99) - (b.data.order || 99))
  );

  eleventyConfig.addCollection("herramientas", (api) =>
    api
      .getFilteredByGlob("src/herramientas/*.njk")
      .filter((p) => p.url !== "/herramientas/")
  );

  eleventyConfig.addCollection("posts", (api) =>
    api
      .getFilteredByGlob("src/blog/posts/*.md")
      .sort((a, b) => b.date - a.date)
  );

  return {
    dir: {
      input: "src",
      output: "_site",
      includes: "_includes",
      data: "_data",
    },
    templateFormats: ["njk", "md"],
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
}
