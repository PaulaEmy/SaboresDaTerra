
import { StyleSheet } from 'react-native';

import { Colors, Fonts } from '@/constants/theme';

type ShoppingTheme = {
  text: string;
  background: string;
  backgroundElement: string;
  backgroundSelected: string;
  textSecondary: string;
  primary: string;
  border: string;
  buttonText: string;
  cream: string;
  clay: string;
  highContrast: boolean;
};

export const shoppingStyles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Colors.cream,
  },
  safeArea: {
    flex: 1,
  },
  header: {
    height: 74,
    paddingHorizontal: 22,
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
    lineHeight: 30,
    marginTop: -3,
  },
  title: {
    color: '#20251F',
    fontFamily: Fonts.serif,
    fontSize: 27,
  },
  listScroll: {
    flex: 1,
  },
  content: {
    width: '100%',
    maxWidth: 820,
    alignSelf: 'center',
    paddingHorizontal: 22,
    paddingTop: 20,
    paddingBottom: 32,
    gap: 15,
  },
  item: {
    minHeight: 68,
    paddingHorizontal: 16,
    paddingVertical: 11,
    backgroundColor: '#FFFEFB',
    borderColor: '#EAE5DA',
    borderWidth: 1,
    borderRadius: 21,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
    shadowColor: '#66705E',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 1,
  },
  checkbox: {
    width: 27,
    height: 27,
    borderRadius: 9,
    borderColor: '#D8DCCF',
    borderWidth: 1,
  },
  checkboxCompleted: {
    backgroundColor: Colors.brandGreen,
    borderColor: Colors.brandGreen,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxMark: {
    color: Colors.cream,
    fontSize: 17,
    fontWeight: '700',
  },
  itemText: {
    flex: 1,
    color: '#181816',
    fontFamily: Fonts.sans,
    fontSize: 16,
  },
  itemTextCompleted: {
    color: '#807A70',
    textDecorationLine: 'line-through',
  },
  remove: {
    color: '#807A70',
    fontSize: 24,
  },
  error: {
    color: '#A33228',
    fontFamily: Fonts.sans,
    fontSize: 14,
  },
  addRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  addInput: {
    flex: 1,
    height: 56,
    paddingHorizontal: 17,
    backgroundColor: '#FFFEFB',
    borderColor: '#E4E6DC',
    borderWidth: 1,
    borderRadius: 16,
    color: '#181816',
    fontFamily: Fonts.sans,
    fontSize: 15,
  },
  addButton: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: Colors.clay,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addIcon: {
    color: Colors.cream,
    fontSize: 32,
    fontWeight: '300',
  },
  exportButton: {
    height: 60,
    marginHorizontal: 22,
    marginTop: 10,
    marginBottom: 18,
    borderRadius: 18,
    backgroundColor: Colors.brandGreen,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 12,
  },
  exportIcon: {
    color: Colors.cream,
    fontSize: 22,
  },
  exportText: {
    color: Colors.cream,
    fontFamily: Fonts.sans,
    fontSize: 18,
    fontWeight: '700',
  },
});

export function createShoppingThemeStyles(theme: ShoppingTheme) {
  return {
    screen: {
      backgroundColor: theme.background,
    },
    backButton: {
      backgroundColor: theme.backgroundElement,
      borderWidth: 1,
      borderColor: theme.border,
    },
    backArrow: {
      color: theme.text,
    },
    title: {
      color: theme.text,
    },
    item: {
      backgroundColor: theme.backgroundElement,
      borderColor: theme.border,
      shadowOpacity: 0,
      elevation: 0,
    },
    checkbox: {
      borderColor: theme.border,
      backgroundColor: theme.background,
    },
    checkboxCompleted: {
      backgroundColor: theme.primary,
      borderColor: theme.primary,
    },
    checkboxMark: {
      color: theme.buttonText,
    },
    itemText: {
      color: theme.text,
    },
    itemTextCompleted: {
      color: theme.textSecondary,
    },
    remove: {
      color: theme.textSecondary,
    },
    error: {
      color: '#D94B43',
    },
    addInput: {
      backgroundColor: theme.backgroundElement,
      borderColor: theme.border,
      color: theme.text,
    },
    addButton: {
      backgroundColor: theme.primary,
    },
    addIcon: {
      color: theme.buttonText,
    },
    exportButton: {
      backgroundColor: theme.primary,
      borderWidth: theme.highContrast ? 1 : 0,
      borderColor: theme.border,
    },
    exportIcon: {
      color: theme.buttonText,
    },
    exportText: {
      color: theme.buttonText,
    },
  };
}
