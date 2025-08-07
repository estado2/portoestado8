# 🚶‍♂️ 만보기 랭킹 대시보드

스크린샷을 참고하여 만든 만보기 서비스 랭킹 대시보드입니다. GitHub Pages로 배포되어 누구나 접속할 수 있습니다.

## ✨ 주요 기능

- 📊 **실시간 랭킹**: 누적 걸음수 기준 전체 랭킹
- 📈 **랭킹 변동**: 전일 대비 랭킹 변동 표시 (▲ 상승, ▼ 하락, - 유지)
- 🏆 **상위 랭킹**: 1-3위 특별 색상 표시 (금, 은, 동)
- 📱 **반응형 디자인**: 모바일, 태블릿, 데스크톱 최적화
- 🎬 **걸음 애니메이션**: walk_point_main.json 애니메이션 포함
- 🔄 **자동 업데이트**: 5분마다 자동으로 데이터 새로고침
- 🌐 **GitHub Pages 배포**: URL로 접속한 모든 사람이 볼 수 있음

## 🎨 디자인 특징

- 스크린샷을 참고한 그라데이션 배경
- 글래스모피즘 효과의 카드 디자인
- 만보기 앱 로고 활용
- 직관적인 랭킹 테이블
- 부드러운 애니메이션과 호버 효과

## 📋 대시보드 구성

### 📊 통계 카드
- **총 참여자**: 전체 참여자 수
- **총 걸음수**: 모든 참여자의 누적 걸음수 합계
- **평균 걸음수**: 참여자들의 평균 누적 걸음수

### 🏆 랭킹 테이블
- **순위**: 누적 걸음수 기준 순위 (1-3위 특별 색상)
- **변동**: 전일 대비 랭킹 변동 (▲ 상승, ▼ 하락, - 유지)
- **이름**: 참여자 이름
- **일간 걸음수**: 해당 일자의 걸음수
- **누적 걸음수**: 전체 누적 걸음수

## 🚀 GitHub Pages 배포 방법

### 1. GitHub 저장소 생성
1. GitHub에서 새 저장소 생성
2. 저장소 이름을 `username.github.io`로 설정 (username은 본인의 GitHub 사용자명)

### 2. 파일 업로드
다음 파일들을 저장소에 업로드:
```
├── index.html          # 메인 페이지
├── styles.css          # 스타일시트
├── script.js           # JavaScript 로직
├── assets/             # 에셋 폴더
│   ├── air_appicon_aos_1024.png  # 앱 로고
│   └── walk_point_main.json       # 걸음 애니메이션
└── README.md           # 사용법 설명
```

### 3. GitHub Pages 활성화
1. 저장소 Settings → Pages
2. Source를 "Deploy from a branch" 선택
3. Branch를 "main" 선택
4. Save 클릭

### 4. 접속 URL
배포 완료 후 다음 URL로 접속 가능:
```
https://username.github.io
```

## 🔧 Google Sheets 연동 설정

### 1. Google Cloud Console 설정
1. [Google Cloud Console](https://console.cloud.google.com/)에서 프로젝트 생성
2. **Google Sheets API** 활성화
3. **API 키** 생성
4. **Google Sheets** 생성 및 공유 설정

### 2. Google Sheets 구조

#### Raw Data 시트 (raw_data)
| 이름 | 일자 | 일간 걸음수 |
|------|------|-------------|
| 김철수 | 2024-08-06 | 12500 |
| 이영희 | 2024-08-06 | 11800 |
| ... | ... | ... |

### 3. 대시보드 설정
배포된 웹사이트에서 브라우저 개발자 도구 콘솔을 열고:
```javascript
setupGoogleSheets('YOUR_SHEET_ID', 'YOUR_API_KEY');
```

- `YOUR_SHEET_ID`: Google Sheets URL에서 추출
- `YOUR_API_KEY`: Google Cloud Console에서 생성한 API 키

## 📁 파일 구조

```
aircbt-walk/
├── index.html                    # 메인 페이지
├── styles.css                    # 스타일시트
├── script.js                     # JavaScript 로직
├── assets/                       # 에셋 폴더
│   ├── air_appicon_aos_1024.png # 앱 로고
│   └── walk_point_main.json      # 걸음 애니메이션
└── README.md                     # 사용법 설명
```

## 📊 데이터 기준일

- **기준일**: 전일자 (오늘이 8월 7일이면 8월 6일 데이터 표시)
- **업데이트**: 5분마다 자동 새로고침
- **수동 새로고침**: "🔄 데이터 새로고침" 버튼 클릭

## 🎯 샘플 데이터

Google Sheets 연동 전에는 샘플 데이터가 표시됩니다:

| 순위 | 이름 | 일간 걸음수 | 누적 걸음수 | 변동 |
|------|------|-------------|-------------|------|
| 1 | 김철수 | 12,500 | 87,500 | - |
| 2 | 이영희 | 11,800 | 82,600 | ▲ +1 |
| 3 | 박민수 | 11,200 | 78,400 | ▼ -1 |
| ... | ... | ... | ... | ... |

## 🔄 자동 업데이트 기능

- **주기적 확인**: 5분마다 새로운 데이터 확인
- **자동 처리**: 새로운 데이터 발견 시 자동으로 마트 데이터 생성
- **실시간 반영**: 처리된 데이터를 대시보드에 즉시 반영

## 📱 반응형 디자인

- **데스크톱**: 2열 그리드 레이아웃
- **태블릿**: 1열 레이아웃으로 자동 변경
- **모바일**: 최적화된 터치 인터페이스

## 🎨 애니메이션

- **걸음 애니메이션**: walk_point_main.json 파일 사용
- **로딩 효과**: 부드러운 전환 애니메이션
- **호버 효과**: 테이블 행 호버 시 확대 효과

## 🔧 커스터마이징

### 색상 변경
CSS 변수를 수정하여 색상을 변경할 수 있습니다:

```css
:root {
  --primary-color: #667eea;
  --secondary-color: #764ba2;
  --gold-color: #FFD700;
  --silver-color: #C0C0C0;
  --bronze-color: #CD7F32;
}
```

### 애니메이션 변경
다른 Lottie 애니메이션으로 변경:

```javascript
const animation = lottie.loadAnimation({
    container: document.getElementById('lottieContainer'),
    renderer: 'svg',
    loop: true,
    autoplay: true,
    path: 'your-animation.json' // 다른 애니메이션 파일
});
```

## 🌐 배포 후 확인사항

1. **URL 접속**: `https://username.github.io`로 접속
2. **반응형 테스트**: 모바일, 태블릿, 데스크톱에서 확인
3. **애니메이션 확인**: 걸음 애니메이션이 정상 재생되는지 확인
4. **샘플 데이터**: 랭킹 테이블에 샘플 데이터가 표시되는지 확인

## 📞 지원

문제가 발생하거나 추가 기능이 필요하시면 언제든지 문의해주세요! 🚀

## 📝 라이선스

이 프로젝트는 MIT 라이선스 하에 배포됩니다. 