# Windows 한국어 트레이 빌드

Git, uv, Python 3.14, Node.js 24 이상과 npm을 준비합니다. PowerShell에서 다음 명령을 실행하세요.

```powershell
git clone --branch korean-0.65.0 https://github.com/Ultorr/peach_ko.git
Set-Location peach_ko
uv sync --frozen --extra build
.\scripts\build_windows.ps1 -KoreanTray
```

빌드 스크립트가 프런트엔드 의존성을 설치하고 화면을 다시 빌드합니다. 결과물은 `dist\ko-tray\Peach`에 생성됩니다. **Peach.exe와 _internal 폴더, Peach-KO.cmd를 함께 유지하세요.** 새로 빌드하려면 이전 결과물을 옮기거나 `-OutputDirectory 'dist\ko-tray-2\Peach'`처럼 새 경로를 지정하세요.

이 옵션은 한국어 트레이용 폴더 빌드입니다. 전체 독립 설치 패키지에 포함되는 FFmpeg, untrunc, cloudflared와 얼굴 인식 모델은 별도로 준비해야 합니다. `-Standalone` 또는 `-Installer`와 함께 사용할 수 없습니다.

## 기존 라이브러리로 실행

1. 실행 중인 Peach를 종료하고 데이터 폴더 전체를 백업합니다. 기존 프로그램의 데이터 폴더는 빌드 출력 위치와 분리해 두세요.
2. `config.toml`과 `database\ledger.db`가 들어 있는 폴더를 확인합니다. 아래 예시의 경로를 실제 경로로 바꿔 실행하세요.

```powershell
.\dist\ko-tray\Peach\Peach-KO.cmd "D:\Media Library\peach-data-0.65.0-ko"
```

경로를 생략하면 `PEACH_DATA_ROOT` 환경변수, 실행 파일 폴더와 같은 상위 폴더에 있는 `peach-data-0.65.0-ko` 순으로 찾습니다. 설정이나 데이터베이스가 없으면 실행을 중단합니다. 처음 설치하는 경우에는 `Peach.exe`를 직접 열어 초기 설정을 먼저 완료하세요.

실행기는 기존 서버 주소와 포트, 인증 설정을 그대로 사용합니다. 로컬 전용이면 호스트가 `127.0.0.1`인지 확인하세요. 포트가 8911이면 [로컬 화면](http://127.0.0.1:8911/)에서 확인할 수 있습니다. 접속 토큰이 설정된 경우에는 인증이 유지됩니다.

## 바로가기와 트레이 확인

- Windows 바로가기의 대상에 `"D:\Apps\Peach\Peach-KO.cmd" "D:\Media Library\peach-data-0.65.0-ko"`처럼 두 경로를 각각 따옴표로 묶어 입력합니다. 아이콘은 같은 폴더의 `Peach.exe`를 선택합니다.
- 트레이 아이콘을 오른쪽 클릭해 메뉴가 열리는지 확인합니다. 숨김 영역에 있으면 작업표시줄의 알림 영역으로 끌어 놓습니다.
- 트레이에서 종료한 뒤 바로가기를 다시 실행합니다. 트레이와 서버는 설치 폴더의 `_internal`을 사용하므로 단일 파일 압축 해제에 쓰이던 `%TEMP%\_MEI...` 폴더가 필요하지 않습니다.
