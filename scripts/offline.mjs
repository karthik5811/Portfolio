import { readFileSync, writeFileSync } from "node:fs";
const read = (path) => readFileSync("dist/" + path, "utf8");
const html = read("index.html")
  .replace(
    /<script .*?src="\/(.*?)"><\/script>/,
    (_, file) =>
      '<script type="module">' +
      read(file).replaceAll("</script", "<\\/script") +
      "</script>",
  )
  .replace(
    /<link .*?href="\/(.*?)">/,
    (_, file) => "<style>" + read(file) + "</style>",
  );
writeFileSync("Portfolio.html", html + "<!--" + read("OFL.txt") + "-->");
