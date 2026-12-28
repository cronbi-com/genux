// Selection controls are the Ant Design components; GenUXProvider tokens and the shared styles own
// their paint, focus and 32/40/48 sizing, and the provider keeps `genux-select-popup` on every
// Select popup. Compositions import these names, never the library.
export {
  Checkbox as GenUXCheckbox,
  Radio as GenUXRadio,
  Select as GenUXSelect,
  Switch as GenUXSwitch,
} from 'antd';
export type {
  CheckboxProps as GenUXCheckboxProps,
  RadioProps as GenUXRadioProps,
  SelectProps as GenUXSelectProps,
  SwitchProps as GenUXSwitchProps,
} from 'antd';
