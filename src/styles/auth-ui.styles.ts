
import { StyleSheet } from 'react-native';

import { Fonts } from '@/constants/theme';

export const authUiStyles = StyleSheet.create({
  screen: {
    flex: 1,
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
    width: 44,
    height: 44,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },

  backArrow: {
    fontSize: 28,
    fontWeight: '300',
    lineHeight: 30,
    marginTop: -3,
  },

  headerTitle: {
    fontFamily: Fonts.serif,
    fontSize: 20,
  },

  fieldGroup: {
    gap: 8,
  },

  label: {
    fontFamily: Fonts.sans,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.2,
  },

  input: {
    minHeight: 56,
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 0,
    fontFamily: Fonts.sans,
    fontSize: 15,
    backgroundColor: 'transparent',
    includeFontPadding: false,
    textAlignVertical: 'center',
  },

  inputWrapper: {
    position: 'relative',
    justifyContent: 'center',
    borderRadius: 16,
    overflow: 'hidden',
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
    fontFamily: Fonts.sans,
    fontSize: 13,
    fontWeight: '700',
  },

  primaryButton: {
    minHeight: 56,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
  },

  primaryButtonLabel: {
    fontFamily: Fonts.sans,
    fontSize: 15,
    fontWeight: '700',
  },

  inlineLinkPressable: {
    alignSelf: 'center',
    paddingVertical: 7,
    minHeight: 44,
    justifyContent: 'center',
  },

  inlineLink: {
    fontFamily: Fonts.sans,
    fontSize: 14,
    borderBottomWidth: 1,
    paddingBottom: 3,
  },

  inlineLinkLight: {
    borderBottomWidth: 1,
  },

  pressed: {
    opacity: 0.8,
    transform: [{ scale: 0.99 }],
  },
});
