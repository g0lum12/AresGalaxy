# AresGalaxy

Windows builds and presentation page for **Ares Galaxy 2.6.0**.

This repository contains compiled binaries and the static presentation website only — **no source code**.

## Presentation page

**https://g0lum12.github.io/AresGalaxy/**

A self-contained static site (`index.html` + `assets/`): 19 languages, English by default, no external resources and no trackers.

## Downloads

| File | Description | Size |
| --- | --- | --- |
| [AresGalaxy-2.6.0-Setup.exe](AresGalaxy-2.6.0-Setup.exe) | Windows installer (signed) | 29,603,224 bytes |
| [AresGalaxy-2.6.0-Portable.zip](AresGalaxy-2.6.0-Portable.zip) | Portable build — extract and run `Ares.exe` | 41,752,285 bytes |
| [SHA256SUMS.txt](SHA256SUMS.txt) | SHA-256 checksums | — |

### SHA-256

```text
9345076BC3EC5E6A94E2DDA0723C1EFD76FCEDE84AE4F97D5AA8A13C7ACD03CC  AresGalaxy-2.6.0-Setup.exe
5E3E4AD2AF2472000EE88BD749AF609EE2A4C3DD968E9E52C026919FB9BBC957  AresGalaxy-2.6.0-Portable.zip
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
