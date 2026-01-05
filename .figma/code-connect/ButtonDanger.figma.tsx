import { CodeConnect } from '@figma/code-connect';
import ButtonDanger from '../../src/components/ButtonDanger';

/**
 * ButtonDanger 컴포넌트 - Figma 디자인과 연결
 * 
 * 이 파일은 Figma의 Button Danger 디자인을 코드의 ButtonDanger 컴포넌트와 연결합니다.
 */
export default CodeConnect.component(ButtonDanger, {
  figma: {
    componentKey: 'Button Danger',
    node: '185:852',
  },
  props: {
    variant: CodeConnect.variant('Primary', {
      Primary: { node: '185:865' },
      Subtle: { node: '185:949' },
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
  },
});

