import { StyleSheet } from 'react-native';

import { Colors, Fonts } from '@/constants/theme';

export const confirmationStyles = StyleSheet.create({
  content: {
    width: '100%',
    maxWidth: 520,
    alignItems: 'center',
    alignSelf: 'center',
    paddingHorizontal: 28,
    paddingTop: 48,
    paddingBottom: 36,
  },
  iconBox: {
    width: 96,
    height: 96,
    borderRadius: 30,
    backgroundColor: '#E9EFE5',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 28,
  },
  icon: {
    color: Colors.brandGreen,
    fontSize: 35,
  },
  title: {
    color: '#20251F',
    fontFamily: Fonts.serif,
    fontSize: 33,
    lineHeight: 40,
    textAlign: 'center',
    marginBottom: 14,
  },
  description: {
    color: '#74766E',
    fontFamily: Fonts.sans,
    fontSize: 15,
    lineHeight: 22,
    textAlign: 'center',
  },
  actions: {
    alignSelf: 'stretch',
    gap: 14,
    marginTop: 32,
  },
});
