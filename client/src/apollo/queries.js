import { gql } from '@apollo/client';

export const GET_ME = gql`
  query GetMe {
    me {
      id
      name
      email
      phone
      avatar
      role
      isVerified
    }
  }
`;

export const GET_DESTINATIONS = gql`
  query GetDestinations {
    destinations {
      id
      slug
      name
      title
      location
      country
      countryCode
      latitude
      longitude
      about
      heroImage
      places
      things
      food
      travelInfo
      gallery
    }
  }
`;

export const GET_DESTINATION = gql`
  query GetDestination($id: ID, $slug: String) {
    destination(id: $id, slug: $slug) {
      id
      slug
      name
      title
      location
      country
      countryCode
      latitude
      longitude
      about
      heroImage
      places
      things
      food
      travelInfo
      mapEmbedUrl
      gallery
      roomTypes {
        name
        type
        description
        size
        bed
        capacity
        pricePerNight
        badge
        amenities
        images
      }
      packages {
        id
        packageName
        title
        price
        days
        nights
        hotel
        images
        rating
      }
      reviews {
        id
        rating
        comment
        createdAt
        user {
          name
          avatar
        }
      }
    }
  }
`;

export const GET_PACKAGES = gql`
  query GetPackages($destinationId: ID, $destinationSlug: String) {
    packages(destinationId: $destinationId, destinationSlug: $destinationSlug) {
      id
      destinationId
      destinationSlug
      packageName
      title
      description
      price
      days
      nights
      hotel
      images
      inclusions
      rating
      destination {
        name
        location
      }
    }
  }
`;

export const GET_PACKAGE = gql`
  query GetPackage($id: ID!) {
    package(id: $id) {
      id
      destinationId
      destinationSlug
      packageName
      title
      description
      price
      days
      nights
      hotel
      images
      inclusions
      rating
      roomOptions {
        type
        priceMultiplier
        features
      }
      paymentConfig {
        paymentType
        hotelUpiId
        hotelAccountName
        bankName
        bankBranch
        accountNumber
        accountType
        ifscCode
        qrImageUrl
        hotelCustomQrImage
        isBankVerified
      }
      destination {
        id
        name
        slug
        location
        places
        heroImage
        reviews {
          id
          rating
          comment
          createdAt
          user {
            name
            avatar
          }
        }
      }
    }
  }
`;

export const GET_PARTNER_PACKAGE = gql`
  query GetPartnerPackage($id: ID!) {
    package(id: $id) {
      id
      destinationId
      destinationSlug
      packageName
      title
      description
      price
      days
      nights
      hotel
      images
      inclusions
      rating
      partnerStatus
      managerName
      managerEmail
      managerPhone
      paymentConfig {
        paymentType
        hotelUpiId
        hotelAccountName
        bankName
        bankBranch
        accountNumber
        accountType
        ifscCode
        qrImageUrl
        hotelCustomQrImage
        isBankVerified
      }
      verificationDetails {
        businessLicense
        managerIdType
        managerIdNumber
        propertyWebsite
        submittedAt
        verifiedAt
        verifiedBy
        rejectionReason
      }
      roomOptions {
        type
        priceMultiplier
        features
        availableCount
        isSoldOut
      }
    }
  }
`;

export const GET_PACKAGE_REVIEWS = gql`
  query GetPackageReviews($packageId: ID!) {
    packageReviews(packageId: $packageId) {
      id
      rating
      reviewTitle
      comment
      isVerifiedStay
      createdAt
      user {
        name
        avatar
      }
      hotelReply {
        comment
        repliedAt
      }
    }
  }
`;

export const GET_PARTNER_BOOKINGS = gql`
  query GetPartnerBookings($status: String) {
    getPartnerBookings(status: $status) {
      id
      bookingReference
      guestName
      guestEmail
      guestPhone
      checkIn
      checkOut
      guests
      rooms
      roomType
      specialRequests
      totalPrice
      paymentMethod
      paymentStatus
      bookingStatus
      transactionId
      whatsappUrl
      createdAt
      package {
        id
        packageName
        hotel
        managerPhone
        paymentConfig {
          hotelUpiId
          hotelAccountName
          bankName
          bankBranch
          accountNumber
          accountType
          ifscCode
          hotelCustomQrImage
          isBankVerified
        }
        roomOptions {
          type
          priceMultiplier
          features
          availableCount
          isSoldOut
        }
      }
    }
  }
`;

