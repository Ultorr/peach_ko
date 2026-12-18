# Windows에서 한국어판 빌드하기

Git, uv, Python 3.14, Node.js 24와 npm이 필요합니다. PowerShell에서 다음 명령을 실행하세요.

```powershell
git clone --branch korean-0.65.0 https://github.com/Ultorr/peach_ko.git
Set-Location peach_ko
uv sync --frozen --extra build
Push-Location frontend
npm ci
npm run build
Pop-Location
.\scripts\build_windows.ps1
```

기본 빌드는 `dist\Peach\Peach.exe`를 만듭니다. 별도 도구를 묶는 독립 설치 패키지에는 추가 빌드 단계가 필요합니다.

## 한국어 화면 확인

저장소 루트에서 새 데이터 폴더를 지정해 실행합니다. 기존 라이브러리와 분리하기 위해 비어 있는 경로와 사용하지 않는 포트를 선택하세요.

```powershell
$env:PEACH_LANGUAGE = 'ko'
$env:PEACH_DATA_ROOT = Join-Path $env:LOCALAPPDATA 'Peach-Korean-Preview'
.\dist\Peach\Peach.exe serve --setup --host 127.0.0.1 --port 8910 --no-mdns --no-ledger-sync
```

브라우저에서 [로컬 화면](http://127.0.0.1:8910/)을 열어 초기 설정을 진행합니다.
