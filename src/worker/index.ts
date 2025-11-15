import { Hono } from "hono";
import { cors } from "hono/cors";
import {
  exchangeCodeForSessionToken,
  getOAuthRedirectUrl,
  authMiddleware,
  deleteSession,
  MOCHA_SESSION_TOKEN_COOKIE_NAME,
} from "@getmocha/users-service/backend";
import { getCookie, setCookie } from "hono/cookie";
import {
  CreateUserProfileSchema,
  UpdateUserProfileSchema,
  CreateHostelSchema,
  UpdateHostelSchema,
  CreateBookingSchema,
  UpdateBookingStatusSchema,
  CreateReviewSchema,
  CreateMatchSchema,
  CreateMessageSchema,
} from "@/shared/types";

const app = new Hono<{ Bindings: Env }>();

app.use("/*", cors());

// Auth routes
app.get("/api/oauth/google/redirect_url", async (c) => {
  const redirectUrl = await getOAuthRedirectUrl("google", {
    apiUrl: c.env.MOCHA_USERS_SERVICE_API_URL,
    apiKey: c.env.MOCHA_USERS_SERVICE_API_KEY,
  });

  return c.json({ redirectUrl }, 200);
});

app.post("/api/sessions", async (c) => {
  const body = await c.req.json();

  if (!body.code) {
    return c.json({ error: "No authorization code provided" }, 400);
  }

  const sessionToken = await exchangeCodeForSessionToken(body.code, {
    apiUrl: c.env.MOCHA_USERS_SERVICE_API_URL,
    apiKey: c.env.MOCHA_USERS_SERVICE_API_KEY,
  });

  setCookie(c, MOCHA_SESSION_TOKEN_COOKIE_NAME, sessionToken, {
    httpOnly: true,
    path: "/",
    sameSite: "none",
    secure: true,
    maxAge: 60 * 24 * 60 * 60,
  });

  return c.json({ success: true }, 200);
});

app.get("/api/users/me", authMiddleware, async (c) => {
  return c.json(c.get("user"));
});

app.get("/api/logout", async (c) => {
  const sessionToken = getCookie(c, MOCHA_SESSION_TOKEN_COOKIE_NAME);

  if (typeof sessionToken === "string") {
    await deleteSession(sessionToken, {
      apiUrl: c.env.MOCHA_USERS_SERVICE_API_URL,
      apiKey: c.env.MOCHA_USERS_SERVICE_API_KEY,
    });
  }

  setCookie(c, MOCHA_SESSION_TOKEN_COOKIE_NAME, "", {
    httpOnly: true,
    path: "/",
    sameSite: "none",
    secure: true,
    maxAge: 0,
  });

  return c.json({ success: true }, 200);
});

// User Profile routes
app.get("/api/profile", authMiddleware, async (c) => {
  const user = c.get("user");
  if (!user) {
    return c.json({ error: "Unauthorized" }, 401);
  }
  
  // Check if requesting another user's profile
  const requestedUserId = c.req.query("user_id");
  const userId = requestedUserId || user.id;
  
  const profile = await c.env.DB.prepare(
    "SELECT * FROM user_profiles WHERE mocha_user_id = ?"
  )
    .bind(userId)
    .first();

  return c.json(profile);
});

app.post("/api/profile", authMiddleware, async (c) => {
  const user = c.get("user");
  if (!user) {
    return c.json({ error: "Unauthorized" }, 401);
  }
  const body = await c.req.json();
  const validated = CreateUserProfileSchema.parse(body);

  await c.env.DB.prepare(
    `INSERT INTO user_profiles (mocha_user_id, role, name, age, campus, bio, phone, avatar_url, gender, personality, habits, preferences, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP)`
  )
    .bind(
      user.id,
      validated.role,
      validated.name || null,
      validated.age || null,
      validated.campus || null,
      validated.bio || null,
      validated.phone || null,
      validated.avatar_url || null,
      validated.gender || null,
      validated.personality || null,
      validated.habits || null,
      validated.preferences || null
    )
    .run();

  const profile = await c.env.DB.prepare(
    "SELECT * FROM user_profiles WHERE mocha_user_id = ?"
  )
    .bind(user.id)
    .first();

  return c.json(profile, 201);
});