export const GET_PENDING_PARTNERS = gql`
  query GetPendingPartners {
    getPendingPartners {
      id
      packageName
      hotel
      managerName
      managerEmail
      managerPhone
      destinationSlug
      price
      partnerStatus
      verificationDetails {
        businessLicense
        managerIdType
        managerIdNumber
        propertyWebsite
        submittedAt
      }
      paymentConfig {
        hotelUpiId
        hotelAccountName
        bankName
        bankBranch
        accountNumber
        accountType
        ifscCode
        hotelCustomQrImage
        isBankVerified
      }
    }
  }
`;

export const GET_MY_BOOKINGS = gql`
  query GetMyBookings {
    myBookings {
      id
      bookingReference
      guestName
      guestEmail
      guestPhone
      checkIn
      checkOut
      guests
      rooms
      roomType
      specialRequests
      totalPrice
      paymentMethod
      paymentStatus
      bookingStatus
      transactionId
      whatsappUrl
      createdAt
      package {
        id
        packageName
        hotel
        images
      }
    }
  }
`;

export const GET_BOOKING = gql`
  query GetBooking($id: ID!) {
    booking(id: $id) {
      id
      bookingReference
      guestName
      guestEmail
      guestPhone
      address
      city
      country
      checkIn
      checkOut
      guests
      rooms
      roomType
      specialRequests
      idType
      idNumber
      totalPrice
      paymentMethod
      paymentStatus
      bookingStatus
      transactionId
      whatsappUrl
      createdAt
      package {
        id
        packageName
        hotel
        price
      }
    }
  }
`;

export const GET_MY_WISHLIST = gql`
  query GetMyWishlist {
    myWishlist {
      id
      name
      slug
      heroImage
      location
    }
  }
`;

export const GET_PLATFORM_STATS = gql`
  query GetPlatformStats($destinationSlug: String) {
    getPlatformStats(destinationSlug: $destinationSlug) {
      liveActiveUsers
      totalUsers
      totalHotels
      approvedHotels
      pendingHotels
      delistedHotels
      totalRooms
      totalBookings
      totalRevenue
      destinations {
        slug
        name
        totalHotels
        liveHotels
        pendingHotels
        delistedHotels
        totalRooms
        totalBookings
        revenue
      }
    }
  }
`;

export const GET_ALL_PLATFORM_HOTELS = gql`
  query GetAllPlatformHotels($status: String, $search: String, $destinationSlug: String) {
    getAllPlatformHotels(status: $status, search: $search, destinationSlug: $destinationSlug) {
      id
      destinationSlug
      hotel
      packageName
      price
      rating
      partnerStatus
      managerName
      managerEmail
      managerPhone
      verificationDetails {
        businessLicense
        managerIdType
        managerIdNumber
        propertyWebsite
        submittedAt
        verifiedAt
        verifiedBy
        rejectionReason
      }
      paymentConfig {
        hotelUpiId
        hotelAccountName
        bankName
        accountNumber
        accountType
        ifscCode
        hotelCustomQrImage
        isBankVerified
      }
      roomOptions {
        type
        priceMultiplier
        availableCount
        isSoldOut
      }
    }
  }
`;

export const GET_ALL_PLATFORM_USERS = gql`
  query GetAllPlatformUsers($role: String, $search: String) {
    getAllPlatformUsers(role: $role, search: $search) {
      id
      name
      email
      phone
      role
      isVerified
      managedPackageId
      createdAt
    }
  }
`;

export const GET_ALL_PLATFORM_BOOKINGS = gql`
  query GetAllPlatformBookings($limit: Int) {
    getAllPlatformBookings(limit: $limit) {
      id
      bookingReference
      guestName
      guestEmail
      guestPhone
      checkIn
      checkOut
      roomType
      totalPrice
      paymentMethod
      bookingStatus
      transactionId
      createdAt
      package {
        id
        hotel
        packageName
      }
    }
  }
`;
