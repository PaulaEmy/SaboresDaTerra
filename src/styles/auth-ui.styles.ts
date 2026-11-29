import { StyleSheet } from 'react-native';

import { Colors, Fonts } from '@/constants/theme';

export const authUiStyles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Colors.cream,
  },
  safeArea: {
    flex: 1,
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    width: '100%',
    maxWidth: 620,
    alignSelf: 'center',
    paddingBottom: 48,
  },
  header: {
    height: 74,
    paddingHorizontal: 24,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
  },
  backButton: {
    width: 42,
    height: 42,
    borderRadius: 15,
    backgroundColor: '#EBEEE5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backArrow: {
    color: '#1E1E1B',
    fontSize: 28,
    fontWeight: '300',
    lineHeight: 30,
    marginTop: -3,
  },
  headerTitle: {
    color: '#222720',
    fontFamily: Fonts.serif,
    fontSize: 20,
  },
  fieldGroup: {
    gap: 8,
  },
  label: {
    color: '#706C64',
    fontFamily: Fonts.sans,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
  input: {
    height: 56,
    borderRadius: 16,
    backgroundColor: '#FAF9F4',
    borderColor: '#E4E6DC',
    borderWidth: 1,
    paddingHorizontal: 16,
    color: '#24231F',
    fontFamily: Fonts.sans,
    fontSize: 15,
  },
  inputWrapper: {
    position: 'relative',
    justifyContent: 'center',
  },
  inputWithToggle: {
    paddingRight: 92,
  },
  passwordToggle: {
    position: 'absolute',
    right: 16,
    minHeight: 44,
    justifyContent: 'center',
  },
  passwordToggleText: {
    color: Colors.brandGreen,
    fontFamily: Fonts.sans,
    fontSize: 13,
    fontWeight: '700',
  },
  primaryButton: {
    height: 56,
    borderRadius: 17,
    backgroundColor: Colors.brandGreen,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButtonLabel: {
    color: Colors.cream,
    fontFamily: Fonts.sans,
    fontSize: 15,
    fontWeight: '700',
  },
  inlineLinkPressable: {
    alignSelf: 'center',
    paddingVertical: 7,
  },
  inlineLink: {
    color: Colors.clay,
    fontFamily: Fonts.sans,
    fontSize: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#E2B09C',
    paddingBottom: 3,
  },
  inlineLinkLight: {
    color: Colors.cream,
    borderBottomColor: Colors.cream,
  },
  pressed: {
    opacity: 0.8,
    transform: [{ scale: 0.99 }],
  },
});
