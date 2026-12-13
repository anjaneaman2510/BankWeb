const fs = require("fs");
const path = require("path");

const rootDir = path.resolve(__dirname, "..");
const wwwDir = path.join(rootDir, "www");

fs.rmSync(wwwDir, { recursive: true, force: true });
fs.mkdirSync(wwwDir, { recursive: true });

const entries = fs.readdirSync(rootDir, { withFileTypes: true });
for (const entry of entries) {
  if (!entry.isFile()) continue;
  if (entry.name.endsWith(".html") || entry.name.endsWith(".js")) {
    fs.copyFileSync(
      path.join(rootDir, entry.name),
      path.join(wwwDir, entry.name)
    );
  }
}

const homePath = path.join(rootDir, "home.html");
const indexPath = path.join(wwwDir, "index.html");
if (fs.existsSync(homePath) && !fs.existsSync(indexPath)) {
  fs.copyFileSync(homePath, indexPath);
}

console.log("Web assets copied to www/");
