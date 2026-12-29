# AresGalaxy

Windows builds and presentation page for **Ares Galaxy 2.6.0**.

This repository contains compiled binaries and the static presentation website only — **no source code**.

## Presentation page

**https://g0lum12.github.io/AresGalaxy/**

A self-contained static site (`index.html` + `assets/`): 19 languages, English by default, no external resources and no trackers.

## Downloads

| File | Description | Size |
| --- | --- | --- |
| [AresGalaxy-2.6.0-Setup.exe](AresGalaxy-2.6.0-Setup.exe) | Windows installer (signed) | 43,855,952 bytes |
| [AresGalaxy-2.6.0-Portable.zip](AresGalaxy-2.6.0-Portable.zip) | Portable build — extract and run `Ares.exe` | 63,834,914 bytes |
| [SHA256SUMS.txt](SHA256SUMS.txt) | SHA-256 checksums | — |

### SHA-256

```text
667D7E14BD376C3811B8FC92A5CBE610E00345B538387197EF34B1E1C4EF7F2A  AresGalaxy-2.6.0-Setup.exe
3C55373F5AD7A25EA8B2B0F3FB9722D8EAB8B947A1290DC40E3044DB707323C3  AresGalaxy-2.6.0-Portable.zip
```

Verify on Windows (PowerShell or Command Prompt):

```powershell
certutil -hashfile .\AresGalaxy-2.6.0-Setup.exe SHA256
```

Compare the printed hash with the value above (case-insensitive).

## Installation

- **Installer:** run `AresGalaxy-2.6.0-Setup.exe` and follow the wizard.
- **Portable:** extract `AresGalaxy-2.6.0-Portable.zip` to any folder and launch `Ares.exe`.

## Code signing

`Ares.exe`, `chatclient.exe`, `chatServer.exe`, `emoticonSelector.exe` and the installer are Authenticode-signed and timestamped. The signing certificate is a project certificate, not issued by a publicly trusted certificate authority, so Windows SmartScreen may display a warning.

## License

Ares Galaxy is free software distributed under the **GNU General Public License v2** — see [LICENSE.txt](LICENSE.txt).

Source code is not hosted in this repository.

## Legal notice

Respect the laws of your country and copyright. Only share and download files that you are legally allowed to share.
