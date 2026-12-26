# Third-party notices

Signal Path's own work is licensed as described in `LICENSE`. These third-party
parts keep their own licenses.

## Fonts

Archivo and IBM Plex Mono, SIL Open Font License 1.1. The full texts are in
`fonts/OFL-archivo.txt` and `fonts/OFL-ibm-plex-mono.txt` and must travel with
the font files. The fonts must not be sold on their own.

## React and ReactDOM 18.3.1

MIT License, copyright (c) Facebook, Inc. and its affiliates. The license texts
are in `vendor/react/LICENSE-react.txt` and `vendor/react/LICENSE-react-dom.txt`.

The two production files in `vendor/react/` are copied unchanged from the
`umd/` folders of the npm packages `react@18.3.1` and `react-dom@18.3.1`. The
package tarballs matched the checksums the npm registry publishes for them
(`sha512-wS+hAgJS...` for react, `sha512-5m4nQKp+...` for react-dom). They are
used only to run the component previews on the project's web page, are
self-hosted, and are pinned by `vendor/react/SHA256SUMS`, which the repository
checks verify.

## Product names and source documents

The Library's mock-ups are based on Allen & Heath consoles. They are unofficial
and are not made or endorsed by Allen & Heath. Allen & Heath, Qu and MixWizard
belong to their owner and are used only to say which console a mock-up is based on.

No manual text, artwork, photo or logo is included. The documents the figures
come from are listed under References in `README.md`.
