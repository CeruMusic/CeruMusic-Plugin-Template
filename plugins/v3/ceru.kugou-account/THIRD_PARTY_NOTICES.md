# Third-Party Notices & Protocol Acknowledgments

`ceru-kugou-account` (`ceru.kugou-account`) is a clean-room TypeScript + Vue 3 plugin distributed under the **MIT License**.

## Bundled Runtime Libraries

1. **`@shiqianjiang/ceru-plugin-sdk`** (`^3.2.0`) — CeruMusic Plugin v3 SDK.
2. **`fflate`** (`^0.8.2`, MIT License, Copyright (c) 2020 Arjun Barrett) — Zlib inflate/deflate decompression for KRC word-by-word lyrics and PNG fallback generation.
3. **`qrcode`** (`^1.5.4`, MIT License, Copyright (c) 2012 Ryan Day) — QR code PNG Data-URL rendering for KuGou App and WeChat scan-to-login challenges.

## Clean-Room Protocol Reference

- **[MakcRe/KuGouMusicApi](https://github.com/MakcRe/KuGouMusicApi)** (MIT License) — Consulted as an open-source protocol specification reference for KuGou Android / Web / Concept Edition request signing, KRC XOR-zlib lyric format, and cloud playlist/history field conventions. No upstream runtime code or binary from any GPL/proprietary project is bundled; all TypeScript modules in `src/` are written independently for the CeruMusic v3 sandbox (`ceru-js@1`).
