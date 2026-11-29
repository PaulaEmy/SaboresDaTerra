import { StyleSheet } from 'react-native';

import { Fonts } from '@/constants/theme';

export const signupStyles = StyleSheet.create({
  content: {
    paddingHorizontal: 24,
    paddingTop: 24,
    gap: 14,
  },
  title: {
    color: '#20251F',
    fontFamily: Fonts.serif,
    fontSize: 36,
    lineHeight: 43,
  },
  subtitle: {
    color: '#74766E',
    fontFamily: Fonts.sans,
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 8,
  },
  form: {
    padding: 21,
    gap: 17,
    backgroundColor: '#FFFEFB',
    borderRadius: 25,
    borderWidth: 1,
    borderColor: '#EAE5DA',
    shadowColor: '#66705E',
    shadowOffset: { width: 0, height: 7 },
    shadowOpacity: 0.08,
    shadowRadius: 18,
    elevation: 3,
  },
});