app.patch("/api/profile", authMiddleware, async (c) => {
  const user = c.get("user");
  if (!user) {
    return c.json({ error: "Unauthorized" }, 401);
  }
  const body = await c.req.json();
  const validated = UpdateUserProfileSchema.parse(body);

  const updates: string[] = [];
  const values: any[] = [];

  Object.entries(validated).forEach(([key, value]) => {
    if (value !== undefined) {
      updates.push(`${key} = ?`);
      values.push(value);
    }
  });

  if (updates.length > 0) {
    updates.push("updated_at = CURRENT_TIMESTAMP");
    values.push(user.id);

    await c.env.DB.prepare(
      `UPDATE user_profiles SET ${updates.join(", ")} WHERE mocha_user_id = ?`
    )
      .bind(...values)
      .run();
  }

  const profile = await c.env.DB.prepare(
    "SELECT * FROM user_profiles WHERE mocha_user_id = ?"
  )
    .bind(user.id)
    .first();

  return c.json(profile);
});

// Hostel routes
app.get("/api/hostels", async (c) => {
  const { results } = await c.env.DB.prepare(
    "SELECT * FROM hostels WHERE is_active = 1 ORDER BY created_at DESC"
  ).all();

  return c.json(results);
});

app.get("/api/hostels/:id", async (c) => {
  const id = c.req.param("id");
  
  const hostel = await c.env.DB.prepare(
    "SELECT * FROM hostels WHERE id = ? AND is_active = 1"
  )
    .bind(id)
    .first();

  if (!hostel) {
    return c.json({ error: "Hostel not found" }, 404);
  }

  return c.json(hostel);
});

app.post("/api/hostels", authMiddleware, async (c) => {
  const user = c.get("user");
  if (!user) {
    return c.json({ error: "Unauthorized" }, 401);
  }
  const body = await c.req.json();
  const validated = CreateHostelSchema.parse(body);

  const result = await c.env.DB.prepare(
    `INSERT INTO hostels (landlord_id, name, description, price_per_month, address, city, latitude, longitude, availability, total_rooms, available_rooms, amenities, rules, image_urls, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP)`
  )
    .bind(
      user.id,
      validated.name,
      validated.description || null,
      validated.price_per_month,
      validated.address || null,
      validated.city || null,
      validated.latitude || null,
      validated.longitude || null,
      validated.availability || null,
      validated.total_rooms || null,
      validated.available_rooms || null,
      validated.amenities || null,
      validated.rules || null,
      validated.image_urls || null
    )
    .run();

  const hostel = await c.env.DB.prepare(
    "SELECT * FROM hostels WHERE id = ?"
  )
    .bind(result.meta.last_row_id)
    .first();

  return c.json(hostel, 201);
});

app.patch("/api/hostels/:id", authMiddleware, async (c) => {
  const user = c.get("user");
  if (!user) {
    return c.json({ error: "Unauthorized" }, 401);
  }
  const id = c.req.param("id");
  const body = await c.req.json();
  const validated = UpdateHostelSchema.parse(body);

  const hostel = await c.env.DB.prepare(
    "SELECT * FROM hostels WHERE id = ? AND landlord_id = ?"
  )
    .bind(id, user.id)
    .first();

  if (!hostel) {
    return c.json({ error: "Hostel not found or unauthorized" }, 404);
  }

  const updates: string[] = [];
  const values: any[] = [];

  Object.entries(validated).forEach(([key, value]) => {
    if (value !== undefined) {
      updates.push(`${key} = ?`);
      values.push(value);
    }
  });

  if (updates.length > 0) {
    updates.push("updated_at = CURRENT_TIMESTAMP");
    values.push(id);

    await c.env.DB.prepare(
      `UPDATE hostels SET ${updates.join(", ")} WHERE id = ?`
    )
      .bind(...values)
      .run();
  }

  const updated = await c.env.DB.prepare(
    "SELECT * FROM hostels WHERE id = ?"
  )
    .bind(id)
    .first();

  return c.json(updated);
});

// Reviews routes
app.get("/api/hostels/:id/reviews", async (c) => {
  const id = c.req.param("id");
  
  const { results } = await c.env.DB.prepare(
    "SELECT * FROM reviews WHERE hostel_id = ? ORDER BY created_at DESC"
  )
    .bind(id)
    .all();

  return c.json(results);
});

