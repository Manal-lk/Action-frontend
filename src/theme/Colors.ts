export const brandPalette = {
  primary: {
    25: "#f4f4fa",
    50: "#e6e6f2",
    100: "#c7c7e3",
    200: "#9b9bcd",
    300: "#6f6fb6",
    400: "#3f3f95",
    500: "#121271",
    600: "#0f0f5f",
    700: "#0c0c4d",
    800: "#09093b",
    900: "#060629",
  },
  secondary: {
    25: "#f6f4ff",
    50: "#eeebff",
    100: "#ddd7ff",
    200: "#bfafff",
    300: "#a287ff",
    400: "#7c63ff",
    500: "#5b45ff",
    600: "#4b37db",
    700: "#3c2bb3",
    800: "#2d208a",
    900: "#1e165f",
  },
  accent: {
    25: "#f2fef9",
    50: "#e0fcf2",
    100: "#bff8e3",
    200: "#8df2ce",
    300: "#5cecb8",
    400: "#2fe6a3",
    500: "#06ea97",
    600: "#05c57f",
    700: "#049e67",
    800: "#037851",
    900: "#02523a",
  },
  tertiary: {
    25: "#f2fdff",
    50: "#e0fbff",
    100: "#bff6ff",
    200: "#8aedff",
    300: "#5ee4ff",
    400: "#49eeff",
    500: "#42eafc",
    600: "#2bc6d6",
    700: "#1fa0ad",
    800: "#167983",
    900: "#0e5259",
  },
  destructive: {
    500: "#ea5e60",
    600: "#d15557",
  },
} as const;

export const colors = {
  light: {
    bg: {
      primary: brandPalette.primary[25],
      secondary: brandPalette.primary[50],
      tertiary: brandPalette.secondary[50],
    },
    text: {
      primary: brandPalette.primary[900],
      secondary: brandPalette.primary[700],
      tertiary: brandPalette.secondary[500],
    },
    border: {
      default: brandPalette.primary[100],
      hover: brandPalette.primary[200],
    },
  },
  dark: {
    bg: {
      primary: brandPalette.primary[900],
      secondary: brandPalette.primary[800],
      tertiary: brandPalette.secondary[800],
    },
    text: {
      primary: brandPalette.primary[25],
      secondary: brandPalette.primary[100],
      tertiary: brandPalette.secondary[200],
    },
    border: {
      default: brandPalette.primary[700],
      hover: brandPalette.primary[600],
    },
  },
} as const;

export const createColorToken = (lightColor: string, darkColor?: string) => ({
  value: {
    base: lightColor,
    _dark: darkColor ?? lightColor,
  },
});

