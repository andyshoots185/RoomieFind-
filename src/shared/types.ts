import z from "zod";

// User Profile
export const UserProfileSchema = z.object({
  id: z.number(),
  mocha_user_id: z.string(),
  role: z.enum(['student', 'landlord', 'admin']),
  name: z.string().nullable(),
  age: z.number().nullable(),
  campus: z.string().nullable(),
  bio: z.string().nullable(),
  phone: z.string().nullable(),
  avatar_url: z.string().nullable(),
  gender: z.string().nullable(),
  personality: z.string().nullable(),
  habits: z.string().nullable(),
  preferences: z.string().nullable(),
  created_at: z.string(),
  updated_at: z.string(),
});

export type UserProfile = z.infer<typeof UserProfileSchema>;

export const CreateUserProfileSchema = z.object({
  role: z.enum(['student', 'landlord', 'admin']),
  name: z.string().optional(),
  age: z.number().optional(),
  campus: z.string().optional(),
  bio: z.string().optional(),
  phone: z.string().optional(),
  avatar_url: z.string().optional(),
  gender: z.string().optional(),
  personality: z.string().optional(),
  habits: z.string().optional(),
  preferences: z.string().optional(),
});

export const UpdateUserProfileSchema = CreateUserProfileSchema.partial();

// Hostel
export const HostelSchema = z.object({
  id: z.number(),
  landlord_id: z.string(),
  name: z.string(),
  description: z.string().nullable(),
  price_per_month: z.number(),
  address: z.string().nullable(),
  city: z.string().nullable(),
  latitude: z.number().nullable(),
  longitude: z.number().nullable(),
  availability: z.string().nullable(),
  total_rooms: z.number().nullable(),
  available_rooms: z.number().nullable(),
  amenities: z.string().nullable(),
  rules: z.string().nullable(),
  image_urls: z.string().nullable(),
  is_active: z.number(),
  created_at: z.string(),
  updated_at: z.string(),
});

export type Hostel = z.infer<typeof HostelSchema>;

export const CreateHostelSchema = z.object({
  name: z.string().min(1),
  description: z.string().optional(),
  price_per_month: z.number().positive(),
  address: z.string().optional(),
  city: z.string().optional(),
  latitude: z.number().optional(),
  longitude: z.number().optional(),
  availability: z.string().optional(),
  total_rooms: z.number().optional(),
  available_rooms: z.number().optional(),
  amenities: z.string().optional(),
  rules: z.string().optional(),
  image_urls: z.string().optional(),
});

export const UpdateHostelSchema = CreateHostelSchema.partial();

// Booking
export const BookingSchema = z.object({
  id: z.number(),
  hostel_id: z.number(),
  student_id: z.string(),
  status: z.enum(['pending', 'confirmed', 'declined', 'cancelled']),
  check_in_date: z.string().nullable(),
  check_out_date: z.string().nullable(),
  total_price: z.number().nullable(),
  notes: z.string().nullable(),
  created_at: z.string(),
  updated_at: z.string(),
});

export type Booking = z.infer<typeof BookingSchema>;

export const CreateBookingSchema = z.object({
  hostel_id: z.number(),
  check_in_date: z.string().optional(),
  check_out_date: z.string().optional(),
  notes: z.string().optional(),
});

export const UpdateBookingStatusSchema = z.object({
  status: z.enum(['pending', 'confirmed', 'declined', 'cancelled']),
});

// Review
export const ReviewSchema = z.object({
  id: z.number(),
  hostel_id: z.number(),
  student_id: z.string(),
  rating: z.number(),
  comment: z.string().nullable(),
  created_at: z.string(),
  updated_at: z.string(),
});

export type Review = z.infer<typeof ReviewSchema>;

export const CreateReviewSchema = z.object({
  hostel_id: z.number(),
  rating: z.number().min(1).max(5),
  comment: z.string().optional(),
});

// Roommate Match
export const RoommateMatchSchema = z.object({
  id: z.number(),
  user_id_1: z.string(),
  user_id_2: z.string(),
  status: z.enum(['pending', 'matched', 'rejected']),
  created_at: z.string(),
  updated_at: z.string(),
});

export type RoommateMatch = z.infer<typeof RoommateMatchSchema>;

export const CreateMatchSchema = z.object({
  user_id_2: z.string(),
  status: z.enum(['matched', 'rejected']),
});

// Message
export const MessageSchema = z.object({
  id: z.number(),
  sender_id: z.string(),
  receiver_id: z.string(),
  message: z.string(),
  is_read: z.number(),
  created_at: z.string(),
  updated_at: z.string(),
});

export type Message = z.infer<typeof MessageSchema>;

export const CreateMessageSchema = z.object({
  receiver_id: z.string(),
  message: z.string().min(1),
});

// Saved Hostel
export const SavedHostelSchema = z.object({
  id: z.number(),
  user_id: z.string(),
  hostel_id: z.number(),
  created_at: z.string(),
  updated_at: z.string(),
});

export type SavedHostel = z.infer<typeof SavedHostelSchema>;
