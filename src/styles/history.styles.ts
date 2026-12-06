
import { StyleSheet } from 'react-native';

import { Fonts } from '@/constants/theme';

export const historyStyles = StyleSheet.create({
  screen: {
    flex: 1,
  },

  safeArea: {
    flex: 1,
  },

  content: {
    width: '100%',
    maxWidth: 900,
    alignSelf: 'center',
    paddingHorizontal: 22,
    paddingTop: 16,
    paddingBottom: 124,
  },

  hero: {
    borderRadius: 28,
    padding: 23,
    marginBottom: 20,
  },

  eyebrow: {
    fontFamily: Fonts.sans,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.8,
    marginBottom: 10,
  },

  title: {
    fontFamily: Fonts.serif,
    fontSize: 31,
    lineHeight: 37,
    fontStyle: 'italic',
  },

  subtitle: {
    fontFamily: Fonts.sans,
    fontSize: 14,
    lineHeight: 21,
    marginTop: 8,
  },

  guestCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 17,
    borderRadius: 23,
  },

  guestIcon: {
    width: 42,
    height: 42,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },

  guestCopy: {
    flex: 1,
    gap: 4,
  },

  guestTitle: {
    fontFamily: Fonts.sans,
    fontSize: 14,
    fontWeight: '700',
  },

  guestDescription: {
    fontFamily: Fonts.sans,
    fontSize: 12,
    lineHeight: 17,
  },

  statsRow: {
    flexDirection: 'row',
    gap: 9,
    marginBottom: 28,
  },

  statCard: {
    flex: 1,
    minHeight: 82,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
  },

  statCount: {
    fontFamily: Fonts.serif,
    fontSize: 25,
    fontWeight: '700',
  },

  statLabel: {
    fontFamily: Fonts.sans,
    fontSize: 11,
    textAlign: 'center',
    marginTop: 2,
  },

  sectionHeading: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    marginBottom: 12,
  },

  sectionTitle: {
    fontFamily: Fonts.serif,
    fontSize: 23,
    fontStyle: 'italic',
  },

  sectionCount: {
    fontFamily: Fonts.sans,
    fontSize: 12,
    fontWeight: '600',
  },

  timeline: {
    paddingHorizontal: 16,
    paddingVertical: 3,
    borderRadius: 24,
    borderWidth: 1,
  },

  timelineRow: {
    minHeight: 92,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 14,
    borderBottomWidth: 1,
  },

  timelineRowLast: {
    borderBottomWidth: 0,
  },

  activityMarker: {
    minWidth: 53,
    height: 34,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
  },

  activityMarker_view: {
    backgroundColor: '#E9EFE5',
  },

  activityMarker_edit: {
    backgroundColor: '#F7E5DC',
  },

  activityMarker_clone: {
    backgroundColor: '#F2EBD4',
  },

  activityMarkerText: {
    fontFamily: Fonts.sans,
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 0.3,
  },

  activityMarkerText_view: {
    color: '#28551D',
  },

  activityMarkerText_edit: {
    color: '#A35337',
  },

  activityMarkerText_clone: {
    color: '#806B2F',
  },

  activityCopy: {
    flex: 1,
    gap: 3,
  },

  recipeTitle: {
    fontFamily: Fonts.sans,
    fontSize: 15,
    fontWeight: '700',
  },

  activityLabel: {
    fontFamily: Fonts.sans,
    fontSize: 12,
  },

  timestamp: {
    fontFamily: Fonts.sans,
    fontSize: 11,
    marginTop: 2,
  },

  stateCard: {
    alignItems: 'center',
    padding: 24,
    borderRadius: 24,
    marginTop: 8,
    borderWidth: 1,
  },

  emptyIcon: {
    width: 54,
    height: 54,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },

  stateTitle: {
    fontFamily: Fonts.serif,
    fontSize: 21,
    fontStyle: 'italic',
    textAlign: 'center',
  },

  stateDescription: {
    fontFamily: Fonts.sans,
    fontSize: 13,
    lineHeight: 19,
    textAlign: 'center',
    marginTop: 7,
  },

  errorTitle: {
    fontFamily: Fonts.sans,
    fontSize: 15,
    fontWeight: '700',
    textAlign: 'center',
  },

  exploreButton: {
    minHeight: 48,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 19,
    marginTop: 18,
  },

  exploreButtonText: {
    fontFamily: Fonts.sans,
    fontSize: 13,
    fontWeight: '700',
  },
});
