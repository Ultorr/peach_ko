# Peach 0.65.0 한국어 수정판 r2

[Peach v0.65.0](https://github.com/peach-mitao/peach/releases/tag/v0.65.0)을 기반으로 만든 비공식 한국어판입니다. 2026년 12월 19일에 한국어 화면과 일괄 평점 기능을 수정했습니다. 이 브랜치에서는 소스 코드와 빌드 안내를 제공합니다.

**Windows 트레이 실행**은 [한국어 빌드 안내](docs/BUILD_KO.md)에 따라 `-KoreanTray`로 빌드한 뒤 `Peach-KO.cmd`를 사용하세요. 트레이에서 Peach를 열고 종료할 수 있습니다. 실행에 필요한 파일은 설치 폴더에 유지하므로 시작할 때마다 임시 폴더에 압축을 풀지 않습니다.

- [변경 내역](KOREAN_CHANGES.md) · [Windows 빌드 방법](docs/BUILD_KO.md)
- [라이선스 안내](LOCALIZATION_LICENSE.md) · [AGPL 전문](LICENSE)
- [이전 한국어판 0.46.1](https://github.com/Ultorr/peach_ko/tree/korean-0.46.1)

한국어 Windows에서는 시스템 언어를 자동으로 인식합니다. 다른 언어로 표시되면 설정에서 화면 언어를 한국어로 선택하세요. 이전 버전의 데이터를 사용할 경우 먼저 Peach를 종료하고 데이터 폴더 전체를 백업하세요.

---

<p align="center"><img src="resources/peach-logo-128.png" alt="Peach" width="88"></p>

# Peach

A local-first video metadata scraper and media manager.

[Website](https://peach.video) · [Download](#download-and-use) · [Live demo](https://demo.peach.video) · [Documentation](#documentation) · [Telegram channel](https://t.me/peach_mitao) · [简体中文](README.zh-CN.md)

[![Release](https://img.shields.io/github/v/release/peach-mitao/peach?include_prereleases&sort=semver&label=release&logo=github)](https://github.com/peach-mitao/peach/releases)
[![CI pipelines](https://img.shields.io/github/actions/workflow/status/peach-mitao/peach/test.yml?branch=master&label=CI&logo=githubactions&logoColor=white)](https://github.com/peach-mitao/peach/actions/workflows/test.yml)
[![License](https://img.shields.io/badge/license-AGPL--3.0--or--later-blue?logo=gnu&logoColor=white)](LICENSE)
[![Translation status](https://hosted.weblate.org/widget/peach/svg-badge.svg)](https://hosted.weblate.org/engage/peach/)
[![Windows x64](https://img.shields.io/badge/Windows-x64-0078D4)](docs/deploy/INSTALL_WINDOWS.md)
[![macOS DMG](https://img.shields.io/badge/macOS-DMG-555555?logo=apple&logoColor=white)](docs/deploy/INSTALL_MACOS.md)
[![Age restrictions](https://img.shields.io/badge/age-18%2B-555555)](#license)

## Screenshots

[![Video library with search, filters and posters](https://peach.video/assets/screenshots/home-wide-20261118-2-en-1280.webp)](https://peach.video/assets/screenshots/home-wide-20261118-2-en.png)

Movie demo data; see [asset credits and licenses](https://peach.video/en/credits/).

<details>
<summary>More screenshots</summary>

**People and works**

[![Charlie Chaplin's profile and films](https://peach.video/assets/screenshots/profile-wide-20261118-2-en-1280.webp)](https://peach.video/assets/screenshots/profile-wide-20261118-2-en.png)

**Creator updates**

[![Creator follows and new works](https://peach.video/assets/screenshots/follow-wide-20261118-2-en-1280.webp)](https://peach.video/assets/screenshots/follow-wide-20261118-2-en.png)

**Library statistics**

[![Library, storage and viewing statistics](https://peach.video/assets/screenshots/stats-wide-20261118-2-en-1280.webp)](https://peach.video/assets/screenshots/stats-wide-20261118-2-en.png)

**Player**

[![Big Buck Bunny player](https://peach.video/assets/screenshots/play-wide-20261118-2-en-1280.webp)](https://peach.video/assets/screenshots/play-wide-20261118-2-en.png)

</details>

## Features

- **Metadata scraping**: recognize video codes, read NFO files and fill titles, performers, studios and covers from multiple sources while keeping your edits.
- **Local and cloud libraries**: browse local drives, SMB, mounted cloud storage and PikPak libraries together, or browse by folder to search, rename and move files.
- **Playback and history**: web and external players, subtitles, playback speed, rotation, resume, picture-in-picture and timeline previews.
- **Follows and discovery**: track performer and creator updates, discover titles and manage a want list.
- **Cloud and local download**: search by video code or submit a magnet link to 115, PikPak or qBittorrent, then organize completed downloads into your library.
- **Library management**: create performers, studios, series and tags and file videos under them in bulk; manage duplicates, versions and parts; permanently delete videos by performer while keeping profiles and photos. Metadata and watch history are stored locally.
- **AI Assistant**: connect your own AI service account (Claude, OpenAI, DeepSeek, OpenCode or a compatible endpoint) to search your library in natural language, translate titles and descriptions, get tag suggestions to confirm, and ask how to use Peach in the same chat.
- **Task center**: pause, resume or cancel local background tasks and view their CPU, GPU and download activity where available.

## Download and use

| Method | Get started |
| --- | --- |
| Windows x64 | [Installer](https://github.com/peach-mitao/peach/releases/download/v0.64.0/Peach-0.64.0-windows-x64-setup.exe) · [Portable](https://github.com/peach-mitao/peach/releases/download/v0.64.0/Peach-0.64.0-windows-x64.zip) |
| macOS | [Apple Silicon / ARM64](https://github.com/peach-mitao/peach/releases/download/v0.64.0/Peach-0.64.0-macos-arm64.dmg) · [Intel / x86_64](https://github.com/peach-mitao/peach/releases/download/v0.64.0/Peach-0.64.0-macos-x86_64.dmg) |
| Docker / NAS | [Deployment guide](docs/deploy/DOCKER.md) |
| Source | [Setup instructions](docs/deploy/INSTALL_SOURCE.md); requires Git, uv and Python 3.14+ |

Choose your media folders after installation, then scan to start browsing and playing. Windows test packages lack code signing. macOS test packages use ad-hoc signatures and lack Apple notarization. Verify the download before opening it. See the [Windows guide](docs/deploy/INSTALL_WINDOWS.md) and [macOS guide](docs/deploy/INSTALL_MACOS.md).

## Documentation

- [Help guide](https://peach.video/en/help/) covers installation, network access, storage, cloud drives, and troubleshooting.
- The [documentation map](docs/README.md) lists every document in the repository by reader.
- [Everyday use and maintenance](docs/deploy/OPERATIONS.md) covers first-time setup, scanning, playback, backups, and upgrades. The [configuration reference](docs/deploy/CONFIGURATION.md) and [network access](docs/deploy/NETWORK_ACCESS.md) describe settings and ways to reach Peach.
- [Supported sources](docs/guide/SOURCES.md), [local downloads](docs/guide/LOCAL_DOWNLOAD.md), [AI Assistant](docs/guide/AI.md), and [external players](docs/guide/EXTERNAL_PLAYERS.md) cover individual features.
- [Troubleshooting](docs/guide/TROUBLESHOOTING.md) and [diagnostics and data sharing](docs/guide/DIAGNOSTICS.md) explain what to do when something goes wrong and what to collect for a report. See the [changelog](CHANGELOG.md) for version changes.

Development: [Contributing](CONTRIBUTING.md) · [Getting started with development](docs/dev/DEVELOPING.md) · [Testing](docs/dev/TESTING.md)

## Reporting problems

[Report a bug or suggest a feature](https://github.com/peach-mitao/peach/issues/new/choose) with your version, steps and error message. Use demo data in public screenshots and redact private information; do not upload videos or databases. Report vulnerabilities privately through the [security policy](SECURITY.md).

## Translation

Peach is translated on [Hosted Weblate](https://hosted.weblate.org/engage/peach/). The current English is an AI draft, so suggestions and votes are welcome. See [Contributing](CONTRIBUTING.md#translation) for the details.

## Related projects

Peach works directly with these projects:

- [amane](https://github.com/sqzw-x/amane): scrapes studio and mirror sites, running as a separate subprocess
- [Gfriends](https://github.com/gfriends/gfriends): performer avatar candidates
- [CloudDrive2](https://www.clouddrive2.com/): cloud drive mounts and cloud downloads

Peach also learned from similar projects such as [MDCx](https://github.com/sqzw-x/mdcx), [Javinizer-Go](https://github.com/javinizer/javinizer-go), [MetaTube](https://github.com/metatube-community/metatube-sdk-go) and [OpenAver](https://github.com/slive777/OpenAver). Thanks to their authors. See the [third-party notices](THIRD_PARTY_NOTICES.md) for every third-party component, referenced project and license.

## Star History

<a href="https://github.com/peach-mitao/peach/tree/star-history">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/peach-mitao/peach/star-history/star-history-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/peach-mitao/peach/star-history/star-history-light.svg">
    <img alt="Peach cumulative stars, linear scale" src="https://raw.githubusercontent.com/peach-mitao/peach/star-history/star-history-light.svg">
  </picture>
</a>

## License

[AGPL-3.0-or-later](LICENSE) · Copyright (C) 2026 The Peach contributors. Third-party components retain their own licenses. Use of the Peach name and logo follows the [name and logo policy](docs/TRADEMARKS.md).

Manage only media you own or are authorized to use, subject to laws, copyright and source-platform access, age and regional restrictions. Peach does not provide video resources or access to paid content.
