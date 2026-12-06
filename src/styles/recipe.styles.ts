
import { StyleSheet } from 'react-native';

import { Colors, Fonts } from '@/constants/theme';
import type { useTheme } from '@/hooks/use-theme';

type RecipeTheme = ReturnType<typeof useTheme>;

export const recipeStyles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.cream },
  safeArea: { flex: 1 },
  scrollContent: { paddingBottom: 40 },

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
  headerTitle: {
    flex: 1,
    color: '#20251F',
    fontFamily: Fonts.serif,
    fontSize: 20,
  },
  headerSave: {
    width: 44,
    height: 44,
    borderRadius: 15,
    backgroundColor: '#EBEEE5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerSaveIcon: {
    color: Colors.brandGreen,
    fontSize: 25,
  },

  hero: {
    height: 300,
    margin: 22,
    borderRadius: 30,
    backgroundColor: '#EAE5D8',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  heroImage: {
    width: '100%',
    height: '100%',
    borderRadius: 30,
  },
  heroIcon: {
    color: '#C8C2B3',
    fontSize: 72,
  },

  content: {
    width: '100%',
    maxWidth: 900,
    alignSelf: 'center',
    paddingHorizontal: 24,
  },
  title: {
    color: '#20251F',
    fontFamily: Fonts.serif,
    fontSize: 34,
    lineHeight: 40,
  },
  meta: {
    color: '#756F65',
    fontFamily: Fonts.sans,
    fontSize: 14,
    marginTop: 9,
  },
  offlineNotice: {
    color: Colors.clay,
    fontFamily: Fonts.sans,
    fontSize: 13,
    lineHeight: 19,
    marginTop: 8,
  },
  restrictionNotice: {
    color: '#A33228',
    fontFamily: Fonts.sans,
    fontSize: 13,
    lineHeight: 19,
    marginTop: 10,
  },
  recipeTags: {
    color: Colors.brandGreen,
    fontFamily: Fonts.sans,
    fontSize: 14,
    marginTop: 10,
  },
  description: {
    color: '#45413B',
    fontFamily: Fonts.sans,
    fontSize: 15,
    lineHeight: 23,
    marginTop: 25,
  },
  errorText: {
    color: '#A33228',
    fontFamily: Fonts.sans,
    fontSize: 14,
    lineHeight: 20,
    marginTop: 12,
  },

  stats: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 14,
    marginTop: 24,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  stat: {
    color: '#756F65',
    fontFamily: Fonts.sans,
    fontSize: 14,
  },

  nutritionCard: {
    marginTop: 18,
    padding: 17,
    borderRadius: 19,
    backgroundColor: '#F1EADB',
  },
  nutritionTitle: {
    color: Colors.brandGreen,
    fontFamily: Fonts.sans,
    fontSize: 14,
    fontWeight: '700',
  },
  nutritionValues: {
    color: '#45413B',
    fontFamily: Fonts.sans,
    fontSize: 14,
    lineHeight: 21,
    marginTop: 8,
  },
  nutritionDisclaimer: {
    color: '#756F65',
    fontFamily: Fonts.sans,
    fontSize: 12,
    lineHeight: 17,
    marginTop: 7,
  },

  tabs: {
    height: 56,
    borderRadius: 18,
    backgroundColor: '#EBEEE5',
    flexDirection: 'row',
    padding: 4,
    marginTop: 25,
    marginBottom: 22,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 15,
  },
  activeTab: {
    backgroundColor: '#FFFEFB',
    shadowColor: '#66705E',
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 2,
  },
  tabText: {
    color: '#756F65',
    fontFamily: Fonts.sans,
    fontSize: 16,
    fontWeight: '600',
  },
  activeTabText: {
    color: Colors.brandGreen,
  },
  tabContent: {
    gap: 12,
  },

  mediaActions: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 4,
  },
  mediaAction: {
    flex: 1,
    minHeight: 52,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 12,
  },
  audioAction: {
    backgroundColor: Colors.brandGreen,
  },
  videoAction: {
    backgroundColor: Colors.clay,
  },
  mediaActionText: {
    color: Colors.cream,
    fontFamily: Fonts.sans,
    fontSize: 14,
    fontWeight: '700',
  },
  mediaPlayer: {
    width: '100%',
    aspectRatio: 16 / 9,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#181816',
    marginBottom: 8,
  },

  ingredientRow: {
    minHeight: 62,
    paddingHorizontal: 17,
    borderRadius: 19,
    backgroundColor: '#FFFEFB',
    borderColor: '#EAE5DA',
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  ingredientCopy: {
    flex: 1,
  },
  seasonality: {
    color: Colors.brandGreen,
    fontFamily: Fonts.sans,
    fontSize: 11,
    fontWeight: '700',
    marginTop: 2,
  },
  seasonalityOffSeason: {
    color: '#756F65',
  },
  addAllButton: {
    minHeight: 54,
    borderRadius: 17,
    backgroundColor: Colors.brandGreen,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 18,
    marginBottom: 4,
  },
  addAllText: {
    color: Colors.cream,
    fontFamily: Fonts.sans,
    fontSize: 15,
    fontWeight: '700',
    textAlign: 'center',
  },
  addToList: {
    color: Colors.clay,
    fontFamily: Fonts.sans,
    fontSize: 12,
    fontWeight: '700',
  },

  stepRow: {
    padding: 19,
    borderRadius: 22,
    backgroundColor: '#FFFEFB',
    borderColor: '#EAE5DA',
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 14,
  },
  stepNumber: {
    width: 31,
    height: 31,
    borderRadius: 18,
    backgroundColor: '#F7E5DC',
    color: Colors.clay,
    fontFamily: Fonts.serif,
    fontSize: 16,
    textAlign: 'center',
    paddingTop: 5,
  },
  stepText: {
    flex: 1,
    color: '#181816',
    fontFamily: Fonts.sans,
    fontSize: 15,
    lineHeight: 22,
  },

  commentCard: {
    padding: 19,
    borderRadius: 22,
    backgroundColor: '#FFFEFB',
    borderColor: '#EAE5DA',
    borderWidth: 1,
  },
  commentLine: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  commentAuthor: {
    color: '#181816',
    fontFamily: Fonts.serif,
    fontSize: 18,
    fontStyle: 'italic',
  },
  commentText: {
    color: '#756F65',
    fontFamily: Fonts.sans,
    fontSize: 15,
    lineHeight: 22,
    marginTop: 10,
  },
  flag: {
    color: '#D42F2F',
    fontSize: 22,
  },
  commentInput: {
    minHeight: 52,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E4E6DC',
    backgroundColor: '#FFFEFB',
    paddingHorizontal: 16,
    color: '#181816',
    fontFamily: Fonts.sans,
  },
  commentButton: {
    height: 54,
    borderRadius: 17,
    backgroundColor: '#EBEEE5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  reportLink: {
    color: '#D42F2F',
    fontFamily: Fonts.sans,
    fontSize: 14,
    textAlign: 'center',
    textDecorationLine: 'underline',
    marginTop: 38,
  },

  bottomActions: {
    flexDirection: 'row',
    gap: 15,
    marginTop: 30,
    marginBottom: 24,
  },
  guestActions: {
    gap: 14,
    marginTop: 16,
    marginBottom: 24,
  },
  guestSaveButton: {
    flex: 0,
    width: '100%',
    height: 'auto',
    minHeight: 58,
    paddingHorizontal: 18,
    paddingVertical: 12,
  },
  rateButton: {
    flex: 1,
    height: 58,
    borderRadius: 17,
    backgroundColor: '#EBEEE5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveButton: {
    flex: 1,
    height: 58,
    borderRadius: 17,
    backgroundColor: Colors.brandGreen,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionText: {
    color: '#181816',
    fontFamily: Fonts.sans,
    fontSize: 16,
    fontWeight: '700',
  },
  saveText: {
    color: Colors.cream,
    fontFamily: Fonts.sans,
    fontSize: 16,
    fontWeight: '700',
  },

  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.32)',
    justifyContent: 'flex-end',
  },
  reportModal: {
    backgroundColor: Colors.cream,
    borderTopLeftRadius: 38,
    borderTopRightRadius: 38,
    padding: 30,
    paddingBottom: 38,
  },
  modalTitle: {
    color: '#D42F2F',
    fontFamily: Fonts.serif,
    fontStyle: 'italic',
    fontSize: 28,
    marginBottom: 28,
  },
  modalTitleSave: {
    color: '#181816',
    fontFamily: Fonts.serif,
    fontStyle: 'italic',
    fontSize: 28,
    marginBottom: 24,
  },
  saveOption: {
    minHeight: 56,
    borderRadius: 28,
    backgroundColor: '#FFFFFF',
    borderColor: '#EDE5D7',
    borderWidth: 1,
    justifyContent: 'center',
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  saveOptionText: {
    color: '#181816',
    fontFamily: Fonts.sans,
    fontSize: 15,
  },
  modalLabel: {
    color: '#756F65',
    fontFamily: Fonts.sans,
    fontSize: 12,
    fontWeight: '700',
    marginTop: 12,
    marginBottom: 9,
  },
  reasonList: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    paddingVertical: 4,
  },
  reasonRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    gap: 10,
  },
  radio: {
    width: 20,
    height: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#C8C0B3',
  },
  radioSelected: {
    backgroundColor: Colors.brandGreen,
    borderColor: Colors.brandGreen,
  },
  reasonText: {
    color: '#181816',
    fontFamily: Fonts.sans,
    fontSize: 14,
  },
  reportInput: {
    minHeight: 80,
    borderRadius: 18,
    borderColor: '#EDE5D7',
    borderWidth: 1,
    backgroundColor: '#FFFFFF',
    padding: 14,
    textAlignVertical: 'top',
    color: '#181816',
  },
  modalActions: {
    flexDirection: 'row',
    gap: 15,
    marginTop: 24,
  },
  cancelButton: {
    flex: 1,
    height: 58,
    borderRadius: 30,
    backgroundColor: '#F1EADB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dangerButton: {
    flex: 1,
    height: 58,
    borderRadius: 30,
    backgroundColor: '#D42F2F',
    alignItems: 'center',
    justifyContent: 'center',
  },

  ratingHint: {
    color: '#756F65',
    fontFamily: Fonts.sans,
    fontSize: 15,
    textAlign: 'center',
    marginBottom: 18,
  },
  starPicker: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 9,
    marginBottom: 26,
  },
  ratingStar: {
    color: '#D9D2C4',
    fontSize: 42,
  },
  ratingStarActive: {
    color: '#DCA52A',
  },
  disabledButton: {
    opacity: 0.45,
  },

  feedbackToast: {
    position: 'absolute',
    left: 22,
    right: 22,
    bottom: 24,
    minHeight: 58,
    borderRadius: 18,
    backgroundColor: Colors.brandGreen,
    paddingHorizontal: 18,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    shadowColor: '#000000',
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  feedbackIcon: {
    color: Colors.cream,
    fontSize: 21,
    fontWeight: '700',
  },
  feedbackText: {
    flex: 1,
    color: Colors.cream,
    fontFamily: Fonts.sans,
    fontSize: 14,
    fontWeight: '600',
  },

  sectionTitle: {
    color: '#181816',
    fontFamily: Fonts.serif,
    fontSize: 24,
    fontStyle: 'italic',
    marginTop: 30,
    marginBottom: 14,
  },
  ingredient: {
    flex: 1,
    color: '#45413B',
    fontFamily: Fonts.sans,
    fontSize: 15,
    paddingVertical: 8,
  },
  ingredientActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginLeft: 8,
  },
  substituteAction: {
    color: Colors.brandGreen,
    fontFamily: Fonts.sans,
    fontSize: 12,
    fontWeight: '700',
  },

  offlineButton: {
    minHeight: 56,
    borderRadius: 30,
    backgroundColor: '#F1EADB',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  kitchenActions: {
    gap: 10,
    marginBottom: 24,
  },
  kitchenButton: {
    minHeight: 54,
    borderRadius: 28,
    backgroundColor: '#FFFFFF',
    borderColor: '#EDE5D7',
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 18,
  },
  kitchenButtonActive: {
    backgroundColor: '#EDF1E8',
    borderColor: '#C9D5C1',
  },
  kitchenButtonText: {
    color: '#45413B',
    fontFamily: Fonts.sans,
    fontSize: 15,
    fontWeight: '600',
    textAlign: 'center',
  },
  kitchenButtonTextActive: {
    color: Colors.brandGreen,
  },

  preparationButton: {
    minHeight: 54,
    borderRadius: 17,
    backgroundColor: Colors.clay,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 18,
    marginBottom: 4,
  },
  preparationButtonText: {
    color: Colors.cream,
    fontFamily: Fonts.sans,
    fontSize: 15,
    fontWeight: '700',
    textAlign: 'center',
  },
  testPhotoPreview: {
    width: '100%',
    height: 150,
    borderRadius: 16,
    backgroundColor: '#EAE5D8',
  },
  testPhotoActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginTop: 10,
  },
  photoButton: {
    minHeight: 42,
    borderRadius: 14,
    backgroundColor: Colors.brandGreen,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 15,
  },
  photoButtonText: {
    color: Colors.cream,
    fontFamily: Fonts.sans,
    fontSize: 13,
    fontWeight: '700',
  },
  photoRemoveButton: {
    minHeight: 42,
    borderRadius: 14,
    backgroundColor: '#F7E5DC',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 15,
  },
  photoRemoveText: {
    color: Colors.clay,
    fontFamily: Fonts.sans,
    fontSize: 13,
    fontWeight: '700',
  },

  reviewInput: {
    minHeight: 84,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#EDE5D7',
    backgroundColor: '#FFFFFF',
    padding: 14,
    textAlignVertical: 'top',
    color: '#181816',
    fontFamily: Fonts.sans,
  },
  reviewStars: {
    color: '#DCA52A',
    fontSize: 16,
  },
  removeReview: {
    color: '#A33228',
    fontFamily: Fonts.sans,
    fontSize: 13,
    fontWeight: '700',
    marginTop: 12,
  },

  substitutionOption: {
    padding: 16,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    borderColor: '#EDE5D7',
    borderWidth: 1,
  },
  substitutionName: {
    color: '#181816',
    fontFamily: Fonts.sans,
    fontSize: 16,
    fontWeight: '700',
  },
  substitutionDetail: {
    color: '#756F65',
    fontFamily: Fonts.sans,
    fontSize: 14,
    lineHeight: 20,
    marginTop: 5,
  },
  safetyNotice: {
    color: '#A33228',
    fontFamily: Fonts.sans,
    fontSize: 13,
    lineHeight: 19,
    marginVertical: 10,
  },

  favoriteButton: {
    position: 'absolute',
    right: 25,
    top: 25,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  favoriteIcon: {
    color: Colors.clay,
    fontSize: 26,
  },
  favoriteIconActive: {
    color: Colors.brandGreen,
  },

  removeSaveOption: {
    minHeight: 56,
    borderRadius: 28,
    backgroundColor: '#F7E5DC',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  removeSaveText: {
    color: Colors.clay,
    fontFamily: Fonts.sans,
    fontSize: 15,
    fontWeight: '700',
  },
});

