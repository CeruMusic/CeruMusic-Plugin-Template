# Third-Party Notices

This CeruMusic v3 plugin (`ceru.qq-account`) is licensed under the MIT License and includes clean-room protocol adapters and MIT-licensed cryptographic table definitions from the following open-source projects:

1. **apoint123/qrc-decoder** (MIT License)
   - Copyright (c) 2025 apoint123
   - Repository: https://github.com/apoint123/qrc-decoder
   - Used for QQ Music QRC non-standard 3DES S-box and permutation table specifications (`src/crypto/qrc.ts`).

2. **evesystem/qmc-audio-decrypt** (MIT License)
   - Repository: https://github.com/evesystem/qmc-audio-decrypt
   - Algorithm specification and TC-TEA / QMC2 Map / Segmented-RC4 test vectors referenced for `src/crypto/qmc2.ts`.

3. **@shiqianjiang/ceru-plugin-sdk & fflate** (MIT License)
   - Copyright (c) 2026 Ceru Music contributors & Arjun Barrett
   - Repository: https://github.com/CeruMusic/CeruMusic-Plugin-Cli

4. **Vue 3** (MIT License)
   - Copyright (c) 2018-present Yuxi (Evan) You
   - Repository: https://github.com/vuejs/core

5. **lucide-vue-next** (ISC License)
   - Copyright (c) 2020-present Lucide Contributors
   - Repository: https://github.com/lucide-icons/lucide

---

## 免责声明 (Disclaimer)

本插件仅用于访问、处理与播放你本人合法获取或拥有合法授权的音频与个人曲库（如本人账号购买、订阅或合法下载的音乐），目的是让这些内容能在你自己的设备上正常聆听与管理。

- 请勿用于绕过付费、批量抓取、传播他人作品或任何侵犯版权的用途。
- 实时流解密或处理的音频与歌词内容仍受原始版权及平台协议约束，不因传输或格式处理而改变。
- 使用者需自行承担合规使用责任；项目作者不对任何违规或滥用行为负责。

---

## MIT License

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