export const semanticTokens = {
  brand: {
    primary: createColorToken(
      brandPalette.primary[500],
      brandPalette.primary[300],
    ),
    primarySubtle: createColorToken(
      brandPalette.primary[50],
      brandPalette.primary[700],
    ),
    secondary: createColorToken(
      brandPalette.secondary[500],
      brandPalette.secondary[300],
    ),
    tertiary: createColorToken(
      brandPalette.tertiary[500],
      brandPalette.tertiary[300],
    ),
    accent: createColorToken(
      brandPalette.accent[500],
      brandPalette.accent[300],
    ),
    accentSubtle: createColorToken(
      brandPalette.accent[50],
      brandPalette.accent[700],
    ),
    destructive: createColorToken(
      brandPalette.destructive[500],
      brandPalette.destructive[600],
    ),
  },
  bg: {
    surface: createColorToken(colors.light.bg.primary, colors.dark.bg.primary),
    muted: createColorToken(
      colors.light.bg.secondary,
      colors.dark.bg.secondary,
    ),
    elevated: createColorToken(
      colors.light.bg.tertiary,
      colors.dark.bg.tertiary,
    ),
  },
  text: {
    primary: createColorToken(
      colors.light.text.primary,
      colors.dark.text.primary,
    ),
    secondary: createColorToken(
      colors.light.text.secondary,
      colors.dark.text.secondary,
    ),
    tertiary: createColorToken(
      colors.light.text.tertiary,
      colors.dark.text.tertiary,
    ),
  },
  border: {
    subtle: createColorToken(
      colors.light.border.default,
      colors.dark.border.default,
    ),
    strong: createColorToken(
      colors.light.border.hover,
      colors.dark.border.hover,
    ),
    focus: createColorToken(brandPalette.accent[400], brandPalette.accent[300]),
  },
  overlay: {
    bg: createColorToken("rgba(0, 0, 0, 0.5)", "rgba(0, 0, 0, 0.6)"),
  },
  nav: {
    bg: createColorToken(brandPalette.primary[25], brandPalette.primary[900]),
    surface: createColorToken(
      brandPalette.primary[50],
      brandPalette.primary[800],
    ),
    text: createColorToken(colors.light.text.primary, colors.dark.text.primary),
    muted: createColorToken(
      colors.light.text.secondary,
      colors.dark.text.secondary,
    ),
    icon: createColorToken(
      colors.light.text.secondary,
      colors.dark.text.secondary,
    ),
    border: createColorToken(
      colors.light.border.default,
      colors.dark.border.default,
    ),
    focus: createColorToken(brandPalette.accent[400], brandPalette.accent[300]),
    badge: createColorToken(
      brandPalette.secondary[100],
      brandPalette.secondary[700],
    ),
    badgeText: createColorToken(
      brandPalette.secondary[700],
      brandPalette.secondary[50],
    ),
  },
  sidebar: {
    bg: createColorToken(
      brandPalette.secondary[500],
      brandPalette.secondary[700],
    ),
    menuItemBg: createColorToken("transparent", "transparent"),
    menuItemBgActive: createColorToken("white", brandPalette.primary[50]),
    menuItemBgHover: createColorToken(
      "rgba(255, 255, 255, 0.1)",
      "rgba(255, 255, 255, 0.05)",
    ),
    iconColor: createColorToken("white", brandPalette.primary[50]),
    iconColorActive: createColorToken(
      brandPalette.secondary[500],
      brandPalette.secondary[600],
    ),
    logoBg: createColorToken("white", brandPalette.primary[50]),
    avatarBorder: createColorToken("white", brandPalette.primary[50]),
  },
  header: {
    bg: createColorToken("white", brandPalette.primary[900]),
    border: createColorToken(
      brandPalette.primary[50],
      brandPalette.primary[800],
    ),
    shadow: createColorToken(
      "0px 1px 2px 0px rgba(244, 244, 250, 1)",
      "0px 1px 2px 0px rgba(0, 0, 0, 0.2)",
    ),
    title: createColorToken(
      brandPalette.primary[500],
      brandPalette.primary[200],
    ),
    placeholderText: createColorToken(
      brandPalette.primary[100],
      brandPalette.primary[600],
    ),
    inputBg: createColorToken("white", brandPalette.primary[800]),
    inputBorder: createColorToken(
      brandPalette.primary[50],
      brandPalette.primary[700],
    ),
    inputFocusBorder: createColorToken(
      brandPalette.secondary[500],
      brandPalette.secondary[600],
    ),
    secondaryButtonBg: createColorToken("white", brandPalette.primary[800]),
    secondaryButtonBorder: createColorToken(
      brandPalette.secondary[500],
      brandPalette.secondary[600],
    ),
    secondaryButtonText: createColorToken(
      brandPalette.secondary[500],
      brandPalette.secondary[300],
    ),
    primaryButtonBg: createColorToken(
      brandPalette.secondary[500],
      brandPalette.secondary[600],
    ),
    primaryButtonIcon: createColorToken("white", brandPalette.primary[50]),
  },
  workspaceCard: {
    bg: createColorToken("white", brandPalette.primary[900]),
    border: createColorToken(
      brandPalette.primary[50],
      brandPalette.primary[800],
    ),
    avatarBg: createColorToken(
      brandPalette.secondary[50],
      brandPalette.secondary[800],
    ),
    avatarText: createColorToken(
      brandPalette.secondary[500],
      brandPalette.secondary[300],
    ),
    title: createColorToken(
      brandPalette.primary[500],
      brandPalette.primary[200],
    ),
    description: createColorToken(
      brandPalette.primary[200],
      brandPalette.primary[600],
    ),
    iconStarStroke: createColorToken(
      brandPalette.primary[100],
      brandPalette.primary[600],
    ),
    iconMenuFill: createColorToken(
      brandPalette.primary[100],
      brandPalette.primary[600],
    ),
    badgeMembersBg: createColorToken(
      brandPalette.secondary[50],
      brandPalette.secondary[800],
    ),
    badgeMembersText: createColorToken(
      brandPalette.primary[300],
      brandPalette.primary[400],
    ),
    badgeBoardsBg: createColorToken(
      brandPalette.tertiary[50],
      brandPalette.tertiary[800],
    ),
    badgeBoardsText: createColorToken(
      brandPalette.primary[300],
      brandPalette.primary[400],
    ),
    badgeIconFill: createColorToken(
      brandPalette.secondary[500],
      brandPalette.secondary[300],
    ),
    badgeBoardIconFill: createColorToken(
      brandPalette.tertiary[500],
      brandPalette.tertiary[300],
    ),
  },
  workspacePage: {
    bg: createColorToken("#e3f2fd", brandPalette.primary[900]),
  },
  footer: {
    border: createColorToken(
      brandPalette.primary[50],
      brandPalette.primary[800],
    ),
  },
  pagination: {
    containerBg: createColorToken(
      colors.light.bg.primary,
      colors.dark.bg.primary,
    ),
    itemBg: createColorToken("white", brandPalette.primary[800]),
    itemBgActive: createColorToken(
      brandPalette.secondary[500],
      brandPalette.secondary[600],
    ),
    itemBorder: createColorToken(
      brandPalette.primary[50],
      brandPalette.primary[700],
    ),
    itemText: createColorToken(
      colors.light.text.secondary,
      colors.dark.text.secondary,
    ),
    itemTextActive: createColorToken("white", brandPalette.primary[50]),
    itemIcon: createColorToken(
      brandPalette.primary[100],
      brandPalette.primary[400],
    ),
    itemIconActive: createColorToken("white", brandPalette.primary[100]),
  },
  createBoard: {
    bg: createColorToken(brandPalette.primary[25], brandPalette.primary[900]),
    modalBg: createColorToken("white", brandPalette.primary[800]),
    modalBorder: createColorToken(
      brandPalette.primary[50],
      brandPalette.primary[700],
    ),
    modalShadow: createColorToken(
      "0px 4px 12px rgba(18, 18, 113, 0.1)",
      "0px 4px 12px rgba(0, 0, 0, 0.3)",
    ),
    illustrationBg: createColorToken(
      brandPalette.secondary[25],
      brandPalette.secondary[900],
    ),
    title: createColorToken(
      brandPalette.primary[900],
      brandPalette.primary[50],
    ),
    subtitle: createColorToken(
      brandPalette.primary[300],
      brandPalette.primary[500],
    ),
    formSubtitle: createColorToken(
      brandPalette.secondary[500],
      brandPalette.secondary[300],
    ),
    label: createColorToken(
      brandPalette.primary[700],
      brandPalette.primary[200],
    ),
    inputBg: createColorToken("white", brandPalette.primary[900]),
    inputBorder: createColorToken(
      brandPalette.primary[100],
      brandPalette.primary[700],
    ),
    inputBorderFocus: createColorToken(
      brandPalette.secondary[500],
      brandPalette.secondary[400],
    ),
    inputText: createColorToken(
      brandPalette.primary[900],
      brandPalette.primary[50],
    ),
    placeholder: createColorToken(
      brandPalette.primary[200],
      brandPalette.primary[600],
    ),
    memberBadgeBg: createColorToken(
      brandPalette.secondary[50],
      brandPalette.secondary[800],
    ),
    memberBadgeText: createColorToken(
      brandPalette.secondary[700],
      brandPalette.secondary[200],
    ),
    memberBadgeCloseBg: createColorToken(
      brandPalette.primary[100],
      brandPalette.primary[700],
    ),
    memberBadgeCloseIcon: createColorToken(
      brandPalette.primary[500],
      brandPalette.primary[300],
    ),
    buttonBg: createColorToken(
      brandPalette.secondary[500],
      brandPalette.secondary[600],
    ),
    buttonBgHover: createColorToken(
      brandPalette.secondary[600],
      brandPalette.secondary[500],
    ),
    buttonText: createColorToken("white", brandPalette.primary[50]),
    buttonDisabledBg: createColorToken(
      brandPalette.primary[100],
      brandPalette.primary[700],
    ),
    buttonDisabledText: createColorToken(
      brandPalette.primary[300],
      brandPalette.primary[500],
    ),
    closeIcon: createColorToken(
      brandPalette.primary[400],
      brandPalette.primary[400],
    ),
    closeIconHover: createColorToken(
      brandPalette.primary[600],
      brandPalette.primary[200],
    ),
    dropdownIcon: createColorToken(
      brandPalette.primary[400],
      brandPalette.primary[400],
    ),
    tagline: createColorToken(
      brandPalette.primary[300],
      brandPalette.primary[600],
    ),
  },
  createWorkspace: {
    // Page layout tokens
    pageBg: createColorToken(
      brandPalette.primary[25],
      brandPalette.primary[900],
    ),
    leftSectionBg: createColorToken(
      brandPalette.primary[25],
      brandPalette.primary[900],
    ),
    rightSectionBg: createColorToken(
      brandPalette.primary[25],
      brandPalette.primary[900],
    ),

    // Logo tokens
    logoTitleColor: createColorToken(
      brandPalette.primary[500],
      brandPalette.primary[200],
    ),
    logoSubtitleColor: createColorToken(
      brandPalette.secondary[500],
      brandPalette.secondary[300],
    ),

    // Illustration tokens
    illustrationTagline: createColorToken(
      brandPalette.primary[500],
      brandPalette.primary[200],
    ),

    // Modal layer tokens (triple-layer effect)
    modalBgOuter: createColorToken("white", brandPalette.primary[800]),
    modalBgMiddle: createColorToken(
      brandPalette.primary[25],
      brandPalette.primary[800],
    ),
    modalBgInner: createColorToken("white", brandPalette.primary[800]),
    modalBorder: createColorToken(
      brandPalette.primary[50],
      brandPalette.primary[700],
    ),
    modalShadow: createColorToken(
      "0px 1px 2px 0px rgba(244, 244, 250, 1)",
      "0px 1px 2px 0px rgba(0, 0, 0, 0.2)",
    ),

    // Form header tokens
    formTitle: createColorToken(
      brandPalette.primary[500],
      brandPalette.primary[200],
    ),
    formSubtitle: createColorToken(
      brandPalette.secondary[500],
      brandPalette.secondary[300],
    ),
    formLabel: createColorToken(
      brandPalette.primary[500],
      brandPalette.primary[200],
    ),

    // Input tokens
    inputBg: createColorToken("white", brandPalette.primary[900]),
    inputBorder: createColorToken(
      brandPalette.primary[50],
      brandPalette.primary[700],
    ),
    inputBorderFocus: createColorToken(
      brandPalette.secondary[500],
      brandPalette.secondary[400],
    ),
    inputText: createColorToken(
      brandPalette.primary[300],
      brandPalette.primary[400],
    ),
    inputPlaceholder: createColorToken(
      brandPalette.primary[100],
      brandPalette.primary[600],
    ),
    dropdownIconColor: createColorToken(
      brandPalette.primary[300],
      brandPalette.primary[500],
    ),

    // Visibility option tokens
    visibilityOptionBorder: createColorToken(
      "#eaedf5",
      brandPalette.primary[700],
    ),
    visibilityOptionBg: createColorToken("white", brandPalette.primary[800]),
    visibilityOptionBorderActive: createColorToken(
      brandPalette.secondary[500],
      brandPalette.secondary[400],
    ),
    visibilityOptionBgActive: createColorToken(
      "white",
      brandPalette.primary[800],
    ),
    visibilityIconColor: createColorToken(
      brandPalette.secondary[500],
      brandPalette.secondary[300],
    ),
    visibilityIconColorInactive: createColorToken(
      brandPalette.primary[300],
      brandPalette.primary[500],
    ),
    visibilityLabelActive: createColorToken(
      brandPalette.secondary[500],
      brandPalette.secondary[300],
    ),
    visibilityLabelInactive: createColorToken(
      brandPalette.primary[300],
      brandPalette.primary[500],
    ),
    visibilityHelpText: createColorToken(
      brandPalette.primary[200],
      brandPalette.primary[600],
    ),

    // Button tokens
    createButtonBg: createColorToken(
      brandPalette.secondary[500],
      brandPalette.secondary[600],
    ),
    createButtonBgHover: createColorToken(
      brandPalette.secondary[600],
      brandPalette.secondary[500],
    ),
    createButtonText: createColorToken("white", brandPalette.primary[50]),
    createButtonBorder: createColorToken(
      brandPalette.secondary[500],
      brandPalette.secondary[600],
    ),
    createButtonShadow: createColorToken(
      "0px 1px 2px 0px rgba(10, 13, 18, 0.05)",
      "0px 1px 2px 0px rgba(10, 13, 18, 0.1)",
    ),
    createButtonDisabledBg: createColorToken(
      brandPalette.primary[100],
      brandPalette.primary[700],
    ),
    createButtonDisabledText: createColorToken(
      brandPalette.primary[300],
      brandPalette.primary[500],
    ),

    // Close icon tokens
    closeIconColor: createColorToken(
      brandPalette.primary[500],
      brandPalette.primary[400],
    ),
    closeIconColorHover: createColorToken(
      brandPalette.primary[600],
      brandPalette.primary[300],
    ),
  },
  createAction: {
    // Dialog background & border
    dialogBg: createColorToken("white", brandPalette.primary[800]),
    dialogBorder: createColorToken(
      brandPalette.primary[50],
      brandPalette.primary[700],
    ),
    dialogShadow: createColorToken(
      "0px 1px 2px 0px rgba(244, 244, 250, 1)",
      "0px 1px 2px 0px rgba(0, 0, 0, 0.2)",
    ),

    // Title & subtitle
    dialogTitle: createColorToken(
      brandPalette.primary[500],
      brandPalette.primary[200],
    ),
    dialogSubtitle: createColorToken(
      brandPalette.secondary[500],
      brandPalette.secondary[300],
    ),

    // Form labels
    formLabel: createColorToken(
      brandPalette.primary[500],
      brandPalette.primary[200],
    ),

    // Input styling
    inputBg: createColorToken("white", brandPalette.primary[900]),
    inputBorder: createColorToken(
      brandPalette.primary[50],
      brandPalette.primary[700],
    ),
    inputBorderFocus: createColorToken(
      brandPalette.secondary[500],
      brandPalette.secondary[400],
    ),
    inputText: createColorToken(
      brandPalette.primary[300],
      brandPalette.primary[400],
    ),
    inputPlaceholder: createColorToken(
      brandPalette.primary[100],
      brandPalette.primary[600],
    ),

    // Assignee tag styling
    assigneeTagBg: createColorToken(
      brandPalette.secondary[50],
      brandPalette.secondary[800],
    ),
    assigneeTagText: createColorToken(
      brandPalette.primary[300],
      brandPalette.primary[400],
    ),
    assigneeTagIconColor: createColorToken(
      brandPalette.secondary[500],
      brandPalette.secondary[300],
    ),

    // Dropdown & icon
    dropdownIcon: createColorToken(
      brandPalette.primary[300],
      brandPalette.primary[500],
    ),

    // Close button
    closeIcon: createColorToken(
      brandPalette.primary[500],
      brandPalette.primary[400],
    ),
    closeIconHover: createColorToken(
      brandPalette.primary[600],
      brandPalette.primary[300],
    ),

    // Button styling
    buttonBg: createColorToken(
      brandPalette.secondary[500],
      brandPalette.secondary[600],
    ),
    buttonBgHover: createColorToken(
      brandPalette.secondary[600],
      brandPalette.secondary[500],
    ),
    buttonText: createColorToken("white", brandPalette.primary[50]),
    buttonShadow: createColorToken(
      "0px 1px 2px 0px rgba(10, 13, 18, 0.05)",
      "0px 1px 2px 0px rgba(10, 13, 18, 0.1)",
    ),

    // Date input calendar styling
    dateInputCalendarBg: createColorToken("white", brandPalette.primary[800]),
    dateInputCalendarBorder: createColorToken(
      brandPalette.primary[100],
      brandPalette.primary[700],
    ),
    dateInputCalendarShadow: createColorToken(
      "0 2px 8px rgba(18, 18, 113, 0.1)",
      "0 2px 8px rgba(0, 0, 0, 0.3)",
    ),
    dateInputHeaderText: createColorToken(
      brandPalette.primary[700],
      brandPalette.primary[200],
    ),
    dateInputDayName: createColorToken(
      brandPalette.primary[400],
      brandPalette.primary[500],
    ),
    dateInputDayText: createColorToken(
      brandPalette.primary[700],
      brandPalette.primary[200],
    ),
    dateInputDayBg: createColorToken("transparent", "transparent"),
    dateInputDayHoverBg: createColorToken("white", brandPalette.primary[700]),
    dateInputDayHoverShadow: createColorToken(
      "0 0 1px 1px rgba(0,0,0,0.2)",
      "0 0 1px 1px rgba(255,255,255,0.1)",
    ),
    dateInputDayTodayBg: createColorToken(
      brandPalette.primary[100],
      brandPalette.primary[700],
    ),
    dateInputDaySelectedBg: createColorToken(
      brandPalette.primary[700],
      brandPalette.primary[600],
    ),
    dateInputDaySelectedText: createColorToken(
      "white",
      brandPalette.primary[50],
    ),
  },
  datePicker: {
    // Input field styling (from Figma node 205:1379)
    inputBg: createColorToken("white", brandPalette.primary[900]),
    inputBorder: createColorToken(
      brandPalette.primary[50],
      brandPalette.primary[700],
    ),
    inputBorderHover: createColorToken(
      brandPalette.primary[100],
      brandPalette.primary[600],
    ),
    inputBorderFocus: createColorToken(
      brandPalette.secondary[500],
      brandPalette.secondary[400],
    ),
    inputText: createColorToken(
      brandPalette.primary[500],
      brandPalette.primary[200],
    ),
    inputPlaceholder: createColorToken(
      brandPalette.primary[100],
      brandPalette.primary[600],
    ),
    iconColor: createColorToken(
      brandPalette.primary[300],
      brandPalette.primary[500],
    ),

    // Calendar popup styling
    calendarBg: createColorToken("white", brandPalette.primary[800]),
    calendarBorder: createColorToken(
      brandPalette.primary[100],
      brandPalette.primary[700],
    ),
    calendarShadow: createColorToken(
      "0px 4px 12px rgba(18, 18, 113, 0.08)",
      "0px 4px 12px rgba(0, 0, 0, 0.3)",
    ),

    // Calendar header
    headerText: createColorToken(
      brandPalette.primary[700],
      brandPalette.primary[200],
    ),

    // Calendar days
    dayName: createColorToken(
      brandPalette.primary[400],
      brandPalette.primary[500],
    ),
    dayText: createColorToken(
      brandPalette.primary[700],
      brandPalette.primary[200],
    ),
    dayBg: createColorToken("transparent", "transparent"),
    dayHoverBg: createColorToken(
      brandPalette.primary[25],
      brandPalette.primary[700],
    ),
    dayTodayBg: createColorToken(
      brandPalette.primary[50],
      brandPalette.primary[700],
    ),
    daySelectedBg: createColorToken(
      brandPalette.secondary[500],
      brandPalette.secondary[600],
    ),
    daySelectedText: createColorToken("white", brandPalette.primary[50]),
    dayDisabledText: createColorToken(
      brandPalette.primary[200],
      brandPalette.primary[600],
    ),
    scrollbarThumb: createColorToken(
      brandPalette.primary[100],
      brandPalette.primary[600],
    ),
  },
  dropdown: {
    // Dropdown menu styling
    bg: createColorToken("white", brandPalette.primary[800]),
    border: createColorToken(
      brandPalette.primary[50],
      brandPalette.primary[700],
    ),
    shadow: createColorToken(
      "0px 4px 12px rgba(10, 13, 18, 0.1)",
      "0px 4px 12px rgba(0, 0, 0, 0.2)",
    ),
    itemBg: createColorToken("transparent", "transparent"),
    itemBgHover: createColorToken(
      brandPalette.primary[25],
      brandPalette.primary[700],
    ),
    itemBgSelected: createColorToken(
      brandPalette.primary[50],
      brandPalette.primary[700],
    ),
    scrollbarThumb: createColorToken(
      brandPalette.primary[100],
      brandPalette.primary[600],
    ),
  },
  kanban: {
    // Board background
    boardBg: createColorToken(
      brandPalette.primary[25],
      brandPalette.primary[900],
    ),

    // Column container styling
    columnBg: createColorToken("white", brandPalette.primary[800]),
    columnBorder: createColorToken(
      brandPalette.primary[50],
      brandPalette.primary[700],
    ),
    columnPadding: createColorToken(
      brandPalette.primary[25],
      brandPalette.primary[800],
    ),

    // Column header
    headerText: createColorToken(
      brandPalette.primary[500],
      brandPalette.primary[200],
    ),
    headerCountText: createColorToken(
      brandPalette.secondary[500],
      brandPalette.secondary[300],
    ),

    // Task card styling
    cardBg: createColorToken("white", brandPalette.primary[900]),
    cardBorder: createColorToken(
      brandPalette.primary[50],
      brandPalette.primary[700],
    ),
    cardText: createColorToken(
      brandPalette.primary[500],
      brandPalette.primary[200],
    ),
    cardDescriptionText: createColorToken(
      brandPalette.primary[500],
      brandPalette.primary[200],
    ),
    cardShadow: createColorToken(
      "0px 1px 2px 0px rgba(244, 244, 250, 1)",
      "0px 1px 2px 0px rgba(0, 0, 0, 0.2)",
    ),

    // Priority badge colors
    priorityLowBg: createColorToken("#83c371", "#7cb366"),
    priorityMediumBg: createColorToken("#ea965e", "#d68550"),
    priorityHighBg: createColorToken("#ea5e60", "#d15557"),
    priorityText: createColorToken("white", "white"),

    // Add column button
    addColumnBg: createColorToken(
      brandPalette.primary[25],
      brandPalette.primary[800],
    ),
    addColumnBorder: createColorToken(
      brandPalette.primary[50],
      brandPalette.primary[700],
    ),
    addColumnText: createColorToken(
      brandPalette.primary[500],
      brandPalette.primary[200],
    ),

    // Plus icon styling
    plusIconColor: createColorToken(
      brandPalette.primary[500],
      brandPalette.primary[300],
    ),
    // Kanban spacing tokens
    boardPadding: createColorToken("0", "0"),
    columnGap: createColorToken("21px", "21px"),
    columnWidth: createColorToken("295px", "295px"),
    columnOuterPadding: createColorToken("10px", "10px"),
    columnInnerPadding: createColorToken("21px", "21px"),
    cardGap: createColorToken("10px", "10px"),
    cardPadding: createColorToken("21px", "21px"),
    metadataGap: createColorToken("6px", "6px"),
    elementGap: createColorToken("12px", "12px"),

    // Kanban border radius tokens
    columnOuterRadius: createColorToken("16px", "16px"),
    columnInnerRadius: createColorToken("8px", "8px"),
    cardRadius: createColorToken("14px", "14px"),
    badgeRadius: createColorToken("10px", "10px"),
    scrollbarRadius: createColorToken("4px", "4px"),

    // Kanban typography tokens
    cardTitleSize: createColorToken("14px", "14px"),
    cardTitleWeight: createColorToken("600", "600"),
    cardDescSize: createColorToken("12px", "12px"),
    cardDescWeight: createColorToken("300", "300"),
    cardDescLineHeight: createColorToken("1.625", "1.625"),
    badgeSize: createColorToken("10px", "10px"),
    badgeWeight: createColorToken("500", "500"),
    badgeLetterSpacing: createColorToken("-0.1px", "-0.1px"),
    dateTextSize: createColorToken("12px", "12px"),

    // Kanban hover/shadow tokens
    cardHoverShadow: createColorToken(
      "0 4px 8px rgba(0, 0, 0, 0.15)",
      "0 4px 8px rgba(0, 0, 0, 0.3)",
    ),
    cardDefaultShadow: createColorToken(
      "0 1px 2px 0px rgba(244, 244, 250, 1)",
      "0 1px 2px 0px rgba(0, 0, 0, 0.2)",
    ),
    cardHoverTransform: createColorToken(
      "translateY(-2px)",
      "translateY(-2px)",
    ),
  },
  dialog: {
    // Dialog overlay
    overlayBg: createColorToken("rgba(0, 0, 0, 0.5)", "rgba(0, 0, 0, 0.5)"),

    // Dialog container
    containerBg: createColorToken("white", brandPalette.primary[800]),

    // Close button
    closeButtonBg: createColorToken("white", brandPalette.primary[800]),
    closeButtonShadow: createColorToken(
      "0 1px 2px 0px rgba(244, 244, 250, 1)",
      "0 1px 2px 0px rgba(0, 0, 0, 0.2)",
    ),
    closeButtonHoverShadow: createColorToken(
      "0 4px 8px rgba(0, 0, 0, 0.15)",
      "0 4px 8px rgba(0, 0, 0, 0.2)",
    ),

    // Form elements
    focusShadowColor: createColorToken(
      "rgba(91, 69, 255, 0.1)",
      "rgba(91, 69, 255, 0.15)",
    ),
    tagBgColor: createColorToken(
      "rgba(91, 69, 255, 0.1)",
      "rgba(91, 69, 255, 0.15)",
    ),
  },
  /** Share dialog (board/workspace): semantic tokens for all surfaces and text */
  shareDialog: {
    dialogBg: createColorToken("white", brandPalette.primary[800]),
    dialogBorder: createColorToken(
      brandPalette.primary[50],
      brandPalette.primary[700],
    ),
    dialogShadow: createColorToken(
      "0px 4px 12px rgba(18, 18, 113, 0.1)",
      "0px 4px 12px rgba(0, 0, 0, 0.3)",
    ),
    title: createColorToken(
      brandPalette.primary[500],
      brandPalette.primary[200],
    ),
    subtitle: createColorToken(
      brandPalette.secondary[500],
      brandPalette.primary[500],
    ),
    emailLabel: createColorToken(
      brandPalette.primary[700],
      brandPalette.primary[200],
    ),
    inputBg: createColorToken("white", brandPalette.primary[900]),
    inputBorder: createColorToken(
      brandPalette.primary[50],
      brandPalette.primary[700],
    ),
    inputBorderFocus: createColorToken(
      brandPalette.secondary[500],
      brandPalette.secondary[400],
    ),
    inputText: createColorToken(
      brandPalette.primary[800],
      brandPalette.primary[300],
    ),
    inputPlaceholder: createColorToken(
      brandPalette.primary[100],
      brandPalette.primary[600],
    ),
    memberTagBg: createColorToken(
      brandPalette.secondary[50],
      brandPalette.secondary[800],
    ),
    memberTagText: createColorToken(
      brandPalette.secondary[700],
      brandPalette.secondary[200],
    ),
    shareButtonBg: createColorToken(
      brandPalette.secondary[500],
      brandPalette.secondary[600],
    ),
    shareButtonText: createColorToken("white", brandPalette.primary[50]),
    shareButtonShadow: createColorToken(
      "0px 1px 2px 0px rgba(10, 13, 18, 0.05)",
      "0px 1px 2px 0px rgba(10, 13, 18, 0.1)",
    ),
    tabActiveBg: createColorToken(
      brandPalette.secondary[500],
      brandPalette.secondary[600],
    ),
    tabActiveText: createColorToken("white", brandPalette.primary[50]),
    tabInactiveBg: createColorToken(
      brandPalette.primary[25],
      brandPalette.primary[800],
    ),
    tabInactiveText: createColorToken(
      brandPalette.primary[300],
      brandPalette.primary[500],
    ),
    tabInactiveHoverBg: createColorToken(
      "rgba(255, 255, 255, 0.6)",
      "rgba(0, 0, 0, 0.2)",
    ),
    tabInactiveActiveBg: createColorToken(
      "rgba(255, 255, 255, 0.8)",
      "rgba(0, 0, 0, 0.3)",
    ),
    inputFocusRing: createColorToken(
      "rgba(91, 69, 255, 0.1)",
      "rgba(91, 69, 255, 0.15)",
    ),
    scrollbarTrack: createColorToken(
      brandPalette.primary[50],
      brandPalette.primary[700],
    ),
    scrollbarThumb: createColorToken(
      brandPalette.primary[200],
      brandPalette.primary[600],
    ),
    scrollbarThumbHover: createColorToken(
      brandPalette.primary[300],
      brandPalette.primary[500],
    ),
    memberItemBg: createColorToken(
      brandPalette.primary[25],
      brandPalette.primary[800],
    ),
    memberItemBorder: createColorToken(
      brandPalette.primary[50],
      brandPalette.primary[700],
    ),
    memberName: createColorToken(
      brandPalette.primary[500],
      brandPalette.primary[200],
    ),
    memberEmail: createColorToken(
      brandPalette.primary[300],
      brandPalette.primary[500],
    ),
    /** Member row card (list item): background, border, shadow */
    memberCardBg: createColorToken("white", brandPalette.primary[800]),
    memberCardBorder: createColorToken(
      brandPalette.primary[50],
      brandPalette.primary[700],
    ),
    memberCardBorderHover: createColorToken(
      brandPalette.primary[50],
      brandPalette.primary[700],
    ),
    memberCardShadow: createColorToken(
      "0px 1px 2px 0px rgba(0, 0, 0, 0.05)",
      "0px 1px 2px 0px rgba(0, 0, 0, 0.15)",
    ),
    memberCardShadowHover: createColorToken(
      "0px 2px 4px 0px rgba(0, 0, 0, 0.08)",
      "0px 2px 4px 0px rgba(0, 0, 0, 0.2)",
    ),
    roleMenuBg: createColorToken("white", brandPalette.primary[900]),
    roleMenuBorder: createColorToken(
      brandPalette.primary[50],
      brandPalette.primary[700],
    ),
    roleMenuText: createColorToken(
      brandPalette.primary[500],
      brandPalette.primary[200],
    ),
    roleMenuIcon: createColorToken(
      brandPalette.primary[500],
      brandPalette.primary[200],
    ),
    memberMenuContentBg: createColorToken("white", brandPalette.primary[900]),
    memberMenuContentBorder: createColorToken(
      brandPalette.primary[50],
      brandPalette.primary[700],
    ),
    memberMenuContentShadow: createColorToken(
      "0px 4px 12px rgba(18, 18, 113, 0.08)",
      "0px 4px 12px rgba(0, 0, 0, 0.2)",
    ),
    memberMenuItemText: createColorToken(
      brandPalette.primary[500],
      brandPalette.primary[200],
    ),
    memberMenuSelectedItemText: createColorToken(
      brandPalette.secondary[500],
      brandPalette.secondary[300],
    ),
    memberMenuSelectedItemIcon: createColorToken(
      brandPalette.secondary[500],
      brandPalette.secondary[300],
    ),
    memberMenuSeparatorBorder: createColorToken(
      brandPalette.primary[50],
      brandPalette.primary[700],
    ),
    memberMenuDestructiveItemText: createColorToken(
      brandPalette.destructive[500],
      brandPalette.destructive[600],
    ),
    clipboardInputBg: createColorToken(
      brandPalette.primary[25],
      brandPalette.primary[800],
    ),
    clipboardInputBorder: createColorToken(
      brandPalette.primary[50],
      brandPalette.primary[700],
    ),
    clipboardInputText: createColorToken(
      brandPalette.primary[200],
      brandPalette.primary[600],
    ),
    copyLinkButtonBg: createColorToken(
      brandPalette.secondary[50],
      brandPalette.secondary[800],
    ),
    copyLinkButtonText: createColorToken(
      brandPalette.secondary[700],
      brandPalette.secondary[200],
    ),
    copyLinkIcon: createColorToken(
      brandPalette.secondary[500],
      brandPalette.secondary[300],
    ),
    avatarBg: createColorToken(
      brandPalette.secondary[500],
      brandPalette.secondary[600],
    ),
    avatarPlaceholderBorder: createColorToken(
      brandPalette.primary[100],
      brandPalette.primary[600],
    ),
    avatarPlaceholderIcon: createColorToken(
      brandPalette.primary[300],
      brandPalette.primary[500],
    ),
    avatarFallbackText: createColorToken("white", brandPalette.primary[50]),
    closeIcon: createColorToken(
      brandPalette.primary[400],
      brandPalette.primary[400],
    ),
    closeIconHover: createColorToken(
      brandPalette.primary[600],
      brandPalette.primary[200],
    ),
  },
  /** Notification drawer: semantic tokens for app notifications panel (Figma 614-633) */
  notificationDrawer: {
    drawerBg: createColorToken("white", brandPalette.primary[800]),
    headerBellIcon: createColorToken(
      brandPalette.primary[500],
      brandPalette.primary[200],
    ),
    titleText: createColorToken(
      brandPalette.primary[500],
      brandPalette.primary[200],
    ),
    badgeBg: createColorToken(
      brandPalette.destructive[500],
      brandPalette.destructive[600],
    ),
    badgeText: createColorToken("white", brandPalette.primary[50]),
    headerCloseIcon: createColorToken(
      brandPalette.primary[200],
      brandPalette.primary[500],
    ),
    divider: createColorToken(
      brandPalette.primary[50],
      brandPalette.primary[700],
    ),
    actionLinkMarkRead: createColorToken(
      brandPalette.secondary[500],
      brandPalette.primary[200],
    ),
    actionLinkClearAll: createColorToken(
      brandPalette.primary[200],
      brandPalette.primary[500],
    ),
    itemBgDefault: createColorToken("white", brandPalette.primary[800]),
    itemBgAlt: createColorToken(
      brandPalette.secondary[25],
      brandPalette.secondary[800],
    ),
    itemBgHover: createColorToken(
      brandPalette.primary[25],
      brandPalette.primary[700],
    ),
    itemIconContainerBg: createColorToken(
      brandPalette.secondary[50],
      brandPalette.secondary[800],
    ),
    itemIconContainerBgDefault: createColorToken(
      brandPalette.primary[25],
      brandPalette.primary[800],
    ),
    itemIconContainerBorder: createColorToken(
      brandPalette.primary[100],
      brandPalette.primary[700],
    ),
    itemIcon: createColorToken(
      brandPalette.secondary[500],
      brandPalette.secondary[300],
    ),
    itemTitleText: createColorToken(
      brandPalette.primary[500],
      brandPalette.primary[200],
    ),
    itemDescriptionText: createColorToken(
      brandPalette.primary[300],
      brandPalette.primary[500],
    ),
    itemTimestampText: createColorToken(
      brandPalette.primary[200],
      brandPalette.primary[600],
    ),
    unreadIndicator: createColorToken(
      brandPalette.destructive[500],
      brandPalette.destructive[600],
    ),
    viewDetailLinkText: createColorToken(
      brandPalette.secondary[500],
      brandPalette.secondary[300],
    ),
    itemDismissIcon: createColorToken(
      brandPalette.primary[300],
      brandPalette.primary[500],
    ),
    footerLinkText: createColorToken(
      brandPalette.primary[500],
      brandPalette.primary[200],
    ),
    footerChevronIcon: createColorToken(
      brandPalette.primary[500],
      brandPalette.primary[200],
    ),
  },
  filterDrawer: {
    // Drawer layout
    drawerBg: createColorToken("white", brandPalette.primary[800]),
    headerBg: createColorToken("white", brandPalette.primary[800]),
    footerBg: createColorToken("white", brandPalette.primary[800]),
    divider: createColorToken(
      brandPalette.primary[50],
      brandPalette.primary[700],
    ),

    // Header
    headerIcon: createColorToken(
      brandPalette.primary[500],
      brandPalette.primary[200],
    ),
    titleText: createColorToken(
      brandPalette.primary[500],
      brandPalette.primary[200],
    ),
    closeIcon: createColorToken(
      brandPalette.primary[200],
      brandPalette.primary[500],
    ),

    // Filter sections
    labelText: createColorToken(
      brandPalette.primary[500],
      brandPalette.primary[200],
    ),

    // Filter options
    optionBg: createColorToken("white", brandPalette.primary[900]),
    optionBgHover: createColorToken(
      brandPalette.primary[25],
      brandPalette.primary[700],
    ),
    optionBgSelected: createColorToken(
      brandPalette.secondary[25],
      brandPalette.secondary[900],
    ),
    optionBorder: createColorToken(
      brandPalette.primary[50],
      brandPalette.primary[700],
    ),
    optionBorderHover: createColorToken(
      brandPalette.primary[100],
      brandPalette.primary[600],
    ),
    optionBorderSelected: createColorToken(
      brandPalette.secondary[500],
      brandPalette.secondary[400],
    ),
    optionBorderFocus: createColorToken(
      brandPalette.secondary[500],
      brandPalette.secondary[400],
    ),
    optionText: createColorToken(
      brandPalette.primary[500],
      brandPalette.primary[200],
    ),
    checkboxAccent: createColorToken(
      brandPalette.secondary[500],
      brandPalette.secondary[400],
    ),

    // Scrollbar
    scrollbarThumb: createColorToken(
      brandPalette.primary[100],
      brandPalette.primary[600],
    ),
    scrollbarThumbHover: createColorToken(
      brandPalette.secondary[500],
      brandPalette.secondary[400],
    ),

    // Apply button
    applyButtonBg: createColorToken(
      brandPalette.secondary[500],
      brandPalette.secondary[600],
    ),
    applyButtonBgHover: createColorToken(
      brandPalette.secondary[600],
      brandPalette.secondary[500],
    ),
    applyButtonText: createColorToken("white", brandPalette.primary[50]),
    applyButtonBorder: createColorToken(
      brandPalette.secondary[500],
      brandPalette.secondary[600],
    ),

    // Clear button
    clearButtonBg: createColorToken("white", brandPalette.primary[800]),
    clearButtonBgHover: createColorToken(
      brandPalette.primary[25],
      brandPalette.primary[700],
    ),
    clearButtonText: createColorToken(
      brandPalette.primary[500],
      brandPalette.primary[200],
    ),
    clearButtonBorder: createColorToken(
      brandPalette.primary[100],
      brandPalette.primary[700],
    ),
    clearButtonBorderHover: createColorToken(
      brandPalette.primary[200],
      brandPalette.primary[600],
    ),
  },
  updateAction: {
    // Dialog container layers (triple-layer design)
    containerOuterBg: createColorToken("white", brandPalette.primary[800]),
    containerMiddleBg: createColorToken(
      brandPalette.primary[25],
      brandPalette.primary[800],
    ),
    containerInnerBg: createColorToken("white", brandPalette.primary[800]),
    containerBorder: createColorToken(
      brandPalette.primary[50],
      brandPalette.primary[700],
    ),
    containerShadow: createColorToken(
      "0px 1px 2px 0px rgba(244, 244, 250, 1)",
      "0px 1px 2px 0px rgba(0, 0, 0, 0.2)",
    ),

    // Header - Action name input
    titleInputBg: createColorToken("white", brandPalette.primary[900]),
    titleInputBorder: createColorToken(
      brandPalette.primary[50],
      brandPalette.primary[700],
    ),
    titleInputText: createColorToken(
      brandPalette.primary[500],
      brandPalette.primary[200],
    ),
    titleInputPlaceholder: createColorToken(
      brandPalette.primary[100],
      brandPalette.primary[600],
    ),

    // Close button
    closeIcon: createColorToken(
      brandPalette.primary[100],
      brandPalette.primary[600],
    ),
    closeIconHover: createColorToken(
      brandPalette.primary[500],
      brandPalette.primary[300],
    ),

    // Status badge (Doing)
    statusBadgeBg: createColorToken(
      brandPalette.primary[25],
      brandPalette.primary[800],
    ),
    statusBadgeDot: createColorToken(
      brandPalette.secondary[500],
      brandPalette.secondary[400],
    ),
    statusBadgeText: createColorToken(
      brandPalette.secondary[500],
      brandPalette.secondary[300],
    ),

    // Metadata fields (Priority, Effort, Assignee, Members, Date)
    metadataFieldBg: createColorToken("white", brandPalette.primary[900]),
    metadataFieldBorder: createColorToken(
      brandPalette.primary[50],
      brandPalette.primary[700],
    ),
    metadataFieldBorderHover: createColorToken(
      brandPalette.primary[100],
      brandPalette.primary[600],
    ),
    metadataFieldHoverBg: createColorToken(
      brandPalette.primary[25],
      brandPalette.primary[800],
    ),
    metadataFieldIcon: createColorToken(
      brandPalette.primary[100],
      brandPalette.primary[600],
    ),
    metadataFieldText: createColorToken(
      brandPalette.primary[100],
      brandPalette.primary[600],
    ),

    // Date picker
    dateIcon: createColorToken(
      brandPalette.primary[100],
      brandPalette.primary[600],
    ),
    dateText: createColorToken(
      brandPalette.primary[100],
      brandPalette.primary[600],
    ),

    // Description section
    descriptionLabel: createColorToken(
      brandPalette.primary[500],
      brandPalette.primary[200],
    ),
    descriptionContainerBg: createColorToken(
      "white",
      brandPalette.primary[800],
    ),
    descriptionContainerBorder: createColorToken(
      brandPalette.primary[50],
      brandPalette.primary[700],
    ),

    // Description toolbar
    toolbarBg: createColorToken(
      brandPalette.primary[25],
      brandPalette.primary[800],
    ),
    toolbarBorder: createColorToken(
      brandPalette.primary[50],
      brandPalette.primary[700],
    ),
    toolbarIconButton: createColorToken(
      brandPalette.primary[100],
      brandPalette.primary[600],
    ),
    toolbarIconButtonHover: createColorToken(
      brandPalette.primary[500],
      brandPalette.primary[300],
    ),
    toolbarDivider: createColorToken(
      brandPalette.primary[100],
      brandPalette.primary[600],
    ),

    // Description textarea
    descriptionTextBg: createColorToken("white", brandPalette.primary[900]),
    descriptionTextBorder: createColorToken(
      brandPalette.primary[50],
      brandPalette.primary[700],
    ),
    descriptionTextBorderFocus: createColorToken(
      brandPalette.secondary[500],
      brandPalette.secondary[400],
    ),
    descriptionText: createColorToken(
      brandPalette.primary[500],
      brandPalette.primary[200],
    ),
    descriptionPlaceholder: createColorToken(
      brandPalette.primary[100],
      brandPalette.primary[600],
    ),

    // Tab navigation
    tabContainerBg: createColorToken("white", brandPalette.primary[800]),
    tabContainerBorder: createColorToken(
      brandPalette.primary[50],
      brandPalette.primary[700],
    ),
    tabActiveBg: createColorToken(
      brandPalette.secondary[500],
      brandPalette.secondary[600],
    ),
    tabActiveText: createColorToken(
      brandPalette.primary[25],
      brandPalette.primary[50],
    ),
    tabInactiveBg: createColorToken("white", brandPalette.primary[800]),
    tabInactiveText: createColorToken(
      brandPalette.primary[500],
      brandPalette.primary[200],
    ),
    tabInactiveHoverBg: createColorToken(
      brandPalette.primary[25],
      brandPalette.primary[700],
    ),

    // Checklist section
    checklistLabel: createColorToken(
      brandPalette.primary[500],
      brandPalette.primary[200],
    ),
    checklistAddItemBg: createColorToken("white", brandPalette.primary[900]),
    checklistAddItemBorder: createColorToken(
      brandPalette.primary[50],
      brandPalette.primary[700],
    ),
    checklistAddItemIcon: createColorToken(
      brandPalette.primary[100],
      brandPalette.primary[600],
    ),
    checklistAddItemText: createColorToken(
      brandPalette.primary[100],
      brandPalette.primary[600],
    ),

    // Checklist items
    checklistItemBg: createColorToken("white", brandPalette.primary[900]),
    checklistItemBorder: createColorToken(
      brandPalette.primary[100],
      brandPalette.primary[700],
    ),
    checklistItemText: createColorToken(
      brandPalette.primary[500],
      brandPalette.primary[200],
    ),
    checklistCheckboxBg: createColorToken("white", brandPalette.primary[900]),
    checklistCheckboxBorder: createColorToken(
      brandPalette.primary[100],
      brandPalette.primary[700],
    ),
    checklistCheckboxCheckedBg: createColorToken(
      brandPalette.secondary[500],
      brandPalette.secondary[600],
    ),
    checklistCheckboxCheckedBorder: createColorToken(
      brandPalette.secondary[500],
      brandPalette.secondary[600],
    ),

    // Footer buttons
    footerBg: createColorToken("white", brandPalette.primary[800]),
    footerBorder: createColorToken(
      brandPalette.primary[50],
      brandPalette.primary[700],
    ),
    cancelButtonBg: createColorToken("white", brandPalette.primary[800]),
    cancelButtonBorder: createColorToken(
      brandPalette.primary[50],
      brandPalette.primary[700],
    ),
    cancelButtonText: createColorToken(
      brandPalette.primary[500],
      brandPalette.primary[200],
    ),
    cancelButtonHoverBg: createColorToken(
      brandPalette.primary[25],
      brandPalette.primary[700],
    ),
    saveButtonBg: createColorToken(
      brandPalette.secondary[500],
      brandPalette.secondary[600],
    ),
    saveButtonBgHover: createColorToken(
      brandPalette.secondary[600],
      brandPalette.secondary[500],
    ),
    saveButtonText: createColorToken(
      brandPalette.primary[25],
      brandPalette.primary[50],
    ),
    saveButtonShadow: createColorToken(
      "0px 1px 2px 0px rgba(10, 13, 18, 0.05)",
      "0px 1px 2px 0px rgba(10, 13, 18, 0.1)",
    ),
  },
  /** Members Popover: semantic tokens for assignee and members selection (Figma 849-1323) */
  membersPopover: {
    // Container
    border: createColorToken("#e6e6f2", brandPalette.primary[700]),

    // Header
    titleText: createColorToken("#121271", brandPalette.primary[200]),
    closeIcon: createColorToken(
      brandPalette.primary[400],
      brandPalette.primary[400],
    ),
    closeIconHoverBg: createColorToken(
      brandPalette.primary[25],
      brandPalette.primary[700],
    ),

    // Search Input
    searchBg: createColorToken("#f4f4fa", brandPalette.primary[800]),
    searchBorder: createColorToken("#e6e6f2", brandPalette.primary[700]),
    searchIcon: createColorToken(
      brandPalette.primary[300],
      brandPalette.primary[500],
    ),
    searchPlaceholder: createColorToken("#c7c7e3", brandPalette.primary[600]),

    // Section Labels
    sectionLabel: createColorToken("#6f6fb6", brandPalette.primary[400]),

    // Remove Icon (X on assignee)
    removeIcon: createColorToken(
      brandPalette.primary[400],
      brandPalette.primary[400],
    ),
    removeIconHover: createColorToken(
      brandPalette.destructive[500],
      brandPalette.destructive[600],
    ),

    // Member Item
    memberText: createColorToken("#121271", brandPalette.primary[200]),
    memberItemHoverBg: createColorToken(
      brandPalette.primary[25],
      brandPalette.primary[700],
    ),
  },
  comments: {
    // Comment input area
    inputContainerBg: createColorToken("white", brandPalette.primary[900]),
    inputContainerBorder: createColorToken(
      brandPalette.primary[50],
      brandPalette.primary[700],
    ),
    inputText: createColorToken(
      brandPalette.primary[500],
      brandPalette.primary[200],
    ),
    inputPlaceholder: createColorToken(
      brandPalette.primary[100],
      brandPalette.primary[600],
    ),

    // Input footer
    inputFooterBg: createColorToken(
      brandPalette.primary[25],
      brandPalette.primary[800],
    ),
    inputFooterBorder: createColorToken(
      brandPalette.primary[50],
      brandPalette.primary[700],
    ),

    // Mention button
    mentionButtonText: createColorToken(
      brandPalette.primary[300],
      brandPalette.primary[500],
    ),
    mentionButtonIcon: createColorToken(
      brandPalette.primary[300],
      brandPalette.primary[500],
    ),

    // Character count
    characterCountText: createColorToken(
      brandPalette.primary[100],
      brandPalette.primary[600],
    ),

    // Post button
    postButtonBg: createColorToken(
      brandPalette.secondary[500],
      brandPalette.secondary[600],
    ),
    postButtonBgHover: createColorToken(
      brandPalette.secondary[600],
      brandPalette.secondary[500],
    ),
    postButtonBgDisabled: createColorToken(
      brandPalette.secondary[500],
      brandPalette.secondary[600],
    ),
    postButtonText: createColorToken("white", brandPalette.primary[50]),
    postButtonIcon: createColorToken("white", brandPalette.primary[50]),

    // Comment item
    commentBg: createColorToken(
      brandPalette.primary[25],
      brandPalette.primary[800],
    ),
    commentText: createColorToken(
      brandPalette.primary[500],
      brandPalette.primary[200],
    ),
    commentUserName: createColorToken(
      brandPalette.primary[500],
      brandPalette.primary[200],
    ),
    commentTimestamp: createColorToken(
      brandPalette.primary[100],
      brandPalette.primary[600],
    ),

    // Mention in comment
    mentionBg: createColorToken(
      brandPalette.secondary[100],
      brandPalette.secondary[800],
    ),
    mentionText: createColorToken(
      brandPalette.secondary[500],
      brandPalette.secondary[300],
    ),

    // More menu icon
    moreIcon: createColorToken(
      brandPalette.primary[300],
      brandPalette.primary[500],
    ),
    moreIconHover: createColorToken(
      brandPalette.primary[500],
      brandPalette.primary[200],
    ),

    // Avatar (default)
    avatarBg: createColorToken(
      brandPalette.secondary[500],
      brandPalette.secondary[600],
    ),
    avatarText: createColorToken("white", brandPalette.primary[50]),

    // Edit mode
    editBg: createColorToken("white", brandPalette.primary[900]),
    editBorder: createColorToken(
      brandPalette.secondary[500],
      brandPalette.secondary[400],
    ),
    editFooterBg: createColorToken(
      brandPalette.primary[25],
      brandPalette.primary[800],
    ),
    editFooterBorder: createColorToken(
      brandPalette.primary[50],
      brandPalette.primary[700],
    ),

    // Cancel button (edit mode)
    cancelButtonText: createColorToken(
      brandPalette.primary[300],
      brandPalette.primary[500],
    ),
    cancelButtonIcon: createColorToken(
      brandPalette.primary[300],
      brandPalette.primary[500],
    ),

    // Save button (edit mode)
    saveButtonBg: createColorToken(
      brandPalette.secondary[500],
      brandPalette.secondary[600],
    ),
    saveButtonBgHover: createColorToken(
      brandPalette.secondary[600],
      brandPalette.secondary[500],
    ),
    saveButtonText: createColorToken("white", brandPalette.primary[50]),
    saveButtonIcon: createColorToken("white", brandPalette.primary[50]),

    // Context menu
    menuBg: createColorToken("white", brandPalette.primary[900]),
    menuBorder: createColorToken(
      brandPalette.primary[50],
      brandPalette.primary[700],
    ),
    menuShadow: createColorToken(
      "0px 4px 12px rgba(10, 13, 18, 0.1)",
      "0px 4px 12px rgba(0, 0, 0, 0.2)",
    ),
    menuItemText: createColorToken(
      brandPalette.primary[500],
      brandPalette.primary[200],
    ),
    menuItemBgHover: createColorToken(
      brandPalette.primary[25],
      brandPalette.primary[700],
    ),
    menuItemTextDelete: createColorToken(
      brandPalette.destructive[500],
      brandPalette.destructive[600],
    ),
  },
};
