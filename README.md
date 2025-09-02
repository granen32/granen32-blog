# 개인 블로그

Next.js, TypeScript, Tailwind CSS를 사용하여 만든 개인 블로그입니다.

## 🚀 기술 스택

- **Frontend**: Next.js 14, React 19, TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Data Fetching**: React Query (TanStack Query)
- **Editor**: Toast UI Editor
- **Deployment**: Vercel

## ✨ 주요 기능

- 📝 마크다운 에디터 (Toast UI Editor)
- 🔄 CRUD 기능 (Create, Read, Update, Delete)
- 🏷️ 태그 시스템
- 📱 반응형 디자인
- 🎨 모던한 UI/UX
- ⚡ 빠른 페이지 로딩

## 🏗️ 프로젝트 구조

```
src/
├── app/                 # Next.js App Router
│   ├── admin/          # 관리자 페이지
│   ├── blog/           # 블로그 페이지
│   ├── about/          # 소개 페이지
│   ├── craft/          # 프로젝트 페이지
│   └── layout.tsx      # 루트 레이아웃
├── components/          # 재사용 가능한 컴포넌트
│   ├── Sidebar.tsx     # 사이드바
│   ├── PostEditor.tsx  # 포스트 에디터
│   └── PostList.tsx    # 포스트 목록
├── store/              # Zustand 스토어
├── types/              # TypeScript 타입 정의
└── lib/                # 유틸리티 함수
```

## 🚀 시작하기

### 1. 의존성 설치

```bash
npm install
```

### 2. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 확인하세요.

### 3. 빌드

```bash
npm run build
```

### 4. 프로덕션 실행

```bash
npm start
```

## 📝 사용법

### 블로그 포스트 작성

1. `/admin` 페이지로 이동
2. "새 포스트 작성" 버튼 클릭
3. 제목, 태그, 내용 입력
4. Toast UI 에디터로 마크다운 작성
5. 발행 상태 설정 후 저장

### 포스트 관리

- 포스트 목록에서 수정/삭제 가능
- 발행/임시저장 상태 관리
- 태그 기반 분류

## 🌐 배포

### Vercel 배포

1. [Vercel](https://vercel.com)에 로그인
2. GitHub 저장소 연결
3. 자동 배포 설정
4. 커스텀 도메인 설정 (선택사항)

### 환경 변수

`.env.local` 파일을 생성하고 필요한 환경 변수를 설정하세요:

```env
NEXT_PUBLIC_SITE_URL=your-site-url
```

## 🎨 커스터마이징

### 테마 변경

`tailwind.config.ts`에서 색상과 폰트를 수정할 수 있습니다.

### 컴포넌트 수정

`src/components/` 디렉토리의 컴포넌트를 수정하여 원하는 디자인으로 변경하세요.

## 📱 반응형 디자인

- 모바일: 320px+
- 태블릿: 768px+
- 데스크톱: 1024px+

## 🔧 개발 도구

- **ESLint**: 코드 품질 관리
- **Prettier**: 코드 포맷팅
- **TypeScript**: 타입 안정성

## 📄 라이선스

MIT License

## 🤝 기여하기

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📞 연락처

프로젝트에 대한 질문이나 제안사항이 있으시면 이슈를 생성해주세요.

---

**개발자의 기록과 생각을 담은 개인 블로그** 🚀
