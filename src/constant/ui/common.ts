// 크기 enum 정의
export enum CommonSize {
  SMALL = 'SMALL',
  MEDIUM = 'MEDIUM',
  LARGE = 'LARGE',
  XLARGE = 'XLARGE',
}

// 색상 variant enum 정의
export enum ColorVariant {
  PRIMARY = 'PRIMARY',
  SECONDARY = 'SECONDARY',
  SUCCESS = 'SUCCESS',
  WARNING = 'WARNING',
  ERROR = 'ERROR',
  INFO = 'INFO',
}
export type ColorShade =
  | 50
  | 100
  | 200
  | 300
  | 400
  | 500
  | 600
  | 700
  | 800
  | 900
  | 950;

// 메인 색상 프리셋
export const PRIMARY_COLORS = {
  blue: {
    50: '#eff6ff',
    100: '#dbeafe',
    200: '#bfdbfe',
    300: '#93c5fd',
    400: '#60a5fa',
    500: '#3b82f6', // 메인 블루
    600: '#2563eb',
    700: '#1d4ed8',
    800: '#1e40af',
    900: '#1e3a8a',
    950: '#172554',
  },
  purple: {
    50: '#faf5ff',
    100: '#f3e8ff',
    200: '#e9d5ff',
    300: '#d8b4fe',
    400: '#c084fc',
    500: '#a855f7', // 메인 퍼플
    600: '#9333ea',
    700: '#7c3aed',
    800: '#6b21a8',
    900: '#581c87',
    950: '#3b0764',
  },
  green: {
    50: '#f0fdf4',
    100: '#dcfce7',
    200: '#bbf7d0',
    300: '#86efac',
    400: '#4ade80',
    500: '#22c55e', // 메인 그린
    600: '#16a34a',
    700: '#15803d',
    800: '#166534',
    900: '#14532d',
    950: '#052e16',
  },
  red: {
    50: '#fef2f2',
    100: '#fee2e2',
    200: '#fecaca',
    300: '#fca5a5',
    400: '#f87171',
    500: '#ef4444', // 메인 레드
    600: '#dc2626',
    700: '#b91c1c',
    800: '#991b1b',
    900: '#7f1d1d',
    950: '#450a0a',
  },
  orange: {
    50: '#fff7ed',
    100: '#ffedd5',
    200: '#fed7aa',
    300: '#fdba74',
    400: '#fb923c',
    500: '#f97316', // 메인 오렌지
    600: '#ea580c',
    700: '#c2410c',
    800: '#9a3412',
    900: '#7c2d12',
    950: '#431407',
  },
  gray: {
    50: '#f9fafb',
    100: '#f3f4f6',
    200: '#e5e7eb',
    300: '#d1d5db',
    400: '#9ca3af',
    500: '#6b7280', // 메인 그레이
    600: '#4b5563',
    700: '#374151',
    800: '#1f2937',
    900: '#111827',
    950: '#030712',
  },
} as const;

// 시맨틱 색상 매핑
export const SEMANTIC_COLORS = {
  primary: PRIMARY_COLORS.blue,
  secondary: PRIMARY_COLORS.purple,
  success: PRIMARY_COLORS.green,
  warning: PRIMARY_COLORS.orange,
  error: PRIMARY_COLORS.red,
  info: PRIMARY_COLORS.blue,
  neutral: PRIMARY_COLORS.gray,
} as const;

// 컴포넌트별 색상 프리셋
export const COMPONENT_COLORS = {
  button: {
    primary: {
      bg: PRIMARY_COLORS.blue[500],
      hover: PRIMARY_COLORS.blue[600],
      active: PRIMARY_COLORS.blue[700],
      text: '#ffffff',
      border: PRIMARY_COLORS.blue[500],
    },
    secondary: {
      bg: PRIMARY_COLORS.gray[100],
      hover: PRIMARY_COLORS.gray[200],
      active: PRIMARY_COLORS.gray[300],
      text: PRIMARY_COLORS.gray[900],
      border: PRIMARY_COLORS.gray[300],
    },
    success: {
      bg: PRIMARY_COLORS.green[500],
      hover: PRIMARY_COLORS.green[600],
      active: PRIMARY_COLORS.green[700],
      text: '#ffffff',
      border: PRIMARY_COLORS.green[500],
    },
    warning: {
      bg: PRIMARY_COLORS.orange[500],
      hover: PRIMARY_COLORS.orange[600],
      active: PRIMARY_COLORS.orange[700],
      text: '#ffffff',
      border: PRIMARY_COLORS.orange[500],
    },
    error: {
      bg: PRIMARY_COLORS.red[500],
      hover: PRIMARY_COLORS.red[600],
      active: PRIMARY_COLORS.red[700],
      text: '#ffffff',
      border: PRIMARY_COLORS.red[500],
    },
  },
  input: {
    default: {
      bg: '#ffffff',
      border: PRIMARY_COLORS.gray[300],
      focus: PRIMARY_COLORS.blue[500],
      text: PRIMARY_COLORS.gray[900],
      placeholder: PRIMARY_COLORS.gray[400],
    },
    error: {
      bg: '#ffffff',
      border: PRIMARY_COLORS.red[500],
      focus: PRIMARY_COLORS.red[500],
      text: PRIMARY_COLORS.gray[900],
      placeholder: PRIMARY_COLORS.gray[400],
    },
    disabled: {
      bg: PRIMARY_COLORS.gray[100],
      border: PRIMARY_COLORS.gray[300],
      text: PRIMARY_COLORS.gray[400],
      placeholder: PRIMARY_COLORS.gray[400],
    },
  },
  select: {
    default: {
      bg: '#ffffff',
      border: PRIMARY_COLORS.gray[300],
      hover: PRIMARY_COLORS.gray[400],
      focus: PRIMARY_COLORS.blue[500],
      text: PRIMARY_COLORS.gray[900],
      placeholder: PRIMARY_COLORS.gray[500],
    },
    dropdown: {
      bg: '#ffffff',
      border: PRIMARY_COLORS.gray[300],
      shadow:
        '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
    },
    option: {
      default: {
        bg: 'transparent',
        text: PRIMARY_COLORS.gray[900],
        hover: PRIMARY_COLORS.gray[100],
      },
      selected: {
        bg: PRIMARY_COLORS.purple[600],
        text: '#ffffff',
      },
      disabled: {
        bg: 'transparent',
        text: PRIMARY_COLORS.gray[400],
        opacity: '0.5',
      },
    },
  },
  alert: {
    success: {
      bg: PRIMARY_COLORS.green[50],
      border: PRIMARY_COLORS.green[200],
      text: PRIMARY_COLORS.green[800],
      icon: PRIMARY_COLORS.green[500],
    },
    warning: {
      bg: PRIMARY_COLORS.orange[50],
      border: PRIMARY_COLORS.orange[200],
      text: PRIMARY_COLORS.orange[800],
      icon: PRIMARY_COLORS.orange[500],
    },
    error: {
      bg: PRIMARY_COLORS.red[50],
      border: PRIMARY_COLORS.red[200],
      text: PRIMARY_COLORS.red[800],
      icon: PRIMARY_COLORS.red[500],
    },
    info: {
      bg: PRIMARY_COLORS.blue[50],
      border: PRIMARY_COLORS.blue[200],
      text: PRIMARY_COLORS.blue[800],
      icon: PRIMARY_COLORS.blue[500],
    },
  },
} as const;

