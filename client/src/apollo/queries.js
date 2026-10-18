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
      destination {
        id
        name
        slug
        location
        places
        heroImage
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