app.post("/api/reviews", authMiddleware, async (c) => {
  const user = c.get("user");
  if (!user) {
    return c.json({ error: "Unauthorized" }, 401);
  }
  const body = await c.req.json();
  const validated = CreateReviewSchema.parse(body);

  await c.env.DB.prepare(
    `INSERT INTO reviews (hostel_id, student_id, rating, comment, updated_at)
     VALUES (?, ?, ?, ?, CURRENT_TIMESTAMP)`
  )
    .bind(
      validated.hostel_id,
      user.id,
      validated.rating,
      validated.comment || null
    )
    .run();

  return c.json({ success: true }, 201);
});

// Bookings routes
app.get("/api/bookings", authMiddleware, async (c) => {
  const user = c.get("user");
  if (!user) {
    return c.json({ error: "Unauthorized" }, 401);
  }
  
  const { results } = await c.env.DB.prepare(
    "SELECT * FROM bookings WHERE student_id = ? ORDER BY created_at DESC"
  )
    .bind(user.id)
    .all();

  return c.json(results);
});

app.post("/api/bookings", authMiddleware, async (c) => {
  const user = c.get("user");
  if (!user) {
    return c.json({ error: "Unauthorized" }, 401);
  }
  const body = await c.req.json();
  const validated = CreateBookingSchema.parse(body);

  await c.env.DB.prepare(
    `INSERT INTO bookings (hostel_id, student_id, status, check_in_date, check_out_date, notes, updated_at)
     VALUES (?, ?, 'pending', ?, ?, ?, CURRENT_TIMESTAMP)`
  )
    .bind(
      validated.hostel_id,
      user.id,
      validated.check_in_date || null,
      validated.check_out_date || null,
      validated.notes || null
    )
    .run();

  return c.json({ success: true }, 201);
});

app.patch("/api/bookings/:id", authMiddleware, async (c) => {
  const id = c.req.param("id");
  const body = await c.req.json();
  const validated = UpdateBookingStatusSchema.parse(body);

  await c.env.DB.prepare(
    `UPDATE bookings SET status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?`
  )
    .bind(validated.status, id)
    .run();

  return c.json({ success: true });
});

// Roommate matching routes
app.get("/api/roommates/potential", authMiddleware, async (c) => {
  const user = c.get("user");
  if (!user) {
    return c.json({ error: "Unauthorized" }, 401);
  }
  
  const { results } = await c.env.DB.prepare(
    `SELECT * FROM user_profiles 
     WHERE role = 'student' 
     AND mocha_user_id != ?
     AND bio IS NOT NULL
     AND bio != ''
     AND mocha_user_id NOT IN (
       SELECT user_id_2 FROM roommate_matches WHERE user_id_1 = ?
       UNION
       SELECT user_id_1 FROM roommate_matches WHERE user_id_2 = ?
     )
     ORDER BY RANDOM()
     LIMIT 20`
  )
    .bind(user.id, user.id, user.id)
    .all();

  return c.json(results);
});

app.get("/api/roommates/featured", authMiddleware, async (c) => {
  const user = c.get("user");
  if (!user) {
    return c.json({ error: "Unauthorized" }, 401);
  }
  
  const { results } = await c.env.DB.prepare(
    `SELECT * FROM user_profiles 
     WHERE role = 'student' 
     AND mocha_user_id != ?
     AND bio IS NOT NULL
     AND bio != ''
     ORDER BY created_at DESC
     LIMIT 10`
  )
    .bind(user.id)
    .all();

  return c.json(results);
});

app.post("/api/roommates/match", authMiddleware, async (c) => {
  const user = c.get("user");
  if (!user) {
    return c.json({ error: "Unauthorized" }, 401);
  }
  const body = await c.req.json();
  const validated = CreateMatchSchema.parse(body);

  await c.env.DB.prepare(
    `INSERT INTO roommate_matches (user_id_1, user_id_2, status, updated_at)
     VALUES (?, ?, ?, CURRENT_TIMESTAMP)`
  )
    .bind(user.id, validated.user_id_2, validated.status)
    .run();

  return c.json({ success: true }, 201);
});

app.get("/api/roommates/matches", authMiddleware, async (c) => {
  const user = c.get("user");
  if (!user) {
    return c.json({ error: "Unauthorized" }, 401);
  }
  
  const { results } = await c.env.DB.prepare(
    `SELECT * FROM roommate_matches 
     WHERE (user_id_1 = ? OR user_id_2 = ?) AND status = 'matched'
     ORDER BY created_at DESC`
  )
    .bind(user.id, user.id)
    .all();

  return c.json(results);
});

