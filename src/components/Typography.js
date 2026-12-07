import { StyleSheet, Text as NativeText, TextInput as NativeTextInput } from 'react-native';

const fontFamilies = {
  '100': 'BeVietnamPro_100Thin',
  '200': 'BeVietnamPro_200ExtraLight',
  '300': 'BeVietnamPro_300Light',
  '400': 'BeVietnamPro_400Regular',
  '500': 'BeVietnamPro_500Medium',
  '600': 'BeVietnamPro_600SemiBold',
  '700': 'BeVietnamPro_700Bold',
  '800': 'BeVietnamPro_800ExtraBold',
  '900': 'BeVietnamPro_900Black',
  normal: 'BeVietnamPro_400Regular',
  bold: 'BeVietnamPro_700Bold',
};

export function Text({ style, ...props }) {
  const flattened = StyleSheet.flatten(style) || {};
  const family = flattened.fontFamily || fontFamilies[flattened.fontWeight] || fontFamilies['400'];
  return <NativeText {...props} style={[style, { fontFamily: family }]} />;
}

export function TextInput({ style, ...props }) {
  return <NativeTextInput {...props} style={[style, { fontFamily: fontFamilies['400'] }]} />;
}
