import { gql } from '@apollo/client';

export const LOGIN_MUTATION = gql`
  mutation Login($email: String!, $password: String!) {
    login(email: $email, password: $password) {
      token
      user {
        id
        name
        email
        phone
        avatar
        role
      }
    }
  }
`;

export const REGISTER_MUTATION = gql`
  mutation Register($name: String!, $email: String!, $password: String!, $phone: String) {
    register(name: $name, email: $email, password: $password, phone: $phone) {
      token
      user {
        id
        name
        email
        phone
        avatar
        role
      }
    }
  }
`;

export const GOOGLE_LOGIN_MUTATION = gql`
  mutation GoogleLogin($idToken: String!, $name: String, $email: String, $picture: String) {
    googleLogin(idToken: $idToken, name: $name, email: $email, picture: $picture) {
      token
      user {
        id
        name
        email
        phone
        avatar
        role
      }
    }
  }
`;

export const VERIFY_OTP_MUTATION = gql`
  mutation VerifyOtp($email: String!, $otp: String!) {
    verifyOtp(email: $email, otp: $otp) {
      token
      user {
        id
        name
        email
      }
    }
  }
`;

export const CREATE_BOOKING_MUTATION = gql`
  mutation CreateBooking($input: CreateBookingInput!) {
    createBooking(input: $input) {
      id
      bookingReference
      guestName
      totalPrice
      bookingStatus
      paymentStatus
      paymentMethod
      transactionId
      specialRequests
      whatsappUrl
    }
  }
`;

export const CANCEL_BOOKING_MUTATION = gql`
  mutation CancelBooking($id: ID!) {
    cancelBooking(id: $id) {
      id
      bookingStatus
      whatsappUrl
    }
  }
`;

export const ADD_REVIEW_MUTATION = gql`
  mutation AddReview($destinationId: ID!, $rating: Int!, $comment: String!) {
    addReview(destinationId: $destinationId, rating: $rating, comment: $comment) {
      id
      rating
      comment
      createdAt
    }
  }
`;

export const ADD_TO_WISHLIST = gql`
  mutation AddToWishlist($destinationId: ID!) {
    addToWishlist(destinationId: $destinationId)
  }
`;

export const REMOVE_FROM_WISHLIST = gql`
  mutation RemoveFromWishlist($destinationId: ID!) {
    removeFromWishlist(destinationId: $destinationId)
  }
`;

export const REGISTER_HOTEL_PARTNER = gql`
  mutation RegisterHotelPartner($input: HotelPartnerInput!) {
    registerHotelPartner(input: $input) {
      token
      user {
        id
        name
        email
        phone
        role
        managedPackageId
      }
    }
  }
`;

export const UPDATE_ROOM_STOCK = gql`
  mutation UpdateRoomStock($packageId: ID!, $roomType: String!, $isSoldOut: Boolean!, $count: Int) {
    updateRoomStock(packageId: $packageId, roomType: $roomType, isSoldOut: $isSoldOut, count: $count) {
      id
      packageName
      hotel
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

export const UPDATE_PARTNER_PAYMENT_CONFIG = gql`
  mutation UpdatePartnerPaymentConfig($packageId: ID!, $input: PartnerPaymentInput!) {
    updatePartnerPaymentConfig(packageId: $packageId, input: $input) {
      id
      packageName
      hotel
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
    }
  }
`;

export const ADD_VERIFIED_REVIEW = gql`
  mutation AddVerifiedReview($packageId: ID!, $bookingId: ID!, $rating: Int!, $comment: String!, $title: String) {
    addVerifiedReview(packageId: $packageId, bookingId: $bookingId, rating: $rating, comment: $comment, title: $title) {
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
    }
  }
`;

export const REPLY_TO_REVIEW = gql`
  mutation ReplyToReview($reviewId: ID!, $comment: String!) {
    replyToReview(reviewId: $reviewId, comment: $comment) {
      id
      hotelReply {
        comment
        repliedAt
      }
    }
  }
`;

export const VERIFY_HOTEL_PARTNER = gql`
  mutation VerifyHotelPartner($packageId: ID!, $status: String!, $reason: String) {
    verifyHotelPartner(packageId: $packageId, status: $status, reason: $reason) {
      id
      packageName
      hotel
      partnerStatus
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
    }
  }
`;

export const TOGGLE_HOTEL_LISTING = gql`
  mutation ToggleHotelListing($packageId: ID!, $action: String!, $reason: String) {
    toggleHotelListing(packageId: $packageId, action: $action, reason: $reason) {
      id
      packageName
      hotel
      partnerStatus
      verificationDetails {
        rejectionReason
        verifiedAt
        verifiedBy
      }
    }
  }
`;

export const DELETE_HOTEL_PARTNER = gql`
  mutation DeleteHotelPartner($packageId: ID!) {
    deleteHotelPartner(packageId: $packageId)
  }
`;

export const PING_ACTIVE_SESSION = gql`
  mutation PingActiveSession($sessionId: String) {
    pingActiveSession(sessionId: $sessionId)
  }
`;