// Messages routes
app.get("/api/messages/:userId", authMiddleware, async (c) => {
  const user = c.get("user");
  if (!user) {
    return c.json({ error: "Unauthorized" }, 401);
  }
  const otherUserId = c.req.param("userId");
  
  const { results } = await c.env.DB.prepare(
    `SELECT * FROM messages 
     WHERE (sender_id = ? AND receiver_id = ?) OR (sender_id = ? AND receiver_id = ?)
     ORDER BY created_at ASC`
  )
    .bind(user.id, otherUserId, otherUserId, user.id)
    .all();

  return c.json(results);
});

app.post("/api/messages", authMiddleware, async (c) => {
  const user = c.get("user");
  if (!user) {
    return c.json({ error: "Unauthorized" }, 401);
  }
  const body = await c.req.json();
  const validated = CreateMessageSchema.parse(body);

  await c.env.DB.prepare(
    `INSERT INTO messages (sender_id, receiver_id, message, updated_at)
     VALUES (?, ?, ?, CURRENT_TIMESTAMP)`
  )
    .bind(user.id, validated.receiver_id, validated.message)
    .run();

  return c.json({ success: true }, 201);
});

app.get("/api/conversations", authMiddleware, async (c) => {
  const user = c.get("user");
  if (!user) {
    return c.json({ error: "Unauthorized" }, 401);
  }
  
  const { results } = await c.env.DB.prepare(
    `SELECT DISTINCT 
       CASE 
         WHEN sender_id = ? THEN receiver_id 
         ELSE sender_id 
       END as other_user_id,
       MAX(created_at) as last_message_at
     FROM messages 
     WHERE sender_id = ? OR receiver_id = ?
     GROUP BY other_user_id
     ORDER BY last_message_at DESC`
  )
    .bind(user.id, user.id, user.id)
    .all();

  return c.json(results);
});

// Saved hostels routes
app.get("/api/saved-hostels", authMiddleware, async (c) => {
  const user = c.get("user");
  if (!user) {
    return c.json({ error: "Unauthorized" }, 401);
  }
  
  const { results } = await c.env.DB.prepare(
    `SELECT h.* FROM hostels h
     INNER JOIN saved_hostels sh ON h.id = sh.hostel_id
     WHERE sh.user_id = ?
     ORDER BY sh.created_at DESC`
  )
    .bind(user.id)
    .all();

  return c.json(results);
});

app.post("/api/saved-hostels", authMiddleware, async (c) => {
  const user = c.get("user");
  if (!user) {
    return c.json({ error: "Unauthorized" }, 401);
  }
  const body = await c.req.json();

  await c.env.DB.prepare(
    `INSERT INTO saved_hostels (user_id, hostel_id, updated_at)
     VALUES (?, ?, CURRENT_TIMESTAMP)`
  )
    .bind(user.id, body.hostel_id)
    .run();

  return c.json({ success: true }, 201);
});

app.delete("/api/saved-hostels/:hostelId", authMiddleware, async (c) => {
  const user = c.get("user");
  if (!user) {
    return c.json({ error: "Unauthorized" }, 401);
  }
  const hostelId = c.req.param("hostelId");

  await c.env.DB.prepare(
    "DELETE FROM saved_hostels WHERE user_id = ? AND hostel_id = ?"
  )
    .bind(user.id, hostelId)
    .run();

  return c.json({ success: true });
});

// Admin routes
app.get("/api/admin/stats", authMiddleware, async (c) => {
  const user = c.get("user");
  if (!user) {
    return c.json({ error: "Unauthorized" }, 401);
  }
  
  const profile = await c.env.DB.prepare(
    "SELECT * FROM user_profiles WHERE mocha_user_id = ?"
  )
    .bind(user.id)
    .first();

  if (!profile || (profile as any).role !== 'admin') {
    return c.json({ error: "Unauthorized" }, 403);
  }

  const hostelCount = await c.env.DB.prepare(
    "SELECT COUNT(*) as count FROM hostels WHERE is_active = 1"
  ).first();

  const bookingCount = await c.env.DB.prepare(
    "SELECT COUNT(*) as count FROM bookings"
  ).first();

  const avgRating = await c.env.DB.prepare(
    "SELECT AVG(rating) as avg FROM reviews"
  ).first();

  return c.json({
    hostels: (hostelCount as any)?.count || 0,
    bookings: (bookingCount as any)?.count || 0,
    avgRating: (avgRating as any)?.avg || 0,
  });
});

export default app;
