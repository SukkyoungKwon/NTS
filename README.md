# NTS Design System

NTS Design System 프로젝트 - Figma Code Connect 설정

## 프로젝트 구조

```
NTS/
├── src/
│   ├── components/
│   │   ├── Button.tsx          # Button 컴포넌트
│   │   ├── Button.css          # Button 스타일
│   │   └── ButtonDanger.tsx    # Button Danger 컴포넌트
│   ├── App.tsx                 # 메인 앱 컴포넌트
│   └── main.tsx                # 진입점
├── .figma/
│   └── code-connect/
│       ├── Button.figma.tsx    # Button Code Connect 설정
│       └── ButtonDanger.figma.tsx  # ButtonDanger Code Connect 설정
└── package.json
```

## 컴포넌트

### Button
- **Variants**: Primary, Neutral, Subtle
- **States**: Default, Hover, Disabled
- **Sizes**: Medium, Small
- **Features**: Icon support (iconStart, iconEnd)

### ButtonDanger
- **Variants**: Primary, Subtle
- **States**: Default, Hover, Disabled
- **Sizes**: Medium, Small

## 개발 환경 설정

```bash
# 의존성 설치
npm install

# 개발 서버 실행
npm run dev

# 빌드
npm run build
```

## Figma Code Connect 연결

### 1. GitHub 리포지토리 연결

1. Figma Desktop 앱을 엽니다
2. Dev Mode로 전환합니다 (상단의 "Dev Mode" 버튼 클릭)
3. 오른쪽 패널에서 "Code Connect" 섹션을 찾습니다
4. "Connect repository" 또는 디렉토리 선택 화면에서
5. 프로젝트 루트 디렉토리(`NTS`)를 선택합니다
6. GitHub 리포지토리 `SukkyoungKwon/NTS`를 연결합니다

### 2. 컴포넌트 매핑 확인

1. Figma에서 Button 컴포넌트를 선택합니다
2. 오른쪽 패널의 "Code Connect" 섹션에서 자동으로 매핑된 컴포넌트를 확인할 수 있습니다
3. `.figma/code-connect/Button.figma.tsx` 파일이 자동으로 인식됩니다

### 3. Code Connect 파일 구조

- **Button**: `4185:3778` (기본), variants와 states에 따라 다른 node ID 매핑
- **ButtonDanger**: `185:852` (기본)

## 컴포넌트 사용법

```tsx
import Button from './components/Button';
import ButtonDanger from './components/ButtonDanger';

// Primary 버튼
<Button variant="Primary" state="Default" size="Medium" label="Click me" />

// Neutral 버튼
<Button variant="Neutral" state="Hover" size="Small" label="Button" />

// Subtle 버튼
<Button variant="Subtle" state="Default" size="Medium" label="Button" />

// Danger 버튼
<ButtonDanger variant="Primary" state="Default" size="Medium" label="Delete" />
```

## GitHub 리포지토리

- Repository: https://github.com/SukkyoungKwon/NTS
- Figma Design: https://www.figma.com/design/pNjnIZucX8Q682EJhGvyf5/NTS-Design-System

