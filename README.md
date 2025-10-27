# Next 15 + React Feature-Sliced Design Boilerplate

**Next.js 15 (App Router)** 와 **React 18** 기반의 프론트엔드 프로젝트 보일러플레이트입니다.  
대규모 서비스에서도 유지보수성과 확장성을 높이기 위해 **Feature-Sliced Design(FSD)** 아키텍처 패턴을 적용했습니다.

---

## 시작하기

```bash
pnpm install
pnpm dev
# 브라우저에서 http://localhost:3000 접속
```

- Node.js >= 18.17 이상 권장  
- `.env.local` 파일을 생성하고 API 주소를 설정합니다:

```bash
NEXT_PUBLIC_API_BASE=http://localhost:4000
```

---

## Feature-Sliced Design(FSD)란?

**FSD(Feature-Sliced Design)** 는 프론트엔드 애플리케이션을 **비즈니스 중심 구조(Business-Oriented Architecture)** 로 설계하는 패턴입니다.  
즉, 기술 단위(`components`, `hooks`, `services` 등)가 아니라 **기능(feature)** 과 **도메인(entity)** 을 중심으로 코드를 분리하여, 확장성과 독립성을 극대화합니다.

### 핵심 철학
1. **레이어 단위 분리 (Layers)**  
   프로젝트를 `app`, `pages`, `widgets`, `features`, `entities`, `shared` 같은 계층으로 나눕니다.  
   각 계층은 역할이 명확하며, 상위 계층은 하위 계층만 참조할 수 있습니다.
2. **도메인 단위 Slice 구성 (Slices)**  
   예: `features/user`, `entities/product` — 각 Slice는 독립적인 작은 모듈처럼 구성됩니다.
3. **내부 세분화 (Segments)**  
   각 Slice 내부는 `ui`, `model`, `api`, `lib`, `config` 등으로 나뉘며, 역할을 명확히 구분합니다.

---

## 폴더 구조 예시

```
src/
├── app/                # Next.js 라우팅 및 글로벌 부트스트랩 (App Router)
│   ├── layout.tsx
│   ├── page.tsx
│   └── (pages)/product/page.tsx
│
├── pages/              # FSD pages layer (비즈니스 뷰 컴포지션)
│   ├── HomePage/
│   │   ├── ui/IndexPage.tsx
│   │   └── index.ts
│   └── ProductPage/
│       ├── ui/ProductIndex.tsx
│       └── index.ts
│
├── widgets/            # 여러 feature/entity를 조합한 UI 블록
│   ├── ProductList/
│   │   ├── ui/ProductList.tsx
│   │   ├── model/useProductList.ts
│   │   └── index.ts
│   └── UserMenu/
│       ├── ui/UserMenu.tsx
│       └── index.ts
│
├── features/           # 사용자 행위 단위 (로그인, 장바구니 등)
│   ├── auth/
│   │   ├── ui/LoginForm.tsx
│   │   ├── model/useLogin.ts
│   │   └── index.ts
│   └── cart/
│       ├── ui/AddToCartButton.tsx
│       ├── model/useAddToCart.ts
│       └── index.ts
│
├── entities/           # 비즈니스 핵심 도메인 모델
│   ├── product/
│   │   ├── api/getProduct.ts
│   │   ├── model/types.ts
│   │   ├── ui/ProductCard.tsx
│   │   └── index.ts
│   └── user/
│       ├── api/getMe.ts
│       ├── model/types.ts
│       └── index.ts
│
└── shared/             # 재사용 가능한 기반 코드
    ├── ui/             # 공용 UI 컴포넌트
    │   ├── Button/Button.tsx
    │   └── Card/Card.tsx
    ├── lib/            # 유틸 함수, API 클라이언트
    │   ├── apiClient.ts
    │   ├── env.ts
    │   └── utils.ts
    ├── constants/      # 상수, Enum, 공통 설정
    │   └── routes.ts
    └── styles/         # 전역 스타일, CSS
        └── globals.css
```

---

## 레이어 의존성 규칙

| From | 허용 Import |
|------|-------------|
| app | pages, widgets, features, entities, shared |
| pages | widgets, features, entities, shared |
| widgets | features, entities, shared |
| features | entities, shared |
| entities | shared |
| shared | (없음) |

> `eslint-plugin-boundaries` 를 사용하여 위 규칙이 자동 검증됩니다.

---

## 주요 기술 스택

| 영역 | 기술 |
|------|------|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript 5 |
| UI | React 18 + Tailwind (옵션) |
| State Management | Zustand |
| Data Fetching | TanStack Query v5 |
| HTTP Client | Axios |
| Lint/Format | ESLint + Prettier + Boundaries Rules |

---

## 실행 예시

- `/` → 홈 페이지: `widgets/ProductList` 위젯을 활용하여 상품 목록 표시  
- `/product` → 상품 조회 페이지: `features/product` 훅을 통해 단일 상품 API 조회

> 샘플 엔드포인트:  
> `/products` → 목록, `/products/:id` → 단건 조회

---

## 확장 가이드

- `shared/ui` 에 공용 컴포넌트 추가 (Button, Modal 등)  
- `entities/` 에 새 도메인 모델 추가 (user, order 등)  
- `features/` 에 기능 추가 (login, search 등)  
- `widgets/` 에 페이지 단위 위젯 구성  
- `pages/` 에서 UI 조합 및 비즈니스 플로우 조립  

---

## 추천 확장 방향

- `processes/` 계층 추가 → 여러 feature 조합 플로우 관리  
- `cli` 추가 → Slice 자동 생성 스크립트 구현  
- Tailwind 또는 shadcn/ui 연동으로 UI 시스템 구축  
- SSR + React Server Components 활용 확장  

---

## 프로젝트 관리 팁

- **코드리뷰 시** import 경로 및 레이어 규칙 검증  
- **Slice 단위로 테스트** 구성 (entities → features → widgets)  
- **CI/CD** 에서 `pnpm check` 실행 → lint + typecheck 자동화  
- 팀 내 온보딩 문서로 이 README를 활용하세요.  

---

## 라이선스

MIT License (자유 수정/배포 가능)
