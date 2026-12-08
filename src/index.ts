export { default as AppLoader } from "./components/AppLoader.vue";
export { default as PageLayout } from "./components/PageLayout.vue";
export { default as DetailPageLayout } from "./components/DetailPageLayout.vue";
export { default as RecordDrawer } from "./components/RecordDrawer.vue";
export { default as ListRecordView } from "./components/ListRecordView.vue";
export { onBeforeRecordLeave, useInRecordDrawer, type RecordLeaveGuard } from "./components/record-frame";
export { default as TopbarCrumbs } from "./components/TopbarCrumbs.vue";
export { default as DetailSection } from "./components/detail/DetailSection.vue";
export { default as DetailGlance } from "./components/detail/DetailGlance.vue";
export { default as MoreActions } from "./components/MoreActions.vue";
export type { MoreActionsItem } from "./types/more-actions";
export { default as MobilePrimaryAction } from "./components/MobilePrimaryAction.vue";
export { default as DetailGlanceItem } from "./components/detail/DetailGlanceItem.vue";
export { default as DetailFacts } from "./components/detail/DetailFacts.vue";
export { default as DetailFact } from "./components/detail/DetailFact.vue";
export { default as DetailActionRow } from "./components/detail/DetailActionRow.vue";
export { default as DetailContact } from "./components/detail/DetailContact.vue";
export { default as DetailFileRow } from "./components/detail/DetailFileRow.vue";
export { default as DetailEmpty } from "./components/detail/DetailEmpty.vue";
export { default as DetailStatusBadge } from "./components/detail/DetailStatusBadge.vue";
export { default as DetailCard } from "./components/detail/DetailCard.vue";
export { default as DetailTracker } from "./components/detail/DetailTracker.vue";
export { default as DetailNavBar } from "./components/detail/DetailNavBar.vue";
export { default as ListRowCard } from "./components/list/ListRowCard.vue";
export { default as ListRowGroup } from "./components/list/ListRowGroup.vue";
export { default as ListRowItem } from "./components/list/ListRowItem.vue";
export { default as ListRowFigure } from "./components/list/ListRowFigure.vue";
export { default as ListRowThumb } from "./components/list/ListRowThumb.vue";
export { default as ListRowIcon } from "./components/list/ListRowIcon.vue";
export { default as ListRowDate } from "./components/list/ListRowDate.vue";
export { default as ListRowSkeleton } from "./components/list/ListRowSkeleton.vue";
export { default as SkeletonRegion } from "./components/loading/SkeletonRegion.vue";
export { default as SkeletonLine } from "./components/loading/SkeletonLine.vue";
export { default as TableSkeleton } from "./components/loading/TableSkeleton.vue";
export { default as FieldGridSkeleton } from "./components/loading/FieldGridSkeleton.vue";
export { default as ChartSkeleton } from "./components/loading/ChartSkeleton.vue";
export { default as TextSkeleton } from "./components/loading/TextSkeleton.vue";
export { default as BusyNote } from "./components/loading/BusyNote.vue";
export {
    skeletonRows,
    isSkeletonRow,
    type SkeletonRow,
    type SkeletonLineAlign,
    type TableSkeletonDensity,
    type FieldGridSkeletonVariant,
    type TextSkeletonLead
} from "./components/loading/skeleton";
export { default as Callout } from "./components/Callout.vue";
export { default as FormField } from "./components/FormField.vue";
export { formFieldDescribedBy, formFieldIds } from "./components/form-field";
export { default as ConfirmDialog } from "./components/ConfirmDialog.vue";
export { default as NavNotificationsPopover } from "./components/NavNotificationsPopover.vue";
export type { NotificationItem } from "./types/notification";
export { default as NavProfilePopover } from "./components/NavProfilePopover.vue";
export { default as SidebarMenu } from "./components/SidebarMenu.vue";
export { default as AppShellLayout } from "./layouts/AppShellLayout.vue";
export { default as DataTable } from "./components/DataTable.vue";
export { dataTableFeatures, createDataTableColumnHelper, type DataTableFeatures, type DataTableColumnDef } from "./components/data-table-columns";
export { default as EmptyState } from "./components/EmptyState.vue";
export { default as HighlightText } from "./components/HighlightText.vue";
export { default as BottomSheet } from "./components/BottomSheet.vue";
export { default as BottomTabBar } from "./components/BottomTabBar.vue";
export { default as MoreScreen } from "./components/MoreScreen.vue";
export { default as MobileListHeader } from "./components/MobileListHeader.vue";
export { default as MobileActionBar } from "./components/MobileActionBar.vue";
export { default as SafeImage } from "./components/SafeImage.vue";
export { default as SelectionActionBar } from "./components/SelectionActionBar.vue";
export { default as FilterChips } from "./components/FilterChips.vue";
export { default as FilterRange } from "./components/FilterRange.vue";
export { default as ActiveFilterChips } from "./components/ActiveFilterChips.vue";
export { default as ListToolbar } from "./components/ListToolbar.vue";
export { default as ListPager } from "./components/ListPager.vue";
export { default as CompactSearch } from "./components/CompactSearch.vue";
export { default as OptionPickerSheet } from "./components/OptionPickerSheet.vue";
export { default as RichSelect } from "./components/RichSelect.vue";
export type { RichSelectOption } from "./types/rich-select";

