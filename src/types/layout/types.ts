export interface BaseLayoutProps {
  children: React.ReactNode;
  gap?: number | string;
  padding?: number | string;
  margin?: number | string;
  className?: string;
}

export type FlexDirection = 'row' | 'column' | 'row-reverse' | 'column-reverse';
export type FlexWrap = 'wrap' | 'nowrap' | 'wrap-reverse';
export type FlexAlign = 'start' | 'center' | 'end' | 'stretch' | 'baseline';
export type FlexJustify =
  | 'start'
  | 'center'
  | 'end'
  | 'between'
  | 'around'
  | 'evenly';

export interface FlexLayoutProps extends BaseLayoutProps {
  direction?: FlexDirection;
  wrap?: FlexWrap;
  align?: FlexAlign;
  justify?: FlexJustify;
  items?: number;
  spacing?: 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl';
}

export type GridTemplate = number | string;
export type GridFlow = 'row' | 'col' | 'dense' | 'row-dense' | 'col-dense';
export type GridAutoTrack = 'auto' | 'min' | 'max' | 'fr';

export interface GridLayoutProps extends BaseLayoutProps {
  cols?: GridTemplate;
  rows?: GridTemplate;
  areas?: string;
  flow?: GridFlow;
  autoCols?: GridAutoTrack;
  autoRows?: GridAutoTrack;
  items?: number;
  spacing?: 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl';
}

export interface SectionProps extends BaseLayoutProps {
  variant?: 'default' | 'card' | 'elevated' | 'outlined' | 'filled';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  rounded?: boolean;
  shadow?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
}
