# Graph Report - propertyark-frontend  (2026-12-29)

## Corpus Check
- Large corpus: 595 files · ~242,054 words. Semantic extraction will be expensive (many Claude tokens). Consider running on a subfolder.

## Summary
- 3449 nodes · 15764 edges · 152 communities (125 shown, 27 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 84 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Admin Feature Vendor
- API Routes Property
- Package Dependencies Json
- Shared UI Components Properties
- Backend Services Auth
- Admin Feature Form
- Admin Feature Vendor
- Vendor Feature Property
- Shared UI Components Dialog
- Authentication Feature Password
- Vendor Feature Blog
- Properties Feature Property
- Messages Feature Support
- Vendor Feature Subscription
- Admin Feature Reports
- Professional-Services Feature Status
- Vendor Feature Professional
- Messages Feature Chat
- Public and Auth Routes Professional
- Newsletter Feature Vendor
- Backend Services Core
- Test Coverage Explore
- Vendor Feature Mortgage
- Admin Feature Dashboard
- Messages Feature Chat
- Backend Services Property
- Admin Routes Auth
- Admin Feature Shortlet
- Authentication Feature Service
- Dashboard Feature Buyer
- Vendor Feature Inspection
- Backend Services Shortlet
- Admin Feature Dashboard
- Properties Feature Property
- Admin Feature Transactions
- Vendor Feature Profile
- Shared UI Components Dashboard
- Backend Services Vendor
- Project Configuration Content
- Admin Feature Google
- Dashboard-Onboarding Feature Spotlight
- Admin Feature Inspection
- Vendor Feature Credit
- Properties Feature Property
- Authentication Feature Register
- Admin Feature Profile
- Admin Feature Property
- Admin Feature Properties
- Shared UI Components Bubble
- Vendor Feature Notifications
- Shared UI Components Marketing
- Public and Auth Routes Properties
- Shared UI Components Blog
- Backend Services Inspection
- Backend Services Credit
- Properties Feature Property
- Vendor Feature Properties
- Shared UI Components Properties
- Vendor Feature Shortlet
- Project Configuration Markupdata
- Properties Feature Property
- Project Configuration Json
- Blog Feature Server
- Admin Feature User
- Admin Feature User
- Shared UI Components Google
- Properties Feature Property
- Project Configuration Animations
- Admin Feature Credit
- Backend Services Reports
- Vendor Feature Property
- Shared UI Components Command
- Admin Feature Notification
- Project Configuration Tsconfig
- Admin Feature Points
- Admin Feature Vendor
- Backend Services Activity
- Vendor Feature Google
- Backend Services Notification
- Admin Feature Notifications
- Admin Feature Reports
- Insights Feature Market
- Admin Feature Notification
- Backend Services Professional
- Shared UI Components About
- Dashboard Feature Sidebar
- Admin Feature Dashboard
- Vendor Feature Onboarding
- Admin Feature User
- Project Documentation Docs
- Admin Routes Users
- Dashboard Feature Buyer
- Backend Services Buyer
- Admin Feature Settings
- Project Configuration Agents
- Project Configuration Agents
- Admin Feature Activity
- Shared UI Components Alert
- Properties Feature Shortlet
- Vendor Feature Finance
- Vendor Feature Dashboard
- Backend Services Newsletter
- Backend Services Contact
- Project Configuration Agents
- Project Configuration Agents
- Dashboard Feature Buyer
- Shared UI Components Marketing
- Package Dependencies Json
- Admin Feature Reports
- Admin Feature Dashboard
- Project Configuration Agents
- Project Configuration Agents
- Project Documentation Docs
- Dashboard Feature Core
- Project Configuration Agents
- Project Configuration Animations
- Messages Feature Preview
- Project Configuration Agents
- Project Configuration Agents
- Project Configuration Content
- Project Configuration Readme
- Properties Feature Recently
- Project Configuration Proxy
- Public Assets Images
- Public Assets Images
- Vendor Routes Settings
- Shared UI Components Carousel
- Authentication Feature Core
- Project Configuration Postcss
- Public Assets Hero
- Public Assets Become
- Public Assets Hero
- Public Assets Hero
- Public Assets Vendor
- Public Assets Property
- Public Assets Property
- Public Assets Property
- Public Assets Propertyark
- Public Assets Propertyark
- Project Configuration Shadcn
- Project Configuration Shadcn
- Public Assets Images
- Public Assets Images
- Public Assets Chuttersnap
- Public Assets File
- Public Assets Globe
- Public Assets Icons8
- Public Assets Next
- Public Assets Property
- Public Assets Vercel
- Public Assets Window
- Public Assets Wooded

## God Nodes (most connected - your core abstractions)
1. `cn()` - 414 edges
2. `Button()` - 410 edges
3. `Card()` - 294 edges
4. `CardContent()` - 278 edges
5. `CardHeader()` - 257 edges
6. `CardTitle()` - 234 edges
7. `Badge()` - 216 edges
8. `lucide-react` - 203 edges
9. `next` - 190 edges
10. `react` - 187 edges

## Surprising Connections (you probably didn't know these)
- `Current honest property photos` --semantically_similar_to--> `Three room angles and one bathroom photo`  [INFERRED] [semantically similar]
  content/blog/how-to-list-property-online-nigeria.md → public/PropertyArk-Photo-Video-Checklist.pdf
- `Current honest property photos` --semantically_similar_to--> `Exterior photos from front and angles`  [INFERRED] [semantically similar]
  content/blog/how-to-list-property-online-nigeria.md → public/PropertyArk-Photo-Video-Checklist.pdf
- `BlogPage()` --indirect_call--> `blogPostSummary()`  [INFERRED]
  src/app/(public)/blog/page.tsx → src/features/blog/server/blog-content.ts
- `PropertyDetailError()` --calls--> `Button()`  [EXTRACTED]
  src/app/(public)/properties/[id]/error.tsx → src/components/ui/button.tsx
- `AlertAction()` --calls--> `cn()`  [EXTRACTED]
  src/components/ui/alert.tsx → src/lib/utils.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Property listing verification** — content_blog_how_to_list_property_online_nigeria_complete_listing, content_blog_property_buying_checklist_nigeria_document_verification, content_blog_same_property_different_prices_nigeria_exact_unit, public_propertyark_photo_video_checklist_outside_photos [INFERRED 0.85]
- **shadcn UI composition** — agents_skills_shadcn_rules_composition_group_composition, agents_skills_shadcn_rules_forms_field_group, agents_skills_shadcn_rules_chat_message_bubble [INFERRED 0.85]

## Communities (152 total, 27 thin omitted)

### Community 0 - "Admin Feature Vendor"
Cohesion: 0.05
Nodes (95): AdminContactsPage(), metadata, InspectionsPage(), metadata, AdminNewsletterPage(), metadata, BuyerInspectionsPage(), VendorFinancePage() (+87 more)

### Community 1 - "API Routes Property"
Cohesion: 0.06
Nodes (69): base64url(), dimension(), GaReport, GaRow, GET(), getFederatedGoogleAccessToken(), getGoogleAccessToken(), json() (+61 more)

### Community 2 - "Package Dependencies Json"
Cohesion: 0.04
Nodes (72): eslintConfig, dependencies, axios@^1.18.1, class-variance-authority@^0.7.1, clsx@^2.1.1, cmdk@^1.1.1, date-fns@^4.4.0, embla-carousel-react@^8.6.0 (+64 more)

### Community 3 - "Shared UI Components Properties"
Cohesion: 0.07
Nodes (36): class-variance-authority, lucide-react, radix-ui, react, sonner, BuyerSettingsPage(), PropertyDetailError(), discoveryLinks (+28 more)

### Community 4 - "Backend Services Auth"
Cohesion: 0.07
Nodes (48): AdminDashboardPage(), metadata, BuyerLayout(), metadata, notificationPathFor(), NotificationsRedirectPage(), metadata, VendorLayout() (+40 more)

### Community 5 - "Admin Feature Form"
Cohesion: 0.11
Nodes (54): BED_OPTIONS, dayAfter(), LOCATIONS, PRICE_RANGES, PROPERTY_CATEGORIES, PropertySearchForm(), PURPOSES, toDateInputValue() (+46 more)

### Community 6 - "Admin Feature Vendor"
Cohesion: 0.10
Nodes (51): ActivityLogPage(), metadata, AdminContactMessagePage(), metadata, TransactionsPage(), BuyerShortletBookingsPage(), BlogPage(), metadata (+43 more)

### Community 7 - "Vendor Feature Property"
Cohesion: 0.06
Nodes (51): AddPropertyPage(), CATEGORY_KEYWORDS, nextPropertyImageName(), propertyImageCategoryFromName(), propertyImageDisplayName(), propertyImageUploadName(), AddPropertyWizard(), addAmenities() (+43 more)

### Community 8 - "Shared UI Components Dialog"
Cohesion: 0.12
Nodes (47): AnimatedDialogIcon(), AnimatedDialogIconProps, SeasonalHeroGreeting(), SeasonalHomepageBanner(), useSeasonalHomePhase(), Dialog(), DialogClose(), DialogContent() (+39 more)

### Community 9 - "Authentication Feature Password"
Cohesion: 0.07
Nodes (43): @hookform/resolvers@^5.4.0, zod@^4.4.3, @hookform/resolvers, react-hook-form, zod, ForgotPasswordPage(), slides, LoginPage() (+35 more)

### Community 10 - "Vendor Feature Blog"
Cohesion: 0.09
Nodes (48): PointsManagementPage(), NotFound(), RECOVERY_LINKS, BlogArticlePage(), VendorProfilePage(), CardDescription(), CardFooter(), CardHeader() (+40 more)

### Community 11 - "Properties Feature Property"
Cohesion: 0.08
Nodes (46): formatPrice(), generateMetadata(), medianPrice(), PropertySeoLandingPage(), PropertySeoLandingPageProps, revalidate, ShortletBookingPage(), generateMetadata() (+38 more)

### Community 12 - "Messages Feature Support"
Cohesion: 0.08
Nodes (45): SupportPage(), Avatar(), AvatarBadge(), AvatarFallback(), AvatarImage(), getRoleChangeRequestTarget(), isRoleChangeRequestFor(), ROLE_CHANGE_REQUESTS (+37 more)

### Community 13 - "Vendor Feature Subscription"
Cohesion: 0.09
Nodes (43): BillingInformation(), CheckoutView(), CheckoutViewProps, PaymentMethods(), PaymentSummary(), SelectedPlanSummary(), StepBadge(), SummaryLine() (+35 more)

### Community 14 - "Admin Feature Reports"
Cohesion: 0.08
Nodes (43): recharts, ReportsPage(), ChartConfig, ChartContainer(), ChartContext, ChartContextProps, ChartLegendContent(), ChartStyle() (+35 more)

### Community 15 - "Professional-Services Feature Status"
Cohesion: 0.09
Nodes (37): metadata, ProfessionalServiceDetailsRoute(), metadata, ProfessionalServicesAdminPage(), BuyerSavedPropertiesPage(), VendorSavedPropertiesPage(), InputGroup(), InputGroupAddon() (+29 more)

### Community 16 - "Vendor Feature Professional"
Cohesion: 0.08
Nodes (34): AdminNotificationSettingsPage(), Checkbox(), FieldDescription(), FieldGroup(), FieldLegend(), FieldSet(), fieldVariants, Label() (+26 more)

### Community 17 - "Messages Feature Chat"
Cohesion: 0.10
Nodes (42): ChatConnectionStatus, chatKeys, propertyTitleFromInquiry(), useChatProperty(), useCreateSupportRequest(), cacheChatParticipant(), getCachedChatParticipant(), ParticipantCache (+34 more)

### Community 18 - "Public and Auth Routes Professional"
Cohesion: 0.09
Nodes (29): ContactPage(), metadata, MarketInsightsPage(), metadata, metadata, PrivacyPolicyPage(), metadata, ProfessionalServicesPage() (+21 more)

### Community 19 - "Newsletter Feature Vendor"
Cohesion: 0.09
Nodes (38): FieldError(), Spinner(), createStaff(), AdminLoginForm(), onSubmit(), submit(), confirmDelete(), confirmDelete() (+30 more)

### Community 20 - "Backend Services Core"
Cohesion: 0.09
Nodes (42): AdminDashboardData, AdminKycFilters, AdminKycRequest, AdminKycStats, AdminProperty, AdminPropertyManagementParams, AdminUsersPageData, ApiEnvelope (+34 more)

### Community 21 - "Test Coverage Explore"
Cohesion: 0.08
Nodes (16): typescript@^5, typescript, dynamic, PDF_FILE_PATH, dynamic, WORKER_FILE_PATH, source, FixedDate (+8 more)

### Community 22 - "Vendor Feature Mortgage"
Cohesion: 0.10
Nodes (36): BuyerMortgagePage(), VendorMortgagePage(), FieldSeparator(), InputGroupText(), Separator(), Slider(), CITY_OPTIONS, formatPrice() (+28 more)

### Community 23 - "Admin Feature Dashboard"
Cohesion: 0.10
Nodes (30): KycReviewRoute(), KycPage(), EditAdminPropertyRoute(), ReportLocationsPage(), Skeleton(), OverviewCards(), AdminEditPropertyPage(), AdminKycPage() (+22 more)

### Community 24 - "Messages Feature Chat"
Cohesion: 0.11
Nodes (34): BuyerMessagesPage(), VendorMessagesPage(), BubbleContent(), InputGroupTextarea(), MarkerContent(), Message(), MessageAvatar(), MessageContent() (+26 more)

### Community 25 - "Backend Services Property"
Cohesion: 0.09
Nodes (31): AvailablePropertiesResponse, PropertyApiItem, PropertyBookedSlotResponse, PropertyMediaResponse, VendorPropertyThumbnail(), VendorPropertyThumbnailProps, propertyImage(), extractFavoriteRows() (+23 more)

### Community 26 - "Admin Routes Auth"
Cohesion: 0.07
Nodes (18): nextConfig, next, metadata, AdminLoginPage(), metadata, AdminRedirectingPage(), metadata, metadata (+10 more)

### Community 27 - "Admin Feature Shortlet"
Cohesion: 0.14
Nodes (34): ShortletBookingDetailsRoute(), ShortletBookingsPage(), Card(), AdminShortletBookingDetailsPage(), BookingDetails(), exportBooking(), DetailsSkeleton(), EmptyDetails() (+26 more)

### Community 28 - "Authentication Feature Service"
Cohesion: 0.10
Nodes (25): GoogleAuthCallbackPage(), COUNTRIES, Country, emptyForm, GoogleAuthCallback(), completeGoogleAuthentication(), parseGoogleUser(), GOOGLE_AUTH_REDIRECT_KEY (+17 more)

### Community 29 - "Dashboard Feature Buyer"
Cohesion: 0.08
Nodes (32): VendorDashboardPage(), getPromptPreferenceServerSnapshot(), getPromptPreferenceSnapshot(), subscribeToPromptPreference(), WhatsAppChatBubble(), WhatsAppIcon(), Badge(), CardAction() (+24 more)

### Community 30 - "Vendor Feature Inspection"
Cohesion: 0.12
Nodes (34): VendorInspectionsPage(), useInspectionConversation(), DetailLabel(), displayInspectionStatus(), InspectionCalendar(), InspectionDetails(), InspectionsSkeleton(), InspectionStats() (+26 more)

### Community 31 - "Backend Services Shortlet"
Cohesion: 0.09
Nodes (34): buyerShortletBookingsQueryKey(), useBuyerShortletBookings(), bookingForStorage(), getStoredBuyerBookings(), isStoredBooking(), replaceStoredBuyerBookings(), storageKey(), storeBuyerBooking() (+26 more)

### Community 32 - "Admin Feature Dashboard"
Cohesion: 0.14
Nodes (29): BuyerPropertiesPage(), DropdownMenuLabel(), Sheet(), SheetContent(), SheetHeader(), SheetOverlay(), SheetPortal(), SheetTitle() (+21 more)

### Community 33 - "Properties Feature Property"
Cohesion: 0.12
Nodes (28): generateMetadata(), getProperty(), getPropertyResults, offerBusinessFunction(), propertyDescription(), PropertyDetailPage(), propertySchemaType(), VendorPropertyPreviewPage() (+20 more)

### Community 34 - "Admin Feature Transactions"
Cohesion: 0.12
Nodes (33): metadata, TransactionDetailsPage(), AdminStatTone, AdminTransactionDetailsPage(), Detail(), displayValue(), csvCell(), date() (+25 more)

### Community 35 - "Vendor Feature Profile"
Cohesion: 0.12
Nodes (20): axios, @tanstack/react-query, useVendorNotificationIndicators, PropertyViewTracker(), addBookingToResult(), favoritesQueryKey(), useFavorites(), useToggleFavorite() (+12 more)

### Community 36 - "Shared UI Components Dashboard"
Cohesion: 0.16
Nodes (22): AdminAccessRequestPage(), metadata, steps, MainNavLink(), Navbar(), NavbarProps, ProfileMenu(), DropdownMenu() (+14 more)

### Community 37 - "Backend Services Vendor"
Cohesion: 0.12
Nodes (31): VendorDashboardData, VendorDashboardStats, VendorInquiry, VendorPerformancePoint, VendorProfile, VendorPropertyStatusPoint, hasKycUploadActivity(), hasRememberedVendorKycSubmission() (+23 more)

### Community 38 - "Project Configuration Content"
Cohesion: 0.07
Nodes (28): Complete property details and costs, How to list property online in Nigeria, Comparable asking prices, Vendor verification and responsive enquiries, Complete purchase cost, Property buying checklist in Nigeria, Independent property document checks, Physical property inspection (+20 more)

### Community 39 - "Admin Feature Google"
Cohesion: 0.10
Nodes (27): GoogleAnalyticsPage(), Progress(), AdminGoogleAnalyticsPage(), exportData(), chartConfig, colors, compact, csvCell() (+19 more)

### Community 40 - "Dashboard-Onboarding Feature Spotlight"
Cohesion: 0.11
Nodes (26): activeSiteAnnouncement, SiteAnnouncement, consumeVendorWelcomeBonus(), hasPendingVendorWelcomeBonus(), normalizeEmail(), PendingVendorWelcome, readPendingWelcome(), DashboardOnboardingContext (+18 more)

### Community 41 - "Admin Feature Inspection"
Cohesion: 0.14
Nodes (27): InspectionDetailsRoute(), metadata, FaqPage(), FAQS, metadata, FaqItem, HELP_TOPICS, HelpCenterBrowser() (+19 more)

### Community 42 - "Vendor Feature Credit"
Cohesion: 0.13
Nodes (25): PaymentCallbackPage(), VendorCreditPointsCallbackPage(), VendorPaymentCallbackPage(), VendorSubscriptionRewardsPage(), BULK_PACKAGES, CreditPointsPayment(), beginCheckout(), handleCalculate() (+17 more)

### Community 43 - "Properties Feature Property"
Cohesion: 0.10
Nodes (28): Price(), RequestDialogProps, RecommendedPropertyCardProps, PropertyCardProps, chartConfig, differenceCopy(), formatCompactPrice(), PriceSummary() (+20 more)

### Community 44 - "Authentication Feature Register"
Cohesion: 0.12
Nodes (27): KycUploadField(), handleFiles(), KycUploadFieldProps, BASE_DEFAULTS, RegisterForm(), continueToVerification(), handleRegistrationError(), handleRegistrationSuccess() (+19 more)

### Community 45 - "Admin Feature Profile"
Cohesion: 0.11
Nodes (26): metadata, SearchPage(), Button(), AdminNotes(), AdminSearchResultsPage(), ErrorResults(), LoadingResults(), NoResults() (+18 more)

### Community 46 - "Admin Feature Property"
Cohesion: 0.12
Nodes (25): PropertyDetailsRoute(), AdminPropertyDetailsPage(), ApprovalDialog(), AuthenticatedPropertyDocument(), DecisionDialog(), DocumentsCard(), downloadAdminDocument(), formatStayTime() (+17 more)

### Community 47 - "Admin Feature Properties"
Cohesion: 0.15
Nodes (25): metadata, PropertiesPage(), AdminPropertiesPage(), exportCsv(), AdminPropertyThumbnail(), FeaturedPlacement(), featuredPlacementState(), filterLabel() (+17 more)

### Community 48 - "Shared UI Components Bubble"
Cohesion: 0.10
Nodes (25): HomepageSeoIntro(), AvatarGroup(), AvatarGroupCount(), Bubble(), BubbleGroup(), BubbleReactions(), bubbleReactionsVariants, bubbleVariants (+17 more)

### Community 49 - "Vendor Feature Notifications"
Cohesion: 0.13
Nodes (23): BuyerNotificationsPage(), VendorNotificationsPage(), BuyerNotifications(), DashboardNotifications(), markAllAsRead(), markOneAsRead(), openNotification(), formatFullDate() (+15 more)

### Community 50 - "Shared UI Components Marketing"
Cohesion: 0.17
Nodes (20): HomePage(), metadata, CtaBanner(), CATEGORIES, ExploreByCategory(), FeaturedProperties(), Hero(), JourneySteps() (+12 more)

### Community 51 - "Public and Auth Routes Properties"
Cohesion: 0.14
Nodes (20): countPhraseOccurrences(), DEFAULT_FILTERS, editDistance(), LISTING_TYPE_MAP, matchesJointVenture(), matchesLocationKeyword(), matchesNormalizedWords(), matchesSearchKeyword() (+12 more)

### Community 52 - "Shared UI Components Blog"
Cohesion: 0.17
Nodes (20): HomepageBlogPosts(), HomepageVideoGuides(), LATEST_VIDEO_GUIDES, Carousel(), CarouselApi, CarouselContent(), CarouselContext, CarouselItem() (+12 more)

### Community 53 - "Backend Services Inspection"
Cohesion: 0.15
Nodes (22): AdminInspectionsResult, booleanFrom(), CompleteInspectionInput, findRecentlyCreatedInquiry(), getAdminVendorInquiryPayloads(), inspectionRows(), issueCountFrom(), normalizeInspection() (+14 more)

### Community 54 - "Backend Services Credit"
Cohesion: 0.15
Nodes (24): ApiRecord, arrayFor(), authorizationUrlFor(), creditPaymentService, CreditPointRules, CreditPurchaseQuote, CreditTransaction, CreditTransactionKind (+16 more)

### Community 55 - "Properties Feature Property"
Cohesion: 0.13
Nodes (19): BLOCKING_BOOKING_STATUSES, getPrice(), normalizeHouseRules(), normalizePropertyListingType(), normalizePropertyMediaUrl(), normalizePropertyResponse(), PROPERTY_IMAGE_FALLBACK, PropertyListingSource (+11 more)

### Community 56 - "Vendor Feature Properties"
Cohesion: 0.13
Nodes (13): VendorPropertiesPage(), VendorShortletBookingsPage(), FeaturedPlacementCountdown(), ShortletBookingManagement(), EMPTY_PROPERTIES, operationalStatus(), operationalStatusVariant(), PROPERTY_STATUSES (+5 more)

### Community 57 - "Shared UI Components Properties"
Cohesion: 0.19
Nodes (16): AboutNavbar(), FaqList(), Collapsible(), CollapsibleContent(), CollapsibleTrigger(), CONTACT_LINK, MAIN_NAV_LINKS, NavLink (+8 more)

### Community 58 - "Vendor Feature Shortlet"
Cohesion: 0.13
Nodes (22): SheetDescription(), SheetFooter(), formatDate(), formatTime(), InspectionDetailsSheet(), TimelineItem(), addUtcMonths(), BookingDetailRow() (+14 more)

### Community 59 - "Project Configuration Markupdata"
Cohesion: 0.09
Nodes (20): Notification, NotificationPreferences, NotificationType, EscrowMilestone, EscrowRecord, InvestmentOpportunity, MortgageApplication, PaymentMethod (+12 more)

### Community 60 - "Properties Feature Property"
Cohesion: 0.16
Nodes (14): GalleryCategoryButton(), PropertyGallery(), PropertyGalleryProps, PropertyImageLightbox(), PropertyImageLightboxContent(), goNext(), goPrev(), handleTouchEnd() (+6 more)

### Community 61 - "Project Configuration Json"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 62 - "Blog Feature Server"
Cohesion: 0.16
Nodes (19): absoluteImageUrl(), BlogArticlePageProps, dynamicParams, formatDate(), generateMetadata(), generateStaticParams(), HomepageBlogPostsProps, BLOG_DIRECTORY (+11 more)

### Community 63 - "Admin Feature User"
Cohesion: 0.19
Nodes (20): AdminInspectionsTable(), FILTERS, formatRange(), InspectionCard(), InspectionDetail(), InspectionEmpty(), InspectionRow(), InspectionStatus() (+12 more)

### Community 64 - "Admin Feature User"
Cohesion: 0.19
Nodes (17): AdminUserPrintReport(), ReportField(), AdminUserStatsCards(), AdminUserStatsProps, statCards, statLabels, userExportOptions, UserExportScope (+9 more)

### Community 65 - "Shared UI Components Google"
Cohesion: 0.14
Nodes (14): next-themes@^0.4.6, next-themes, geistMono, geistSans, metadata, RootLayout(), BackToTopButton(), AnalyticsWindow (+6 more)

### Community 66 - "Properties Feature Property"
Cohesion: 0.17
Nodes (13): BuyerDashboardPage(), FeaturedListings(), SlideInBottom(), BuyerDashboard(), RecommendedPropertyCard(), PropertyCard(), handleTouchEnd(), showNextImage() (+5 more)

### Community 67 - "Project Configuration Animations"
Cohesion: 0.13
Nodes (15): AnimatedElementProps, animationConfig, bounceIn, containerVariants, fadeIn, hoverScale, itemVariants, pageTransition (+7 more)

### Community 68 - "Admin Feature Credit"
Cohesion: 0.15
Nodes (19): AdminCreditGiftHistoryItem, array(), giftHistoryItem(), giftHistoryKey, isCreditGift(), number(), record(), settingsKey (+11 more)

### Community 69 - "Backend Services Reports"
Cohesion: 0.14
Nodes (20): AdminActivity, AdminReportsAnalytics, adminReportsService, asRecord(), buildCategories(), buildLocations(), buildUserGrowth(), countUsers() (+12 more)

### Community 70 - "Vendor Feature Property"
Cohesion: 0.21
Nodes (19): saveDraft(), cleanupExpiredDrafts(), deleteDraftMedia(), deletePropertyDraft(), draftsKey(), getDraftMedia(), getPropertyDraft(), getPropertyDrafts() (+11 more)

### Community 71 - "Shared UI Components Command"
Cohesion: 0.33
Nodes (12): NewAdminPropertyPage(), Command(), CommandEmpty(), CommandGroup(), CommandInput(), CommandItem(), CommandList(), Popover() (+4 more)

### Community 72 - "Admin Feature Notification"
Cohesion: 0.18
Nodes (16): countNewItems(), getSeenMarkersSnapshot(), getServerSeenMarkersSnapshot(), InboxIndicator, inboxIndicatorConfig, latestTimestamp(), parseSeenMarkers(), SeenMarkers (+8 more)

### Community 73 - "Project Configuration Tsconfig"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 74 - "Admin Feature Points"
Cohesion: 0.17
Nodes (15): FieldContent(), FieldTitle(), CreditGiftForm(), resetForm(), sendGift(), submit(), validateGift(), fields (+7 more)

### Community 75 - "Admin Feature Vendor"
Cohesion: 0.23
Nodes (16): Tabs(), TabsContent(), TabsList(), tabsListVariants, TabsTrigger(), DocumentRow(), Info(), PlatformActivity() (+8 more)

### Community 76 - "Backend Services Activity"
Cohesion: 0.20
Nodes (16): useAdminAllActivities(), activityLabels, activityService, activityTitle(), AdminActivityFilters, AdminActivityPage, findActivity(), findPagination() (+8 more)

### Community 77 - "Vendor Feature Google"
Cohesion: 0.16
Nodes (16): handleOpenChange(), showStreetView(), AddressComponent, componentValue(), GoogleAddressAutocomplete(), PlaceAutocompleteElement, PlaceSelectEvent, PlacesLibrary (+8 more)

### Community 78 - "Backend Services Notification"
Cohesion: 0.22
Nodes (17): AdminBulkNotificationPayload, AdminNotificationPayload, AdminNotificationStats, AdminSingleNotificationPayload, asRecord(), findNotificationRows(), findPagination(), getAllMine() (+9 more)

### Community 79 - "Admin Feature Notifications"
Cohesion: 0.21
Nodes (13): NotificationsPage(), AdminNotificationsPage(), markAllAsRead(), markNotificationRead(), buildOperationalNotifications(), dateGroup(), groupNotifications(), NotificationSkeleton() (+5 more)

### Community 80 - "Admin Feature Reports"
Cohesion: 0.21
Nodes (14): TransactionRecord, chartBuckets(), deduplicatedTransactions(), financeDataFromActivities(), percentageChange(), relativeTime(), ReportFinanceData, ReportTransactionFeedItem (+6 more)

### Community 81 - "Insights Feature Market"
Cohesion: 0.23
Nodes (15): average(), bedroomChartConfig, buildBedroomData(), buildCityData(), DashboardSkeleton(), formatCompactCurrency(), formatCurrency(), inventoryChartConfig (+7 more)

### Community 82 - "Admin Feature Notification"
Cohesion: 0.19
Nodes (13): formatInline(), FormattedNotificationMessage(), AdminNotificationItem(), bookingTypes, chatTypes, defaultAction(), financialTypes, formatNotificationTime() (+5 more)

### Community 83 - "Backend Services Professional"
Cohesion: 0.25
Nodes (13): asRecord(), CreateProfessionalServiceInput, documentItems(), documentUrl(), findRequestArray(), findSingleRequest(), normalizeDocuments(), normalizeRequest() (+5 more)

### Community 84 - "Shared UI Components About"
Cohesion: 0.25
Nodes (8): AboutPage(), metadata, AboutHero(), CORE_VALUES, CoreValues(), VisionMission(), WhoWeAre(), BackgroundVideo()

### Community 85 - "Dashboard Feature Sidebar"
Cohesion: 0.29
Nodes (10): SheetClose(), DashboardBrand(), DashboardMobileNavigation(), buyerNavigation, DashboardNavigation(), DashboardNavigationItem, DashboardSidebar(), DashboardUserSummary() (+2 more)

### Community 86 - "Admin Feature Dashboard"
Cohesion: 0.19
Nodes (13): AdminUsersTableProps, AdminGrowthHistory, useAdminDashboard(), useAdminGrowthHistory(), useAdminKycProcessingTime(), useAdminKycRequest(), useAdminKycRequests(), useAdminUsers() (+5 more)

### Community 87 - "Vendor Feature Onboarding"
Cohesion: 0.28
Nodes (11): VendorKycOnboardingPage(), OnboardingFrame(), onboardingSchema, OnboardingSkeleton(), OnboardingValues, Requirement(), StatusPanel(), Step() (+3 more)

### Community 88 - "Admin Feature User"
Cohesion: 0.31
Nodes (10): AdminUserDetail(), EmailVerificationNotice(), ProfileHeader(), SuspensionNotice(), UserProfile(), VendorDetailSkeleton(), ChangeUserRoleButton(), VendorProfileSidebar() (+2 more)

### Community 89 - "Project Documentation Docs"
Cohesion: 0.18
Nodes (9): admin.propertyark.ng hostname, Admin noindex and role checks, ADMIN_SUBDOMAIN_ENABLED, HostAfrica CNAME and Vercel domain, Admin subdomain rollout, Admin Google Analytics setup, GA4 admin reports, Admin and staff traffic exclusion (+1 more)

### Community 90 - "Admin Routes Users"
Cohesion: 0.29
Nodes (7): metadata, UserDetailPage(), metadata, UsersPage(), getUsersListQuery(), getUsersListState(), Query

### Community 91 - "Dashboard Feature Buyer"
Cohesion: 0.26
Nodes (8): BuyerInvestmentsPage(), BuyerInvestmentPortfolio(), currency, PortfolioMetric(), PortfolioSkeleton(), DashboardActions(), quickActions, useBuyerRecentActivities()

### Community 92 - "Backend Services Buyer"
Cohesion: 0.33
Nodes (11): activeInquiryCount(), asRecord(), buyerDashboardService, findActivityRows(), INACTIVE_INQUIRY_STATUSES, inquiryRows(), normalizeActivities(), recentlyViewedPropertyIds() (+3 more)

### Community 93 - "Admin Feature Settings"
Cohesion: 0.31
Nodes (6): AdminSettingsPage(), AdminSecuritySettingsPage(), AdminGeneralSettings(), AdminSecuritySettings(), adminSettingsNavigation, AdminSettingsShell()

### Community 94 - "Project Configuration Agents"
Cohesion: 0.20
Nodes (9): CSS variable design tokens, shadcn customization and theming, OKLCH theme colors, Tailwind version mapping, cn conditional classes, Styling and customization, Layout only className, Semantic styling tokens (+1 more)

### Community 95 - "Project Configuration Agents"
Cohesion: 0.20
Nodes (10): Base render composition, Base versus Radix APIs, Radix asChild composition, Select API differences, ToggleGroup Slider and Accordion differences, Forms and inputs, FieldGroup and Field, Field validation attributes (+2 more)

### Community 96 - "Admin Feature Activity"
Cohesion: 0.38
Nodes (7): ActivityDetailsPage(), metadata, AdminActivityDetailsPage(), Detail(), displayValue(), adminActivityHref(), formatActivityTime()

### Community 97 - "Shared UI Components Alert"
Cohesion: 0.36
Nodes (8): AuthAnnouncementBanner(), ITEMS_PER_GROUP, MARQUEE_GROUPS, Alert(), AlertAction(), AlertDescription(), AlertTitle(), alertVariants

### Community 98 - "Properties Feature Shortlet"
Cohesion: 0.36
Nodes (9): GuestCounter(), ShortletBookingCard(), isUnavailable(), openVendorChat(), rangeContainsUnavailable(), requireAuthentication(), selectDay(), updateCheckIn() (+1 more)

### Community 99 - "Vendor Feature Finance"
Cohesion: 0.27
Nodes (6): FinanceStatusBadge(), currency, dateTime, DetailLine(), TransactionDetails(), VendorFinance()

### Community 100 - "Vendor Feature Dashboard"
Cohesion: 0.31
Nodes (7): formatDate(), initials(), PropertyPrice(), RecentInquiries(), statusVariant(), ZERO_STATS, formatCurrencyParts()

### Community 101 - "Backend Services Newsletter"
Cohesion: 0.29
Nodes (9): api, asRecord(), booleanFrom(), findSubscriberArray(), newsletterService, NewsletterSubscriptionInput, normalizeSubscriber(), textFrom() (+1 more)

### Community 102 - "Backend Services Contact"
Cohesion: 0.33
Nodes (9): asRecord(), ContactMessage, CreateContactMessageInput, findContactArray(), findSingleContact(), getAllContacts(), normalizeContact(), textFrom() (+1 more)

### Community 103 - "Project Configuration Agents"
Cohesion: 0.22
Nodes (8): CLI project information, shadcn MCP server, shadcn MCP registry tools, Registry configuration, Built registry, shadcn registry authoring, Registry dependency addresses, Source registry

### Community 104 - "Project Configuration Agents"
Cohesion: 0.22
Nodes (8): Attachments and Markers, Chat and messaging composition, Message and Bubble composition, MessageScroller anchoring and streaming, Card Tabs and Avatar composition, Component composition, Group based component nesting, UI feedback primitives

### Community 105 - "Dashboard Feature Buyer"
Cohesion: 0.28
Nodes (8): ACTIVE_STATUSES, BUYER_INSPECTIONS_KEY, HISTORY_STATUSES, HistoryStatus, inspectionStatusLabel(), inspectionStatusVariant(), statusLabel(), statusVariant()

### Community 106 - "Shared UI Components Marketing"
Cohesion: 0.32
Nodes (6): framer-motion, STATS, TRUST_POINTS, TrustStats(), StatCounter(), StatCounterProps

### Community 107 - "Package Dependencies Json"
Cohesion: 0.29
Nodes (7): scripts, build, dev, format, format:check, lint, start

### Community 108 - "Admin Feature Reports"
Cohesion: 0.29
Nodes (5): financeSummaryMock, recentReportsMock, revenuePerformanceMock, transactionAnalyticsMock, transactionFeedMock

### Community 109 - "Admin Feature Dashboard"
Cohesion: 0.29
Nodes (6): adminNavigation, growthData, properties, recentActivities, users, verificationQueue

### Community 110 - "Project Configuration Agents"
Cohesion: 0.33
Nodes (5): interface, display_name, icon_large, icon_small, short_description

### Community 111 - "Project Configuration Agents"
Cohesion: 0.33
Nodes (3): shadcn UI skill, shadcn project context, Semantic color tokens

### Community 112 - "Project Documentation Docs"
Cohesion: 0.33
Nodes (4): KYC PROPERTY SUPPORT admin alerts, Backend email notification requirements, POINTS_DEBITED receipt, USER_REGISTERED welcome notification

### Community 113 - "Dashboard Feature Core"
Cohesion: 0.47
Nodes (4): DASHBOARD_ACTIVITIES, DASHBOARD_STATS, DashboardActivity, DashboardStat

### Community 114 - "Project Configuration Agents"
Cohesion: 0.40
Nodes (3): shadcn CLI commands, shadcn CLI reference, Project information fields

### Community 115 - "Project Configuration Animations"
Cohesion: 0.40
Nodes (4): AnimatedContainer FadeIn SlideIn ScaleUp HoverScale, Animation presets and configuration, Animation system, Framer Motion animation system

### Community 116 - "Messages Feature Preview"
Cohesion: 0.40
Nodes (3): buyerConversations, ConversationPreview, vendorConversations

### Community 117 - "Project Configuration Agents"
Cohesion: 0.50
Nodes (3): Next.js agent rules, AGENTS.md reference, Claude agent rules alias

### Community 118 - "Project Configuration Agents"
Cohesion: 0.50
Nodes (4): data-icon placement, Icon usage, Configured icon library, Icon component objects

### Community 119 - "Project Configuration Content"
Cohesion: 0.50
Nodes (3): Blog article template, Draft publication process, Article frontmatter and SEO metadata

### Community 120 - "Project Configuration Readme"
Cohesion: 0.50
Nodes (4): Local development server, PropertyArk frontend, Next.js React and TypeScript stack, Vercel deployment

### Community 121 - "Properties Feature Recently"
Cohesion: 1.00
Nodes (3): getRecentlyViewedPropertyIds(), recordRecentlyViewedProperty(), storageKey()

### Community 122 - "Project Configuration Proxy"
Cohesion: 0.67
Nodes (3): adminResponse(), config, proxy()

### Community 123 - "Public Assets Images"
Cohesion: 0.67
Nodes (3): Contemporary detached house, Residential buildings beside a grassy canal with trees and parked cars, Canal-side residential area

### Community 124 - "Public Assets Images"
Cohesion: 0.67
Nodes (3): Check prices before paying or visiting, PropertyArk graphic: “Same Property. Different Prices? What to check before you pay or visit”, Same property shown with different price tags

## Knowledge Gaps
- **99 isolated node(s):** `Semantic color tokens`, `shadcn project context`, `shadcn CLI commands`, `Project information fields`, `CSS variable design tokens` (+94 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 818 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **27 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `cn()` connect `Shared UI Components Bubble` to `Admin Feature Vendor`, `Shared UI Components Properties`, `Backend Services Auth`, `Admin Feature Form`, `Admin Feature Vendor`, `Vendor Feature Property`, `Shared UI Components Dialog`, `Authentication Feature Password`, `Vendor Feature Blog`, `Properties Feature Property`, `Messages Feature Support`, `Vendor Feature Subscription`, `Admin Feature Reports`, `Professional-Services Feature Status`, `Vendor Feature Professional`, `Public and Auth Routes Professional`, `Newsletter Feature Vendor`, `Vendor Feature Mortgage`, `Admin Feature Dashboard`, `Messages Feature Chat`, `Admin Routes Auth`, `Admin Feature Shortlet`, `Dashboard Feature Buyer`, `Vendor Feature Inspection`, `Admin Feature Dashboard`, `Properties Feature Property`, `Shared UI Components Dashboard`, `Admin Feature Google`, `Admin Feature Inspection`, `Vendor Feature Credit`, `Properties Feature Property`, `Authentication Feature Register`, `Admin Feature Profile`, `Admin Feature Property`, `Admin Feature Properties`, `Vendor Feature Notifications`, `Shared UI Components Marketing`, `Public and Auth Routes Properties`, `Shared UI Components Blog`, `Vendor Feature Properties`, `Shared UI Components Properties`, `Vendor Feature Shortlet`, `Properties Feature Property`, `Blog Feature Server`, `Admin Feature User`, `Admin Feature User`, `Properties Feature Property`, `Shared UI Components Command`, `Admin Feature Points`, `Admin Feature Vendor`, `Admin Feature Notifications`, `Insights Feature Market`, `Admin Feature Notification`, `Shared UI Components About`, `Dashboard Feature Sidebar`, `Vendor Feature Onboarding`, `Dashboard Feature Buyer`, `Admin Feature Settings`, `Shared UI Components Alert`, `Properties Feature Shortlet`, `Vendor Feature Dashboard`, `Dashboard Feature Buyer`, `Vendor Routes Settings`?**
  _High betweenness centrality (0.105) - this node is a cross-community bridge._
- **What connects `Semantic color tokens`, `shadcn project context`, `shadcn CLI commands` to the rest of the system?**
  _99 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Admin Feature Vendor` be split into smaller, more focused modules?**
  _Cohesion score 0.05237904838064774 - nodes in this community are weakly interconnected._
- **Why does `next` connect `Admin Routes Auth` to `Admin Feature Vendor`, `API Routes Property`, `Package Dependencies Json`, `Shared UI Components Properties`, `Backend Services Auth`, `Admin Feature Form`, `Admin Feature Vendor`, `Vendor Feature Property`, `Shared UI Components Dialog`, `Authentication Feature Password`, `Vendor Feature Blog`, `Properties Feature Property`, `Messages Feature Support`, `Admin Feature Reports`, `Professional-Services Feature Status`, `Vendor Feature Professional`, `Messages Feature Chat`, `Public and Auth Routes Professional`, `Newsletter Feature Vendor`, `Vendor Feature Mortgage`, `Admin Feature Dashboard`, `Messages Feature Chat`, `Backend Services Property`, `Admin Feature Shortlet`, `Authentication Feature Service`, `Dashboard Feature Buyer`, `Admin Feature Dashboard`, `Properties Feature Property`, `Admin Feature Transactions`, `Vendor Feature Profile`, `Shared UI Components Dashboard`, `Dashboard-Onboarding Feature Spotlight`, `Admin Feature Inspection`, `Vendor Feature Credit`, `Authentication Feature Register`, `Admin Feature Profile`, `Admin Feature Property`, `Admin Feature Properties`, `Vendor Feature Notifications`, `Shared UI Components Marketing`, `Public and Auth Routes Properties`, `Shared UI Components Blog`, `Vendor Feature Properties`, `Shared UI Components Properties`, `Properties Feature Property`, `Blog Feature Server`, `Shared UI Components Google`, `Properties Feature Property`, `Shared UI Components Command`, `Admin Feature Notification`, `Admin Feature Vendor`, `Insights Feature Market`, `Admin Feature Notification`, `Shared UI Components About`, `Dashboard Feature Sidebar`, `Vendor Feature Onboarding`, `Admin Feature User`, `Admin Routes Users`, `Dashboard Feature Buyer`, `Admin Feature Settings`, `Admin Feature Activity`, `Shared UI Components Alert`, `Vendor Feature Finance`, `Vendor Feature Dashboard`, `Dashboard Feature Buyer`, `Project Configuration Proxy`?**
  _High betweenness centrality (0.101) - this node is a cross-community bridge._
- **Should `API Routes Property` be split into smaller, more focused modules?**
  _Cohesion score 0.05802469135802469 - nodes in this community are weakly interconnected._
- **Why does `Button()` connect `Admin Feature Profile` to `Admin Feature Vendor`, `Shared UI Components Properties`, `Backend Services Auth`, `Admin Feature Form`, `Admin Feature Vendor`, `Vendor Feature Property`, `Shared UI Components Dialog`, `Authentication Feature Password`, `Vendor Feature Blog`, `Properties Feature Property`, `Messages Feature Support`, `Vendor Feature Subscription`, `Admin Feature Reports`, `Professional-Services Feature Status`, `Vendor Feature Professional`, `Public and Auth Routes Professional`, `Newsletter Feature Vendor`, `Vendor Feature Mortgage`, `Admin Feature Dashboard`, `Messages Feature Chat`, `Admin Feature Shortlet`, `Authentication Feature Service`, `Dashboard Feature Buyer`, `Vendor Feature Inspection`, `Admin Feature Dashboard`, `Properties Feature Property`, `Admin Feature Transactions`, `Vendor Feature Profile`, `Shared UI Components Dashboard`, `Admin Feature Google`, `Dashboard-Onboarding Feature Spotlight`, `Admin Feature Inspection`, `Vendor Feature Credit`, `Authentication Feature Register`, `Admin Feature Property`, `Admin Feature Properties`, `Shared UI Components Bubble`, `Vendor Feature Notifications`, `Shared UI Components Marketing`, `Public and Auth Routes Properties`, `Shared UI Components Blog`, `Vendor Feature Properties`, `Shared UI Components Properties`, `Vendor Feature Shortlet`, `Properties Feature Property`, `Blog Feature Server`, `Admin Feature User`, `Admin Feature User`, `Properties Feature Property`, `Shared UI Components Command`, `Admin Feature Points`, `Admin Feature Vendor`, `Vendor Feature Google`, `Admin Feature Notifications`, `Insights Feature Market`, `Admin Feature Notification`, `Dashboard Feature Sidebar`, `Vendor Feature Onboarding`, `Admin Feature User`, `Dashboard Feature Buyer`, `Admin Feature Settings`, `Admin Feature Activity`, `Shared UI Components Alert`, `Properties Feature Shortlet`, `Vendor Feature Finance`, `Vendor Feature Dashboard`, `Dashboard Feature Buyer`?**
  _High betweenness centrality (0.086) - this node is a cross-community bridge._
- **Should `Package Dependencies Json` be split into smaller, more focused modules?**
  _Cohesion score 0.035789473684210524 - nodes in this community are weakly interconnected._