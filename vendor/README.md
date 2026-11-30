# Vendored design tokens

`icodenet-icode-design-tokens-0.2.0.tgz` is `npm pack` of IcodeNet/icode-design-tokens at the commit in `TOKENS_COMMIT` (b661aa8, tokens PR #3; repin to main after it merges). The tokens repository is private, so CI installs this tarball and needs no secrets.

It is replaced by the private GitHub Packages package once that is set up: change the one `@icodenet/icode-design-tokens` line in `package.json`. Imports use the package name, so no source file changes.

Refresh from another commit with `npm run tokens:vendor -- <full commit sha>`.