// 다크 모드 색상 프리셋
export const DARK_MODE_COLORS = {
  background: {
    primary: PRIMARY_COLORS.gray[900],
    secondary: PRIMARY_COLORS.gray[800],
    tertiary: PRIMARY_COLORS.gray[700],
  },
  text: {
    primary: PRIMARY_COLORS.gray[100],
    secondary: PRIMARY_COLORS.gray[300],
    tertiary: PRIMARY_COLORS.gray[400],
  },
  border: {
    primary: PRIMARY_COLORS.gray[600],
    secondary: PRIMARY_COLORS.gray[700],
  },
  input: {
    bg: PRIMARY_COLORS.gray[800],
    border: PRIMARY_COLORS.gray[600],
    focus: PRIMARY_COLORS.blue[500],
    text: PRIMARY_COLORS.gray[100],
    placeholder: PRIMARY_COLORS.gray[400],
  },
  select: {
    bg: PRIMARY_COLORS.gray[800],
    border: PRIMARY_COLORS.gray[600],
    hover: PRIMARY_COLORS.gray[500],
    focus: PRIMARY_COLORS.blue[500],
    text: PRIMARY_COLORS.gray[100],
    placeholder: PRIMARY_COLORS.gray[400],
    dropdown: {
      bg: PRIMARY_COLORS.gray[800],
      border: PRIMARY_COLORS.gray[600],
    },
    option: {
      default: {
        bg: 'transparent',
        text: PRIMARY_COLORS.gray[100],
        hover: PRIMARY_COLORS.gray[700],
      },
      selected: {
        bg: PRIMARY_COLORS.purple[600],
        text: '#ffffff',
      },
      disabled: {
        bg: 'transparent',
        text: PRIMARY_COLORS.gray[400],
        opacity: '0.5',
      },
    },
  },
} as const;

// 그라데이션 프리셋
export const GRADIENT_PRESETS = {
  primary: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  sunset: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
  ocean: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
  forest: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
  fire: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
  purple: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
  dark: 'linear-gradient(135deg, #2c3e50 0%, #34495e 100%)',
} as const;

// 그림자 프리셋
export const SHADOW_PRESETS = {
  sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
  base: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
  md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
  lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
  xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
  '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
  inner: 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.06)',
} as const;

// 유틸리티 함수들
export const getColorValue = (
  color: keyof typeof PRIMARY_COLORS,
  shade: ColorShade
) => {
  return PRIMARY_COLORS[color][shade];
};

export const getSemanticColor = (variant: ColorVariant, shade: ColorShade) => {
  const variantMap = {
    [ColorVariant.PRIMARY]: 'primary',
    [ColorVariant.SECONDARY]: 'secondary',
    [ColorVariant.SUCCESS]: 'success',
    [ColorVariant.WARNING]: 'warning',
    [ColorVariant.ERROR]: 'error',
    [ColorVariant.INFO]: 'info',
  } as const;

  return SEMANTIC_COLORS[variantMap[variant]][shade];
};

export const getComponentColor = (
  component: keyof typeof COMPONENT_COLORS,
  variant: string,
  state: string
) => {
  return COMPONENT_COLORS[component][
    variant as keyof (typeof COMPONENT_COLORS)[typeof component]
  ][
    state as keyof (typeof COMPONENT_COLORS)[typeof component][keyof (typeof COMPONENT_COLORS)[typeof component]]
  ];
};