export function createRecipeThemeStyles(theme: RecipeTheme) {
  const highContrastBorder = theme.highContrast ? 2 : 1;

  return StyleSheet.create({
    screen: {
      backgroundColor: theme.background,
    },
    header: {
      backgroundColor: theme.background,
      borderBottomColor: theme.border,
      borderBottomWidth: highContrastBorder,
    },
    backButton: {
      backgroundColor: theme.backgroundElement,
      borderColor: theme.border,
      borderWidth: highContrastBorder,
    },
    backArrow: {
      color: theme.text,
    },
    headerTitle: {
      color: theme.text,
    },
    headerSave: {
      backgroundColor: theme.backgroundElement,
      borderColor: theme.border,
      borderWidth: highContrastBorder,
    },
    headerSaveIcon: {
      color: theme.primary,
    },
    hero: {
      backgroundColor: theme.backgroundSelected,
    },
    heroIcon: {
      color: theme.textSecondary,
    },
    content: {
      backgroundColor: theme.background,
    },
    title: {
      color: theme.text,
    },
    meta: {
      color: theme.textSecondary,
    },
    offlineNotice: {
      color: theme.text,
      backgroundColor: theme.backgroundElement,
      borderColor: theme.border,
      borderWidth: highContrastBorder,
    },
    restrictionNotice: {
      color: theme.text,
      backgroundColor: theme.backgroundElement,
      borderColor: theme.primary,
      borderWidth: highContrastBorder,
    },
    recipeTags: {
      color: theme.primary,
    },
    description: {
      color: theme.text,
    },
    errorText: {
      color: theme.text,
      backgroundColor: theme.backgroundElement,
      borderColor: theme.border,
      borderWidth: highContrastBorder,
    },
    stats: {
      backgroundColor: theme.backgroundElement,
      borderColor: theme.border,
      borderWidth: highContrastBorder,
      padding: 10,
      borderRadius: 14,
    },
    statItem: {
      borderColor: theme.border,
    },
    stat: {
      color: theme.text,
    },
    nutritionCard: {
      backgroundColor: theme.backgroundElement,
      borderColor: theme.border,
      borderWidth: highContrastBorder,
    },
    nutritionTitle: {
      color: theme.text,
    },
    nutritionValues: {
      color: theme.text,
    },
    nutritionDisclaimer: {
      color: theme.textSecondary,
    },
    tabs: {
      backgroundColor: theme.backgroundElement,
      borderColor: theme.border,
      borderWidth: highContrastBorder,
    },
    tab: {
      backgroundColor: theme.backgroundElement,
    },
    activeTab: {
      backgroundColor: theme.primary,
    },
    tabText: {
      color: theme.textSecondary,
    },
    activeTabText: {
      color: theme.buttonText,
    },
    tabContent: {
      backgroundColor: theme.background,
    },
    mediaAction: {
      backgroundColor: theme.backgroundElement,
      borderColor: theme.border,
      borderWidth: highContrastBorder,
    },
    audioAction: {
      backgroundColor: theme.backgroundElement,
    },
    videoAction: {
      backgroundColor: theme.backgroundElement,
    },
    mediaActionText: {
      color: theme.text,
    },
    ingredientRow: {
      backgroundColor: theme.backgroundElement,
      borderColor: theme.border,
      borderWidth: highContrastBorder,
    },
    ingredientCopy: {
      backgroundColor: theme.backgroundElement,
    },
    ingredient: {
      color: theme.text,
    },
    seasonality: {
      color: theme.primary,
    },
    seasonalityOffSeason: {
      color: theme.textSecondary,
    },
    addAllButton: {
      backgroundColor: theme.primary,
      borderColor: theme.border,
      borderWidth: theme.highContrast ? 2 : 0,
    },
    addAllText: {
      color: theme.buttonText,
    },
    addToList: {
      color: theme.primary,
    },
    stepRow: {
      backgroundColor: theme.backgroundElement,
      borderColor: theme.border,
      borderWidth: highContrastBorder,
    },
    stepNumber: {
      backgroundColor: theme.primary,
      color: theme.buttonText,
    },
    stepText: {
      color: theme.text,
    },
    commentCard: {
      backgroundColor: theme.backgroundElement,
      borderColor: theme.border,
      borderWidth: highContrastBorder,
    },
    commentAuthor: {
      color: theme.text,
    },
    commentText: {
      color: theme.textSecondary,
    },
    commentInput: {
      backgroundColor: theme.backgroundElement,
      borderColor: theme.border,
      borderWidth: highContrastBorder,
      color: theme.text,
    },
    commentButton: {
      backgroundColor: theme.backgroundElement,
      borderColor: theme.border,
      borderWidth: highContrastBorder,
    },
    reportLink: {
      color: theme.primary,
    },
    bottomActions: {
      backgroundColor: theme.background,
    },
    guestActions: {
      backgroundColor: theme.background,
    },
    guestSaveButton: {
      backgroundColor: theme.primary,
      borderColor: theme.border,
      borderWidth: theme.highContrast ? 2 : 0,
    },
    rateButton: {
      backgroundColor: theme.backgroundElement,
      borderColor: theme.border,
      borderWidth: highContrastBorder,
    },
    saveButton: {
      backgroundColor: theme.primary,
      borderColor: theme.border,
      borderWidth: theme.highContrast ? 2 : 0,
    },
    actionText: {
      color: theme.text,
    },
    saveText: {
      color: theme.buttonText,
    },
    preparationButton: {
      backgroundColor: theme.primary,
      borderColor: theme.border,
      borderWidth: theme.highContrast ? 2 : 0,
    },
    preparationButtonText: {
      color: theme.buttonText,
    },
    kitchenButton: {
      backgroundColor: theme.backgroundElement,
      borderColor: theme.border,
      borderWidth: highContrastBorder,
    },
    kitchenButtonActive: {
      backgroundColor: theme.backgroundSelected,
      borderColor: theme.primary,
      borderWidth: highContrastBorder,
    },
    kitchenButtonText: {
      color: theme.text,
    },
    kitchenButtonTextActive: {
      color: theme.text,
    },
    offlineButton: {
      backgroundColor: theme.backgroundElement,
      borderColor: theme.border,
      borderWidth: highContrastBorder,
    },
    modalBackdrop: {
      backgroundColor: 'rgba(0,0,0,0.65)',
    },
    reportModal: {
      backgroundColor: theme.background,
      borderColor: theme.border,
      borderWidth: highContrastBorder,
    },
    modalTitle: {
      color: theme.text,
    },
    modalTitleSave: {
      color: theme.text,
    },
    modalLabel: {
      color: theme.textSecondary,
    },
    reasonList: {
      backgroundColor: theme.backgroundElement,
      borderColor: theme.border,
      borderWidth: highContrastBorder,
    },
    reasonRow: {
      borderBottomColor: theme.border,
    },
    radio: {
      borderColor: theme.textSecondary,
      borderWidth: highContrastBorder,
    },
    radioSelected: {
      borderColor: theme.primary,
      backgroundColor: theme.primary,
    },
    reasonText: {
      color: theme.text,
    },
    reportInput: {
      backgroundColor: theme.backgroundElement,
      borderColor: theme.border,
      borderWidth: highContrastBorder,
      color: theme.text,
    },
    modalActions: {
      borderTopColor: theme.border,
    },
    cancelButton: {
      backgroundColor: theme.backgroundElement,
      borderColor: theme.border,
      borderWidth: highContrastBorder,
    },
    dangerButton: {
      backgroundColor: '#A33228',
      borderColor: theme.border,
      borderWidth: highContrastBorder,
    },
    ratingHint: {
      color: theme.textSecondary,
    },
    reviewInput: {
      backgroundColor: theme.backgroundElement,
      borderColor: theme.border,
      borderWidth: highContrastBorder,
      color: theme.text,
    },
    disabledButton: {
      opacity: 0.55,
    },
    feedbackToast: {
      backgroundColor: theme.primary,
      borderColor: theme.border,
      borderWidth: theme.highContrast ? 2 : 0,
    },
    feedbackIcon: {
      color: theme.buttonText,
    },
    feedbackText: {
      color: theme.buttonText,
    },
    sectionTitle: {
      color: theme.text,
    },
    removeReview: {
      color: theme.primary,
    },
    substitutionOption: {
      backgroundColor: theme.backgroundElement,
      borderColor: theme.border,
      borderWidth: highContrastBorder,
    },
    substitutionName: {
      color: theme.text,
    },
    substitutionDetail: {
      color: theme.textSecondary,
    },
    safetyNotice: {
      color: theme.text,
      backgroundColor: theme.backgroundElement,
      borderColor: theme.border,
      borderWidth: highContrastBorder,
    },
    favoriteButton: {
      backgroundColor: theme.backgroundElement,
      borderColor: theme.border,
      borderWidth: highContrastBorder,
    },
    favoriteIcon: {
      color: theme.textSecondary,
    },
    favoriteIconActive: {
      color: theme.primary,
    },
    saveOption: {
      backgroundColor: theme.backgroundElement,
      borderColor: theme.border,
      borderWidth: highContrastBorder,
    },
    saveOptionText: {
      color: theme.text,
    },
    removeSaveOption: {
      backgroundColor: theme.backgroundElement,
      borderColor: theme.border,
      borderWidth: highContrastBorder,
    },
    removeSaveText: {
      color: theme.primary,
    },
    testPhotoPreview: {
      backgroundColor: theme.backgroundElement,
      borderColor: theme.border,
      borderWidth: highContrastBorder,
    },
    photoButton: {
      backgroundColor: theme.primary,
      borderColor: theme.border,
      borderWidth: theme.highContrast ? 2 : 0,
    },
    photoButtonText: {
      color: theme.buttonText,
    },
    photoRemoveButton: {
      backgroundColor: theme.backgroundElement,
      borderColor: theme.border,
      borderWidth: highContrastBorder,
    },
    photoRemoveText: {
      color: theme.text,
    },
    starPicker: {
      backgroundColor: theme.backgroundElement,
    },
    ratingStar: {
      color: theme.textSecondary,
    },
    ratingStarActive: {
      color: theme.primary,
    },
    mediaPlayer: {
      backgroundColor: theme.backgroundElement,
    },
    flag: {
      color: theme.primary,
    },
  });
}
