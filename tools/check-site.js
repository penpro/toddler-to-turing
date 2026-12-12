/* Publish guard: every file index.html loads must actually ship.

   Why this exists: GitHub Pages runs every repo through Jekyll unless the repo
   root holds a `.nojekyll` file, and Jekyll silently drops any path with a
   segment that starts with "_". That removed js/questions/_registry.js (and the
   other three _registry.js files) from the live site: TOC.addQuestions was never
   defined, every question file threw, and the app opened with no questions.
   Opening index.html locally or serving it with nginx never shows the fault.

   Usage (from the repo root):
     node tools/check-site.js          static check of this checkout (run before every push)
     node tools/check-site.js <url>    also fetch every asset from the published site
                                       e.g. https://penpro.github.io/toddler-to-turing/
   Exits 1 on any failure. */
var fs = require("fs"), path = require("path"), cp = require("child_process");

var ROOT = path.join(__dirname, "..");
var failures = [];
function fail(msg) { failures.push(msg); console.error("FAIL: " + msg); }
function ok(msg) { console.log("ok  : " + msg); }

// Local assets index.html loads (script src + stylesheet/icon href), in page order.
function assetsOf(html) {
  var out = [], re = /<(script|link)\b[^>]*?\b(src|href)\s*=\s*["']([^"']+)["']/gi, m;
  while ((m = re.exec(html))) {
    var u = m[3];
    if (/^(https?:)?\/\//i.test(u) || /^(data|mailto|javascript):/i.test(u) || u.charAt(0) === "#") continue;
    out.push(u.split("#")[0].split("?")[0]);
  }
  return out.filter(function (u, i, a) { return u && a.indexOf(u) === i; });
}
function hasUnderscoreSegment(p) { return p.split("/").some(function (s) { return s.charAt(0) === "_"; }); }

// ---- static checks ----
var html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
var assets = assetsOf(html);
var missing = assets.filter(function (a) { return !fs.existsSync(path.join(ROOT, decodeURIComponent(a))); });
if (missing.length) missing.forEach(function (a) { fail("index.html loads " + a + " but it is not in the checkout"); });
else ok("all " + assets.length + " local assets referenced by index.html exist");

// What Pages publishes is what git tracks; fall back to index.html's assets outside a git checkout.
var shipped = assets;
try { shipped = cp.execSync("git ls-files", { cwd: ROOT, encoding: "utf8" }).split("\n").filter(Boolean); } catch (e) {}
var underscored = shipped.filter(hasUnderscoreSegment);
var tracked = shipped.indexOf(".nojekyll") !== -1 || (shipped === assets && fs.existsSync(path.join(ROOT, ".nojekyll")));
if (underscored.length && !tracked) {
  fail(".nojekyll is missing (or not tracked by git) but these paths start with \"_\" and GitHub Pages' Jekyll build will drop them: " +
       underscored.slice(0, 6).join(", ") + (underscored.length > 6 ? ", ..." : ""));
} else if (underscored.length) {
  ok(".nojekyll is tracked by git, so the " + underscored.length + " \"_\" paths will publish");
}

// ---- live check (optional) ----
var base = process.argv[2];
if (!base) return finish();
if (!/\/$/.test(base)) base += "/";

(async function () {
  var page;
  try { page = await fetch(base, { cache: "no-store" }); } catch (e) { fail("cannot reach " + base + ": " + e.message); return finish(); }
  if (page.status !== 200) { fail(base + " returned HTTP " + page.status); return finish(); }
  var live = assetsOf(await page.text());
  var bad = 0;
  for (var i = 0; i < live.length; i++) {
    var url = new URL(live[i], base).href, res;
    try { res = await fetch(url, { cache: "no-store" }); } catch (e) { fail(url + ": " + e.message); bad++; continue; }
    var type = res.headers.get("content-type") || "";
    // A 404 page or SPA fallback comes back as HTML; a script or stylesheet never should.
    if (res.status !== 200) { fail(url + " -> HTTP " + res.status); bad++; }
    else if (/\.(js|css)$/i.test(live[i]) && /text\/html/i.test(type)) { fail(url + " -> served as " + type); bad++; }
  }
  if (!bad) ok("all " + live.length + " assets load from " + base);
  finish();
})();

function finish() {
  if (failures.length) { console.error("\n" + failures.length + " problem(s). Do not publish until this passes."); process.exitCode = 1; }
  else console.log("\nSite check passed.");
}
