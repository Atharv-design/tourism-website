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
