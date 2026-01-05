import { CodeConnect } from '@figma/code-connect';
import Button from '../../src/components/Button';

/**
 * Button 컴포넌트 - Figma 디자인과 연결
 * 
 * 이 파일은 Figma의 Button 디자인을 코드의 Button 컴포넌트와 연결합니다.
 * Figma에서 디자인을 선택하면 해당하는 코드 컴포넌트를 바로 확인할 수 있습니다.
 */
export default CodeConnect.component(Button, {
  figma: {
    componentKey: 'Button',
    node: '4185:3778',
  },
  props: {
    variant: CodeConnect.variant('Primary', {
      Primary: { node: '4185:3779' },
      Neutral: { node: '4185:3791' },
      Subtle: { node: '4185:3803' },
    }),
    state: CodeConnect.variant('Default', {
      Default: {},
      Hover: {},
      Disabled: {},
    }),
    size: CodeConnect.variant('Medium', {
      Medium: {},
      Small: {},
    }),
    label: CodeConnect.string('Button'),
    iconStart: CodeConnect.instance(null),
    iconEnd: CodeConnect.instance(null),
    hasIconStart: CodeConnect.boolean(false),
    hasIconEnd: CodeConnect.boolean(false),
  },
});

