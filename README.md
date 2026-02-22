# React + TypeScript + Vite + Capacitor

Vite 기반의 React(TypeScript) 프로젝트에 Capacitor를 통합하여, **하나의 코드베이스**로 웹과 iOS/Android 앱을 동시에 개발하는 보일러플레이트입니다.

---

## 기술 스택

| 항목       | 버전 |
| ---------- | ---- |
| React      | 19   |
| TypeScript | 5.9  |
| Vite       | 7    |
| Capacitor  | 8    |

---

## 시작하기

```bash
# 의존성 설치
yarn install

# 웹 개발 서버 실행
yarn dev
```

---

## 스크립트

| 명령어          | 설명                                     |
| --------------- | ---------------------------------------- |
| `yarn dev`      | Vite 개발 서버 실행 (웹)                 |
| `yarn build`    | 프로덕션 빌드 (`dist/` 생성)             |
| `yarn cap:sync` | 빌드 결과물을 네이티브 프로젝트에 동기화 |
| `yarn cap:ios`  | Xcode 열기                               |
| `yarn cap:run`  | 빌드 → 동기화 → Xcode 실행 (한 번에)     |

---

## iOS 시뮬레이터 실행

```bash
yarn cap:run
```

1. Xcode가 자동으로 열립니다
2. 상단 툴바에서 시뮬레이터 선택 (예: iPhone 16)
3. **▶ Run** 또는 `Cmd + R`

---

## 개발 워크플로우

```
코드 수정
  → yarn build       # React → dist/
  → npx cap sync     # dist/ → ios/ or android/
  → 시뮬레이터/기기에서 확인
```

### Live Reload (선택)

빌드 없이 즉시 반영하려면 `capacitor.config.ts`의 `server.url`을 활성화하세요.

```ts
server: {
  url: 'http://[로컬 IP]:5173',
  cleartext: true,
}
```

---

## 프로젝트 구조

```
├── src/               # React 소스
│   ├── App.tsx
│   └── App.css
├── ios/               # Xcode 프로젝트 (cap add ios 생성)
├── dist/              # 빌드 결과물 (Capacitor가 참조)
├── capacitor.config.ts
└── vite.config.ts
```