export {
    NotificationsHost,
    type Notification,
    type NotificationVariant,
    generateRequestId,
    notifications,
    notify,
    dismiss,
    clearNotifications,
    notifySuccess,
    notifyWarning,
    notifyError,
    notifyInfo
} from "./notifications";

export { ConfirmHost, clearConfirms, confirmAction, type ConfirmRequest } from "./confirm";

export { useIsMobile, useMediaQuery } from "./composables/useIsMobile";
export { useKeyboardOpen } from "./composables/useKeyboardOpen";
export { useDetailChrome } from "./composables/useDetailChrome";
export { useTitleUnderNav } from "./composables/useTitleUnderNav";
export { hasSlotContent } from "./components/slot-content";
export { useCompactSearch } from "./composables/useCompactSearch";
export { useFirstUse, type FirstUseState } from "./composables/useFirstUse";
export { useDateFormatter, DEFAULT_DISPLAY_FALLBACK, type DateFormatterOptions } from "./composables/useDateFormatter";
export { UI_LABELS, DEFAULT_UI_LABELS, useUiLabels, type UiLabels } from "./labels";
export {
    MAX_SEARCH_WORDS,
    highlightSegments,
    matchesSearch,
    searchHaystacks,
    searchWords,
    type HighlightSegment,
    type SearchValue
} from "./search";

export type { SidebarMenuItem } from "./types/sidebar-menu";
export type { DataTableViewMode } from "./types/data-table";
export type { TabItem } from "./types/bottom-tab";
export type { DetailCrumb, DetailStatusTone, DetailTrackerStep } from "./types/detail";
export { GLANCE_ICON_CLASS, type DetailGlanceTone, type DetailGlanceVariant } from "./components/detail/glance-tone";
export type { ListRowFigureWidth } from "./components/list/list-row";
export type { StatusBadgeMark, StatusBadgeSize } from "./components/detail/status-badge";
export type { DataTableFilter, DataTableFilterOption, DataTableActiveFilter } from "./components/data-table-filters";
export { formatRangeFilter, isUnsetValue } from "./components/data-table-filters";
export { visibleChips } from "./components/filter-chips-visibility";

export {
    DEV_TITLE_PREFIX,
    TITLE_SEPARATOR,
    formatDocumentTitle,
    installDocumentTitle,
    isDevHost,
    routeMetaTitle,
    untitledRoutes,
    useDocumentTitle,
    type DocumentTitleOptions,
    type RouteTitle
} from "./document-title";
