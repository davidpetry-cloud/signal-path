# Third-party notices

Signal Path's own work is licensed as described in `LICENSE`. These third-party
parts keep their own licences.

## Fonts

Archivo and IBM Plex Mono, SIL Open Font License 1.1. The full texts are in
`fonts/OFL-archivo.txt` and `fonts/OFL-ibm-plex-mono.txt` and must travel with
the font files. The fonts must not be sold on their own.

## React and ReactDOM 18.3.1

MIT License, copyright (c) Facebook, Inc. and its affiliates. The licence texts
are in `vendor/react/LICENSE-react.txt` and `vendor/react/LICENSE-react-dom.txt`.

The two production files in `vendor/react/` are copied unchanged from the
`umd/` folders of the npm packages `react@18.3.1` and `react-dom@18.3.1`. The
package tarballs matched the checksums the npm registry publishes for them
(`sha512-wS+hAgJS...` for react, `sha512-5m4nQKp+...` for react-dom). They are
used only to run the component previews on the project's web page, are
self-hosted, and are pinned by `vendor/react/SHA256SUMS`, which the repository
checks verify.
