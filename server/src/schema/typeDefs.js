export const typeDefs = `#graphql
  type User {
    id: ID!
    name: String!
    email: String!
    phone: String
    avatar: String
    authProvider: String!
    isVerified: Boolean!
    role: String!
    managedPackageId: ID
    createdAt: String
  }

  type AuthPayload {
    token: String!
    user: User!
  }

  type HotelPaymentConfig {
    paymentType: String
    hotelUpiId: String
    hotelAccountName: String
    bankName: String
    bankBranch: String
    accountNumber: String
    accountType: String
    ifscCode: String
    qrImageUrl: String
    hotelCustomQrImage: String
    isBankVerified: Boolean
  }

  type HotelReply {
    comment: String
    repliedAt: String
  }

  type HotelVerificationDetails {
    businessLicense: String
    managerIdType: String
    managerIdNumber: String
    propertyWebsite: String
    submittedAt: String
    verifiedAt: String
    verifiedBy: String
    rejectionReason: String
  }

  type DestinationRoomType {
    name: String!
    type: String
    description: String
    size: String
    bed: String
    capacity: String
    pricePerNight: String
    badge: String
    amenities: [String!]!
    images: [String!]
  }

  type Destination {
    id: ID!
    slug: String!
    name: String!
    title: String!
    location: String
    country: String
    countryCode: String
    latitude: Float
    longitude: Float
    about: String
    heroImage: String!
    places: [String!]!
    things: [String!]!
    food: [String!]!
    travelInfo: [String!]!
    mapEmbedUrl: String
    gallery: [String!]!
    roomTypes: [DestinationRoomType!]
    packages: [Package!]
    reviews: [Review!]
  }

  type RoomOption {
    type: String!
    priceMultiplier: Float
    features: [String!]
    availableCount: Int
    isSoldOut: Boolean
  }

  type Package {
    id: ID!
    destinationId: ID!
    destinationSlug: String!
    destination: Destination
    packageName: String!
    title: String
    description: String
    price: Float!
    days: Int!
    nights: Int!
    hotel: String!
    managerName: String
    managerEmail: String
    managerPhone: String
    partnerStatus: String
    verificationDetails: HotelVerificationDetails
    paymentConfig: HotelPaymentConfig
    images: [String!]!
    inclusions: [String!]
    roomOptions: [RoomOption]
    rating: Float
    reviews: [Review!]
  }

  type Booking {
    id: ID!
    bookingReference: String
    userId: ID!
    user: User
    packageId: ID!
    package: Package
    guestName: String!
    guestEmail: String!
    guestPhone: String!
    address: String
    city: String
    country: String
    checkIn: String!
    checkOut: String
    guests: Int!
    rooms: Int!
    roomType: String
    idType: String
    idNumber: String
    specialRequests: [String!]
    totalPrice: Float!
    paymentMethod: String!
    paymentStatus: String!
    bookingStatus: String!
    transactionId: String
    whatsappUrl: String
    createdAt: String
  }

  type Review {
    id: ID!
    userId: ID!
    user: User
    destinationId: ID
    packageId: ID
    package: Package
    bookingId: ID
    reviewTitle: String
    rating: Int!
    comment: String!
    isVerifiedStay: Boolean
    hotelReply: HotelReply
    createdAt: String
  }

  type DestinationStat {
    slug: String!
    name: String!
    totalHotels: Int!
    liveHotels: Int!
    pendingHotels: Int!
    delistedHotels: Int!
    totalRooms: Int!
    totalBookings: Int!
    revenue: Float!
  }

  type PlatformStats {
    liveActiveUsers: Int!
    totalUsers: Int!
    totalHotels: Int!
    approvedHotels: Int!
    pendingHotels: Int!
    delistedHotels: Int!
    totalRooms: Int!
    totalBookings: Int!
    totalRevenue: Float!
    destinations: [DestinationStat!]!
  }

  type Query {
    me: User
    destinations: [Destination!]!
    destination(id: ID, slug: String): Destination
    packages(destinationId: ID, destinationSlug: String): [Package!]!
    package(id: ID!): Package
    myBookings: [Booking!]!
    booking(id: ID!): Booking
    myWishlist: [Destination!]!
    destinationReviews(destinationId: ID!): [Review!]!
    packageReviews(packageId: ID!): [Review!]!

    # Hotel Partner Isolated Query
    getPartnerBookings(status: String): [Booking!]!
    getPendingPartners: [Package!]!

    # Super Admin Platform Governance Queries
    getPlatformStats(destinationSlug: String): PlatformStats!
    getAllPlatformHotels(status: String, search: String, destinationSlug: String): [Package!]!
    getAllPlatformUsers(role: String, search: String): [User!]!
    getAllPlatformBookings(limit: Int): [Booking!]!
  }

  input CreateBookingInput {
    packageId: ID!
    guestName: String!
    guestEmail: String!
    guestPhone: String!
    address: String
    city: String
    country: String
    checkIn: String!
    checkOut: String
    guests: Int!
    rooms: Int!
    roomType: String
    idType: String
    idNumber: String
    specialRequests: [String!]
    paymentMethod: String!
    transactionId: String
    totalPrice: Float!
  }

  input HotelPartnerInput {
    hotelName: String!
    destinationSlug: String!
    managerName: String!
    managerEmail: String!
    managerPhone: String!
    password: String!
    businessLicense: String
    managerIdType: String
    managerIdNumber: String
    propertyWebsite: String
    hotelUpiId: String
    hotelAccountName: String
    bankName: String
    bankBranch: String
    accountNumber: String
    accountType: String
    ifscCode: String
    hotelCustomQrImage: String
    isBankVerified: Boolean
    basePrice: Float!
    description: String
    hotelImage: String
    roomImages: [String]
  }

  input PartnerPaymentInput {
    hotelUpiId: String
    hotelAccountName: String
    bankName: String
    bankBranch: String
    accountNumber: String
    accountType: String
    ifscCode: String
    hotelCustomQrImage: String
    isBankVerified: Boolean
  }

  type Mutation {
    # Auth
    register(name: String!, email: String!, password: String!, phone: String): AuthPayload!
    login(email: String!, password: String!): AuthPayload!
    googleLogin(idToken: String!, name: String, email: String, picture: String): AuthPayload!
    verifyOtp(email: String!, otp: String!): AuthPayload!

    # Hotel Partner Self-Registration & Management
    registerHotelPartner(input: HotelPartnerInput!): AuthPayload!
    updateRoomStock(packageId: ID!, roomType: String!, isSoldOut: Boolean!, count: Int): Package!
    updatePartnerPaymentConfig(packageId: ID!, input: PartnerPaymentInput!): Package!
    verifyHotelPartner(packageId: ID!, status: String!, reason: String): Package!

    # Super Admin Platform Governance Actions
    toggleHotelListing(packageId: ID!, action: String!, reason: String): Package!
    deleteHotelPartner(packageId: ID!): Boolean!
    pingActiveSession(sessionId: String): Boolean!

    # Booking Guarded (Requires login)
    createBooking(input: CreateBookingInput!): Booking!
    cancelBooking(id: ID!): Booking!
    updateBookingStatus(id: ID!, status: String!): Booking!

    # Verified Reviews Guarded (Anti-fraud: hotel cannot review itself; user must have confirmed booking)
    addVerifiedReview(packageId: ID!, bookingId: ID!, rating: Int!, comment: String!, title: String): Review!
    replyToReview(reviewId: ID!, comment: String!): Review!

    # Legacy & Wishlist
    addReview(destinationId: ID!, rating: Int!, comment: String!): Review!
    addToWishlist(destinationId: ID!): Boolean!
    removeFromWishlist(destinationId: ID!): Boolean!
  }
`;
