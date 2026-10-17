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
    createdAt: String
  }

  type AuthPayload {
    token: String!
    user: User!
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
    images: [String!]!
    inclusions: [String!]
    roomOptions: [RoomOption]
    rating: Float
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
    destinationId: ID!
    rating: Int!
    comment: String!
    createdAt: String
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

  type Mutation {
    # Auth
    register(name: String!, email: String!, password: String!, phone: String): AuthPayload!
    login(email: String!, password: String!): AuthPayload!
    googleLogin(idToken: String!, name: String, email: String, picture: String): AuthPayload!
    verifyOtp(email: String!, otp: String!): AuthPayload!

    # Booking Guarded (Requires login)
    createBooking(input: CreateBookingInput!): Booking!
    cancelBooking(id: ID!): Booking!
    updateBookingStatus(id: ID!, status: String!): Booking!

    # Reviews & Wishlist Guarded
    addReview(destinationId: ID!, rating: Int!, comment: String!): Review!
    addToWishlist(destinationId: ID!): Boolean!
    removeFromWishlist(destinationId: ID!): Boolean!
  }
`;
