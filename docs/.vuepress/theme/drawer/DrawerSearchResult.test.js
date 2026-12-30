import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const sfc = readFileSync(join(__dirname, "DrawerSearchResult.vue"), "utf8");
const marker = "// Function to highlight matching words";
const start = sfc.indexOf(marker);
const end = sfc.indexOf("</script>", start);
assert.ok(start !== -1 && end !== -1, "highlightMatchingWords block not found");

const highlightMatchingWords = new Function(
  `${sfc.slice(start, end)}\nreturn highlightMatchingWords;`
)();

describe("highlightMatchingWords", () => {
  it("highlights matching words case-insensitively", () => {
    assert.equal(
      highlightMatchingWords("CloudLinux OS documentation", "cloudlinux os"),
      "<mark>CloudLinux</mark> <mark>OS</mark> documentation"
    );
  });

  it("escapes regex metacharacters in the query without throwing", () => {
    assert.equal(
      highlightMatchingWords("Install c++ compiler", "c++"),
      "Install <mark>c++</mark> compiler"
    );
    assert.equal(
      highlightMatchingWords("Configure alt-php* packages", "alt-php*"),
      "Configure <mark>alt-php*</mark> packages"
    );
    assert.equal(
      highlightMatchingWords("Edit [mysqld] section", "[mysqld]"),
      "Edit <mark>[mysqld]</mark> section"
    );
    assert.equal(
      highlightMatchingWords("Call foo(bar) or $var", "foo(bar) $var"),
      "Call <mark>foo(bar)</mark> or <mark>$var</mark>"
    );
  });

  it("trims leading and trailing whitespace so empty alternations are not created", () => {
    assert.equal(
      highlightMatchingWords("CloudLinux OS", "  cloudlinux  "),
      "<mark>CloudLinux</mark> OS"
    );
    assert.equal(
      highlightMatchingWords("<p>CloudLinux</p>", "cloudlinux "),
      "<p><mark>CloudLinux</mark></p>"
    );
  });

  it("returns original text unchanged for empty, whitespace, or nullish inputs", () => {
    assert.equal(highlightMatchingWords("CloudLinux OS", ""), "CloudLinux OS");
    assert.equal(highlightMatchingWords("CloudLinux OS", "   "), "CloudLinux OS");
    assert.equal(highlightMatchingWords("", "cloudlinux"), "");
    assert.equal(highlightMatchingWords("CloudLinux OS", null), "CloudLinux OS");
  });
});
