# 🗣️ MASTER PROMPT GUIDE
### What To Say To Your AI Agent After Loading SKILL.md
### Works With: Cursor · Windsurf · Bolt · Lovable · v0 · Replit · GitHub Copilot · Claude · Any AI IDE

---

> **THE GOLDEN RULE**
> Your SKILL.md file is the brain. Your prompt is the voice.
> The prompt tells the agent WHAT to build.
> The SKILL.md tells the agent HOW to build it.
> Together they produce a complete, production-grade app — not a prototype.

---

## 📖 TABLE OF CONTENTS

1. [How To Load SKILL.md In Each IDE](#loading)
2. [The Universal App Brief Template](#brief)
3. [Phase-by-Phase Command Scripts](#phases)
4. [Ready-Made Prompts For 12 App Types](#apps)
5. [Feature Addition Prompts](#features)
6. [Bug Fix & Iteration Prompts](#iteration)
7. [The Exact Words That Control Agent Behavior](#control)
8. [What NOT To Say](#donts)
9. [Troubleshooting Prompts](#troubleshooting)
10. [Quick Reference Cheat Sheet](#cheatsheet)

---

## 1. HOW TO LOAD SKILL.md IN EACH IDE {#loading}

### Cursor AI
```
1. Place SKILL.md at your project root
2. Open Cursor Chat (Cmd+L / Ctrl+L)
3. Type @SKILL.md to attach it
4. Then type your app brief
```
**Tip:** Add this to `.cursorrules` file at project root so every chat auto-loads it:
```
Always read SKILL.md at the start of every conversation.
Follow every rule in it without exception.
Confirm you have read it before writing any code.
```

### Windsurf (Codeium)
```
1. Place SKILL.md at project root
2. Open Cascade panel
3. Click the paperclip / attachment icon
4. Select SKILL.md
5. Type your app brief
```

### Bolt.new / Bolt (StackBlitz)
```
1. Start a new project
2. In the first message, paste the FULL content of SKILL.md
3. Then immediately follow with your app brief on the next line
4. Bolt reads everything in the first message as context
```

### Lovable.dev
```
1. Create new project
2. In "Project Instructions" (Settings → AI Instructions)
   paste the full SKILL.md content
3. These instructions apply to every message automatically
4. Then describe your app in the chat
```

### v0 (Vercel)
```
1. Paste SKILL.md content in the system/context area
   OR reference it as: "Follow the rules in this SKILL.md: [paste content]"
2. v0 works best with the VS Code SKILL.md
3. Type your component or page brief after
```

### Replit AI
```
1. Open your Repl
2. Go to .replit file → add: systemPrompt = "[paste SKILL.md content]"
   OR paste into the AI chat directly at the start
3. Use "Always follow these rules:" before pasting
```

### GitHub Copilot Chat (VS Code)
```
1. Place SKILL.md in your project root
2. Open Copilot Chat (Ctrl+Shift+I)
3. Type: #file:SKILL.md then your brief
4. For workspace-level context add to .github/copilot-instructions.md
```

### Claude / ChatGPT / Gemini (Web Chat)
```
1. Start a new conversation
2. Paste the full SKILL.md content as your first message
3. Say: "This is my SKILL.md. Read it carefully.
         Confirm you understand it. Then I will describe my app."
4. Wait for confirmation
5. Then send your app brief
```

---

## 2. THE UNIVERSAL APP BRIEF TEMPLATE {#brief}

This is the **exact format** you use to describe any app after loading SKILL.md.
Fill in every field — the more detail you give, the better the output.

```
================================================
APP BRIEF — [Your App Name]
================================================

READ:       SKILL.md (confirm before proceeding)

APP NAME:   [Name of your app]

PURPOSE:    [One clear sentence. What does this app do and for whom?]
            Example: "A food delivery app for university students
                      to order from campus restaurants."

PLATFORMS:  [Pick: iOS / Android / Web / Windows / macOS / Linux / All]

TECH STACK: [Leave blank to use SKILL.md defaults, OR specify overrides]
            Example: "Use Supabase instead of Firebase"

BACKEND:    [Firebase / Supabase / REST API URL / tRPC / None]
            API URL (if custom): https://api.yourapp.com

AUTH:       [Email+Password / Google / Apple / Phone OTP /
             Biometric / Guest Mode / None]

THEME &
VISUAL:     [Describe the look and feel you want]
            Example: "Dark mode first. Clean and minimal.
                      Accent color: electric blue #3b82f6.
                      Rounded cards, subtle shadows.
                      Professional but approachable."

TARGET
USERS:      [Who will use this app?]
            Example: "University students aged 18-25"

CORE
FEATURES:   [List every screen and feature, be specific]

            MUST HAVE (build first):
            1. Splash screen with logo animation
            2. Onboarding (3 slides: what the app does)
            3. Sign up / Sign in / Forgot password
            4. Home feed (list of restaurants)
            5. Restaurant detail page
            6. Menu browsing + item selection
            7. Cart with quantity controls
            8. Checkout + order placement
            9. Order tracking screen
            10. Profile + edit profile
            11. Order history
            12. Settings (notifications, theme, logout)
            13. Push notification for order updates

            NICE TO HAVE (build after MUST HAVE):
            - Ratings & reviews
            - Favorites / saved restaurants
            - Promo codes
            - Live chat support

DATA
MODELS:     [List your main data objects — helps the agent design the DB]
            Example:
            - User: id, name, email, avatar, address, createdAt
            - Restaurant: id, name, cuisine, rating, deliveryTime, image
            - MenuItem: id, restaurantId, name, price, description, image
            - Order: id, userId, restaurantId, items, total, status, createdAt

SPECIAL
REQUIREMENTS:
            [Anything unusual or important]
            Example:
            - Real-time order status updates (WebSocket or Supabase Realtime)
            - Offline mode: cache last 20 restaurants
            - Support Arabic language (RTL layout)
            - Integrate with Stripe for payments

BUILD
INSTRUCTION:
            Begin Phase 0.
            Show the full build plan with all phases first.
            Wait for my approval before starting Phase 1.
            Build one phase at a time.
            Output every file completely — no placeholders, no "// rest of code here".
            After each phase, summarize what was built and ask if I want to continue.

================================================
```

---

## 3. PHASE-BY-PHASE COMMAND SCRIPTS {#phases}

After the agent shows you the build plan, use these exact commands
to control each phase. Copy-paste them one by one.

### Starting Each Phase
```
✅ Plan looks good. Begin Phase 0 now.
Output the complete project scaffold — every file, no skipping.
```

```
✅ Phase 0 complete. Begin Phase 1 — Data Layer.
Build all entities, models, repositories, and database setup.
Do not skip any file. Output everything completely.
```

```
✅ Phase 1 complete. Begin Phase 2 — State Management.
Wire up all providers, stores, and use-cases.
```

```
✅ Continue to Phase 3 — Navigation.
Build the complete route tree with auth guards and deep links.
```

```
✅ Continue to Phase 4 — Design System.
Build the theme, all shared components, and design tokens.
Make it match the visual style I described: [your theme description].
```

```
✅ Continue to Phase 5 — Features.
Build all features in parallel.
Start with Auth, then Home, then the remaining features.
```

```
✅ Continue to Security, Tests, and DevOps phases.
Then generate the BUILD_REPORT.md.
```

### If the Agent Gets Stuck or Produces Partial Code
```
You stopped mid-file. Continue from where you left off.
Complete the [filename] file fully — no placeholders.
```

```
You wrote "// TODO: implement this". That is not allowed.
Implement it now, completely.
```

```
You skipped [feature/file name]. Go back and build it now.
Output the complete file.
```

### After Each Phase — Quality Check Command
```
Before we move to the next phase, run a self-check:
1. Does every file follow SKILL.md patterns exactly?
2. Is there any hardcoded value that should be a constant?
3. Is there any missing error handling?
4. Is there any 'any' TypeScript type?
Report issues and fix them before continuing.
```

---

## 4. READY-MADE PROMPTS FOR 12 APP TYPES {#apps}

Copy the one that matches your app. Fill the [brackets]. Send it.

---

### 📱 APP TYPE 1 — Social Media App

```
Read SKILL.md. Activate the full agent skill team.

APP NAME:   [AppName] — Social Network
PURPOSE:    A social platform where users share [photos/videos/text posts],
            follow each other, and engage through likes and comments.
PLATFORMS:  iOS + Android
BACKEND:    Supabase (Auth + Database + Storage + Realtime)
AUTH:       Email + Google + Apple
THEME:      [Dark and bold / Clean white / Colorful and youthful]
            Primary color: [your hex color]

FEATURES:
  - Splash + Onboarding (3 screens)
  - Auth: sign up, sign in, forgot password, email verification
  - Home feed: infinite scroll of posts from followed users
  - Create post: text + up to 9 images, caption, location tag
  - Post detail: full view, comments, likes count
  - Like, comment, reply to comments
  - User profile: bio, follower/following count, post grid
  - Follow / unfollow users
  - Search: find users and posts
  - Notifications: new follower, like, comment
  - Direct messages (1-to-1 chat)
  - Stories (24-hour disappearing content)
  - Settings: theme, notifications, account, logout
  - Report / block user

DATA MODELS:
  - User: id, username, email, bio, avatarUrl, followerCount, followingCount
  - Post: id, authorId, caption, imageUrls, likeCount, commentCount, createdAt
  - Comment: id, postId, authorId, text, createdAt
  - Follow: followerId, followingId, createdAt
  - Message: id, senderId, receiverId, text, readAt, createdAt
  - Notification: id, userId, type, actorId, resourceId, read, createdAt

Begin Phase 0. Show full plan first.
Output every file completely — no placeholders.
```

---

### 🛒 APP TYPE 2 — E-Commerce / Marketplace

```
Read SKILL.md. Activate the full agent skill team.

APP NAME:   [AppName] — Online Store
PURPOSE:    A [B2C/marketplace] app where [customers browse and buy / 
            sellers list and buyers purchase] [product category].
PLATFORMS:  iOS + Android + Web
BACKEND:    Supabase + Stripe (payments)
AUTH:       Email + Google
THEME:      Clean and trustworthy. White background, accent [color].
            Product images are the hero. Minimal chrome.

FEATURES:
  - Splash + Onboarding
  - Auth: sign up, sign in, guest browse
  - Home: featured products, categories, banners, deals
  - Product listing: grid view, filters (price, category, rating), search
  - Product detail: images gallery, description, variants, add to cart
  - Cart: items list, quantity, subtotal, remove item
  - Checkout: address, delivery method, payment (Stripe), order summary
  - Order confirmation + tracking
  - Order history
  - Wishlist / saved items
  - User profile + addresses
  - Reviews & ratings
  - Push notifications: order updates, deals
  - Settings + logout

DATA MODELS:
  - User: id, name, email, phone, addresses[]
  - Product: id, name, description, price, images[], category, stock, rating
  - Category: id, name, image, parentId
  - CartItem: id, userId, productId, quantity, variant
  - Order: id, userId, items[], total, status, address, paymentIntentId, createdAt
  - Review: id, productId, userId, rating, text, createdAt

SPECIAL:
  - Stripe payment integration (use test mode)
  - Real-time stock updates
  - Offline: cache viewed products

Begin Phase 0. Show full plan first. Output every file completely.
```

---

### 💪 APP TYPE 3 — Fitness & Health Tracker

```
Read SKILL.md. Activate the full agent skill team.

APP NAME:   [AppName] — Fitness Tracker
PURPOSE:    An app where users log workouts, track nutrition,
            monitor progress, and compete with friends.
PLATFORMS:  iOS + Android
BACKEND:    Supabase
AUTH:       Email + Apple + Google + Biometric unlock
THEME:      Dark mode first. Energetic. Electric green #22c55e accent.
            Bold numbers, motivational design, athletic feel.

FEATURES:
  - Splash with animation + Onboarding (goals setup)
  - Auth + biometric login
  - Dashboard: today's stats (calories, steps, water, active minutes)
  - Workout logger: pick exercise, sets/reps/weight, timer, rest timer
  - Workout library: 200+ exercises with video demos
  - Workout history: calendar heatmap + session detail
  - Nutrition tracker: log meals, macro breakdown, water intake
  - Progress photos: weekly check-in with before/after comparison
  - Body measurements tracker: weight, BMI chart over time
  - Leaderboard: friends weekly steps/workout challenge
  - Personal records: auto-detect and celebrate new PRs
  - Push notifications: workout reminders, streak alerts
  - Profile: stats summary, streak count, achievements/badges
  - Settings: units (kg/lbs), reminder times, theme

DATA MODELS:
  - User: id, name, email, avatar, height, weight, goal, unitPreference
  - WorkoutSession: id, userId, name, exercises[], duration, caloriesBurned, date
  - Exercise: id, name, muscleGroup, equipment, videoUrl, instructions
  - Set: id, exerciseId, sessionId, reps, weight, duration
  - NutritionLog: id, userId, date, meals[], totalCalories, macros
  - ProgressPhoto: id, userId, imageUrl, weight, date
  - Achievement: id, userId, type, unlockedAt

SPECIAL:
  - Apple HealthKit / Google Fit integration
  - Offline-first: all logging works without internet
  - Reanimated 3 animations for progress celebrations

Begin Phase 0. Show full plan first. Output every file completely.
```

---

### 📚 APP TYPE 4 — Education / Learning App

```
Read SKILL.md. Activate the full agent skill team.

APP NAME:   [AppName] — Learning Platform
PURPOSE:    An app where users learn [subject/skill] through
            structured courses, quizzes, and daily practice streaks.
PLATFORMS:  iOS + Android + Web
BACKEND:    Supabase
AUTH:       Email + Google
THEME:      Bright, friendly, encouraging. White base with [color] accents.
            Gamified feel — streaks, XP, badges matter visually.

FEATURES:
  - Onboarding: skill level assessment + goal setting
  - Auth + guest preview mode
  - Home: daily goal progress, streak counter, recommended lessons
  - Course catalog: categories, search, difficulty filter
  - Course detail: syllabus, instructor info, enrollment
  - Lesson player: video + transcript + notes, bookmark moments
  - Quiz / exercise after each lesson
  - Progress tracking: % completion per course, XP points
  - Streak system: daily login + lesson completion rewards
  - Certificates: downloadable on course completion
  - Discussion: Q&A per lesson, upvote answers
  - Bookmarks: saved lessons
  - Leaderboard: weekly XP rankings
  - Offline downloads: lessons available without internet
  - Push notifications: daily practice reminder + streak at risk
  - Profile: enrolled courses, certificates, stats
  - Settings: reminder time, language, theme

DATA MODELS:
  - User: id, name, email, avatar, xp, streak, level
  - Course: id, title, description, category, instructorId, lessons[], rating
  - Lesson: id, courseId, title, videoUrl, duration, transcript, order
  - Enrollment: userId, courseId, progress, completedLessons[], enrolledAt
  - QuizAttempt: id, userId, lessonId, score, answers[], completedAt
  - Certificate: id, userId, courseId, issuedAt, verificationCode

Begin Phase 0. Show full plan first. Output every file completely.
```

---

### 💬 APP TYPE 5 — Real-Time Chat / Messaging App

```
Read SKILL.md. Activate the full agent skill team.

APP NAME:   [AppName] — Messaging App
PURPOSE:    A real-time messaging app with 1-to-1 chats,
            group channels, and media sharing.
PLATFORMS:  iOS + Android
BACKEND:    Supabase (Realtime subscriptions) OR Firebase (Firestore)
AUTH:       Phone OTP + Email + Google
THEME:      Clean and fast. [Dark / Light] theme.
            Message bubbles: primary color for sent, gray for received.

FEATURES:
  - Onboarding: set profile photo + display name
  - Auth: phone OTP verification
  - Contacts: sync phone contacts, see who's on the app
  - Chat list: recent conversations, unread badges, last message preview
  - 1-to-1 chat:
      · Text messages with timestamps
      · Image + video sharing
      · Voice messages (record + playback)
      · Message reactions (emoji)
      · Reply to specific message (thread)
      · Read receipts (single/double tick)
      · Typing indicator
      · Delete / edit sent messages
  - Group chat:
      · Create group, set name + photo
      · Add / remove members
      · Admin controls
      · Group info screen
  - Stories: 24-hour status updates
  - Push notifications for messages
  - Online / last seen status
  - Block / report user
  - Profile: photo, name, status text, phone
  - Settings: privacy (last seen, read receipts), notifications, theme

DATA MODELS:
  - User: id, phone, name, avatarUrl, status, lastSeen, isOnline
  - Conversation: id, type(dm/group), participants[], lastMessage, updatedAt
  - Message: id, conversationId, senderId, type, content, readBy[], createdAt
  - GroupInfo: conversationId, name, photo, adminIds[], createdAt

SPECIAL:
  - Supabase Realtime for live message delivery
  - Expo AV for voice message recording + playback
  - End-to-end encryption awareness (note in code where to add it)

Begin Phase 0. Show full plan first. Output every file completely.
```

---

### 🍽️ APP TYPE 6 — Food Delivery App

```
Read SKILL.md. Activate the full agent skill team.

APP NAME:   [AppName] — Food Delivery
PURPOSE:    An app where users order food from local restaurants
            and track delivery in real time.
PLATFORMS:  iOS + Android
BACKEND:    Supabase + Stripe
AUTH:       Phone OTP + Email + Google
THEME:      Warm and appetizing. White base, orange #f97316 accent.
            Large food images, bold restaurant names, fast feel.

FEATURES:
  - Onboarding: set delivery address
  - Auth: phone OTP
  - Home: nearby restaurants (map + list), categories, promotions
  - Restaurant detail: info, menu categories, items
  - Menu item: photo, description, customizations, quantity
  - Cart: items, subtotal, delivery fee, promo code field, total
  - Checkout: address selection, delivery time, payment (Stripe)
  - Live order tracking: status steps + map with driver location
  - Order history: past orders, reorder button
  - Restaurant reviews: star rating + text
  - Favorites: saved restaurants
  - Promo codes / vouchers
  - Push notifications: order confirmed, driver on way, delivered
  - Profile: name, photo, saved addresses, payment methods
  - Settings: notifications, help, logout

DATA MODELS:
  - User: id, name, phone, email, addresses[], paymentMethods[]
  - Restaurant: id, name, cuisine, rating, deliveryTime, minimumOrder, imageUrl, location
  - MenuItem: id, restaurantId, name, description, price, imageUrl, category, customizations[]
  - Order: id, userId, restaurantId, items[], total, status, address, driverId, createdAt
  - Driver: id, name, phone, vehicleType, location, isAvailable
  - Review: id, restaurantId, userId, rating, text, createdAt

SPECIAL:
  - Google Maps / Mapbox for restaurant map and order tracking
  - Real-time driver location via Supabase Realtime
  - Stripe payment integration

Begin Phase 0. Show full plan first. Output every file completely.
```

---

### 💰 APP TYPE 7 — Finance / Budget Tracker

```
Read SKILL.md. Activate the full agent skill team.

APP NAME:   [AppName] — Budget Tracker
PURPOSE:    A personal finance app where users track income and expenses,
            set budgets, and understand their spending habits.
PLATFORMS:  iOS + Android
BACKEND:    Supabase
AUTH:       Email + Biometric
THEME:      Professional and trustworthy. Dark mode first.
            Green for income, red for expenses. Clean data visualization.

FEATURES:
  - Onboarding: currency selection + initial budget setup
  - Auth + biometric lock (Face ID / fingerprint)
  - Dashboard: monthly summary, budget ring chart, recent transactions
  - Add transaction: amount, category, note, date, photo of receipt
  - Transaction list: search + filter by date/category/type
  - Categories: preset + custom, icon + color picker
  - Budget manager: set monthly limits per category, track usage
  - Reports & charts:
      · Spending by category (pie chart)
      · Income vs expense (bar chart)
      · Net worth over time (line chart)
      · Monthly comparison
  - Recurring transactions: subscriptions, rent
  - Multiple accounts: cash, bank, credit card
  - CSV export of transactions
  - Bill reminders with push notifications
  - Goals: savings goal tracker with progress
  - Profile + settings: currency, theme, backup

DATA MODELS:
  - User: id, email, name, currency, monthlyIncome
  - Account: id, userId, name, type, balance, color, icon
  - Transaction: id, accountId, userId, type(income/expense), amount, category, note, date, receiptUrl
  - Category: id, userId, name, icon, color, type, budgetLimit
  - Budget: id, userId, categoryId, limit, month, spent
  - Goal: id, userId, name, targetAmount, currentAmount, deadline

SPECIAL:
  - Recharts / Victory Native for all charts
  - Biometric authentication on app open
  - Offline-first: all data in local SQLite + sync to Supabase

Begin Phase 0. Show full plan first. Output every file completely.
```

---

### 🏠 APP TYPE 8 — Real Estate / Property Finder

```
Read SKILL.md. Activate the full agent skill team.

APP NAME:   [AppName] — Property Finder
PURPOSE:    An app where users browse, search, and save
            property listings for rent or purchase.
PLATFORMS:  iOS + Android + Web
BACKEND:    Supabase
AUTH:       Email + Google
THEME:      Clean and professional. Light mode with navy #1e3a8a
            accent. Trust-inspiring. Property photos dominate.

FEATURES:
  - Onboarding: buy or rent? Location? Budget?
  - Auth
  - Map view: properties as pins, cluster on zoom out
  - List view: property cards with price, beds, area
  - Advanced filters: price range, bedrooms, type, amenities, area
  - Property detail:
      · Full-screen image gallery
      · Key info (price, beds, baths, sqft, year built)
      · Description + amenities chips
      · Virtual tour embed
      · Location map + neighborhood info
      · Agent contact (call / WhatsApp / email)
      · Similar properties
  - Save / favorite properties
  - Saved properties list
  - Search history
  - Compare: side-by-side 2 properties
  - Mortgage calculator
  - Schedule viewing: pick date/time, confirmation
  - Push notifications: price drops on saved properties
  - Profile + agent profile page
  - Settings + logout

DATA MODELS:
  - User: id, name, email, savedProperties[], searchHistory[]
  - Property: id, title, type, price, beds, baths, area, images[], description, amenities[], location, agentId, status
  - Agent: id, name, email, phone, photo, agency, rating, properties[]
  - Viewing: id, propertyId, userId, agentId, dateTime, status
  - Neighborhood: id, name, averagePrice, walkScore, schoolRating

Begin Phase 0. Show full plan first. Output every file completely.
```

---

### 📅 APP TYPE 9 — Booking / Appointment App

```
Read SKILL.md. Activate the full agent skill team.

APP NAME:   [AppName] — Booking App
PURPOSE:    An app where customers book appointments with
            service providers (salons, doctors, trainers, etc.).
PLATFORMS:  iOS + Android + Web
BACKEND:    Supabase + Stripe
AUTH:       Email + Google + Apple
THEME:      Clean, calm, and professional. Light mode.
            Accent: [teal / purple / your color]. Minimal and trustworthy.

FEATURES:
  - Onboarding: service category selection + location
  - Auth
  - Home: nearby providers, featured, categories, search
  - Provider listing: grid + map view, filter by rating/price/distance
  - Provider detail: info, services offered, photos, reviews, availability
  - Booking flow:
      · Select service
      · Select staff member (if applicable)
      · Pick date from calendar
      · Pick available time slot
      · Add notes
      · Confirm + pay (Stripe)
  - My bookings: upcoming, past, cancelled
  - Booking detail: provider info, service, time, status, cancel option
  - Rebook from past bookings
  - Reviews: rate after appointment
  - Push notifications: booking confirmation, reminders (24h + 1h before)
  - Calendar sync (iCal / Google Calendar)
  - In-app chat with provider
  - Profile: personal info, saved providers, payment methods
  - Settings: notification preferences, logout

DATA MODELS:
  - User: id, name, email, phone, avatarUrl
  - Provider: id, name, category, description, images[], rating, location, services[]
  - Service: id, providerId, name, duration, price, description
  - Staff: id, providerId, name, photo, specialties[]
  - TimeSlot: id, providerId, staffId, startTime, endTime, isBooked
  - Booking: id, userId, providerId, serviceId, staffId, startTime, status, paymentId, notes
  - Review: id, bookingId, userId, providerId, rating, text, createdAt

Begin Phase 0. Show full plan first. Output every file completely.
```

---

### 🎮 APP TYPE 10 — Game / Trivia App

```
Read SKILL.md. Activate the full agent skill team.

APP NAME:   [AppName] — Trivia Game
PURPOSE:    A multiplayer trivia game where players compete in
            real-time rounds across different knowledge categories.
PLATFORMS:  iOS + Android
BACKEND:    Supabase (Realtime for multiplayer)
AUTH:       Guest (username only) + Email for saving progress
THEME:      Fun, vibrant, gamified. Dark background with
            neon accents. Bold typography. Celebration animations.

FEATURES:
  - Quick play: solo game against AI
  - Multiplayer: create or join room with 6-char code
  - Real-time match: both players see same question simultaneously
  - 10 questions per round, 15 seconds per question
  - Categories: Science, History, Sports, Pop Culture, Tech, Geography
  - Difficulty levels: Easy / Medium / Hard
  - Power-ups: 50/50, Extra Time, Skip
  - Leaderboard: global + friends weekly ranking
  - Player profile: win rate, total games, accuracy %, badges
  - Achievements: 30+ unlockable badges
  - Daily challenge: one special quiz per day
  - Question of the day widget
  - Friends: add by username, see online status, challenge
  - In-game chat: quick reactions (emojis only)
  - Shop: spend coins on power-ups + avatars
  - Rewarded ads for extra coins

DATA MODELS:
  - User: id, username, avatar, coins, xp, level, stats{}
  - Question: id, text, options[], correctIndex, category, difficulty, explanation
  - GameRoom: id, code, hostId, players[], status, currentQuestion, scores{}
  - Achievement: id, name, description, icon, condition
  - UserAchievement: userId, achievementId, unlockedAt

SPECIAL:
  - Supabase Realtime for multiplayer sync
  - Lottie animations for correct/wrong answer feedback
  - Haptic feedback on answer selection
  - Confetti animation on win

Begin Phase 0. Show full plan first. Output every file completely.
```

---

### 🧘 APP TYPE 11 — Meditation / Wellness App

```
Read SKILL.md. Activate the full agent skill team.

APP NAME:   [AppName] — Mindfulness App
PURPOSE:    A daily mindfulness app with guided meditations,
            breathing exercises, sleep stories, and mood tracking.
PLATFORMS:  iOS + Android
BACKEND:    Supabase + Supabase Storage (audio files)
AUTH:       Email + Apple + Google
THEME:      Calm, soft, peaceful. Gentle gradients (lavender to sky blue).
            Rounded everything. Soft shadows. Slow animations.

FEATURES:
  - Onboarding: goal selection (sleep/stress/focus/happiness)
  - Auth
  - Home: daily greeting, streak, today's recommendation, quick sessions
  - Meditation library: categories (sleep, anxiety, focus, morning, kids)
  - Meditation player:
      · Background soundscapes (rain, forest, ocean)
      · Animated breathing guide
      · Session timer with gentle bell
      · Background audio (plays with screen locked)
  - Breathing exercises: 4-7-8, box breathing, wim hof
  - Sleep stories: long-form audio with soothing narration
  - Body scan: progressive relaxation guide
  - Mood journal: daily check-in, emoji mood picker, optional note
  - Mood tracker: weekly mood chart
  - Streak & stats: meditation minutes this week/month/all time
  - Reminders: custom daily reminder time
  - Favorites: saved sessions
  - Profile: stats, streak, milestones
  - Premium: subscription (RevenueCat) unlocking full library

DATA MODELS:
  - User: id, email, name, goal, streakCount, totalMinutes
  - MeditationSession: id, title, duration, category, audioUrl, instructor, isPremium
  - UserSession: id, userId, sessionId, completedAt, durationListened
  - MoodEntry: id, userId, mood(1-5), note, date
  - Streak: userId, currentStreak, longestStreak, lastSessionDate

SPECIAL:
  - Expo AV for background audio playback
  - RevenueCat for subscription management
  - Lottie for breathing animation
  - Haptics at key mindfulness moments

Begin Phase 0. Show full plan first. Output every file completely.
```

---

### 🚗 APP TYPE 12 — On-Demand Service App (Uber-style)

```
Read SKILL.md. Activate the full agent skill team.

APP NAME:   [AppName] — On-Demand [Service]
PURPOSE:    An app connecting customers who need [rides/cleaning/repair/
            delivery] with nearby service providers in real time.
PLATFORMS:  iOS + Android (two apps: Customer + Provider)
BACKEND:    Supabase (Realtime for location tracking)
AUTH:       Phone OTP
THEME:      Bold and action-oriented. Dark map, bright accent [color].
            Uber-inspired clean lines, clear CTAs.

CUSTOMER APP FEATURES:
  - Onboarding + phone verification
  - Home: map view, pickup location, destination input, service type
  - Nearby providers on map (real-time location pins)
  - Price estimate + ETA before booking
  - Booking confirmation: matched provider card, live tracking
  - Live tracking: provider on map moving toward customer
  - In-app communication: call + chat with provider
  - Payment: cash / card (Stripe) / wallet
  - Rating provider after service
  - Ride/service history
  - Saved locations (home, work)
  - Promotions / referral code
  - SOS / emergency button

PROVIDER APP FEATURES:
  - Onboarding + document verification
  - Online / Offline toggle
  - Incoming request notification (accept/reject with timer)
  - Navigate to customer (Google Maps integration)
  - Job detail + customer info
  - Complete job + collect payment
  - Earnings dashboard: today, week, month
  - Rating + feedback history
  - Withdrawal to bank account

DATA MODELS:
  - Customer: id, name, phone, photo, rating, savedLocations[]
  - Provider: id, name, phone, photo, rating, vehicleInfo, isOnline, location
  - ServiceRequest: id, customerId, providerId, status, pickup, destination, price, distance, createdAt
  - Trip: id, requestId, startTime, endTime, route[], finalPrice, paymentMethod
  - Rating: id, tripId, fromId, toId, score, comment

SPECIAL:
  - Google Maps SDK for routing + live location
  - Supabase Realtime for provider location broadcasting (update every 3s)
  - Background location tracking for providers (expo-task-manager)
  - Socket-style presence for real-time accept/reject

Begin Phase 0. Show full plan first. Output every file completely.
```

---

## 5. FEATURE ADDITION PROMPTS {#features}

Use these when the base app is built and you want to add more.

```
The app is working. Now add a [FEATURE NAME] feature.

Follow SKILL.md patterns exactly for this new feature.
Create:
  - The domain entity/type for [feature]
  - The API/database logic
  - The state management (store/hook)
  - The screen(s) and components
  - Add the route to the navigation

Here is what the feature should do:
[Describe the feature in plain English]

Output every file completely.
```

### Specific Feature Examples

```
Add a real-time chat feature between users.
Each conversation is a list of text messages.
Users can see typing indicators and read receipts.
Use Supabase Realtime for live updates.
Follow SKILL.md architecture.
```

```
Add a subscription / paywall system using RevenueCat.
Free users: 3 sessions per day.
Premium users ($9.99/month): unlimited.
Show upgrade prompt when free user hits the limit.
Add a paywall screen with features comparison.
```

```
Add Google Maps integration to the home screen.
Show nearby [restaurants/providers/properties] as pins.
Clicking a pin opens a bottom sheet with the item preview.
Tapping the preview navigates to the detail screen.
```

```
Add social login options to the existing auth screens.
Add Google Sign-In button on the login page.
Add Apple Sign-In button (iOS only).
Follow the existing auth flow and store patterns.
```

```
Add dark mode support throughout the entire app.
The user can toggle it in Settings.
Persist the preference using [MMKV / UserDefaults / SharedPreferences].
All existing screens must respond to the theme change.
```

```
Add push notifications for [feature].
When [event happens], send a push notification to [user type].
Tapping the notification should navigate to [screen].
Register the push token on sign-in and send it to the backend.
```

---

## 6. BUG FIX AND ITERATION PROMPTS {#iteration}

```
There is a bug on the [Screen Name] screen.
When I [describe the action], [describe what happens wrong].
Expected behavior: [what should happen].
Fix this bug following SKILL.md patterns.
Show me the complete fixed file.
```

```
The [feature] is too slow. 
When [action], the user has to wait [X seconds].
Optimize it. Consider:
  - Caching the data
  - Pagination instead of loading everything
  - Optimistic UI updates
  - Moving heavy computation off the main thread
Show the complete optimized solution.
```

```
The UI on [screen] does not look right on:
  [ ] Small screens (iPhone SE, 375px wide)
  [ ] Large screens (iPad, 768px+)
  [ ] Android (different status bar, font rendering)
Fix the responsive layout. Follow SKILL.md spacing and component rules.
```

```
Refactor [FileName].
It is getting too large (over 300 lines).
Split it into smaller files following SKILL.md architecture:
  - Keep the screen component focused on layout only
  - Move business logic to a custom hook
  - Extract repeated UI into sub-components
Output every new file completely.
```

```
The TypeScript compiler has errors in [file/feature].
Here are the errors:
[paste errors]
Fix all of them without using 'any' type.
Follow SKILL.md type patterns.
```

---

## 7. THE EXACT WORDS THAT CONTROL AGENT BEHAVIOR {#control}

These phrases act as "switches" — they change how the agent responds.

| What You Want | Exact Words To Use |
|---|---|
| Force complete output | `"Output every file completely — no placeholders, no pseudo-code"` |
| Stop the agent skipping | `"Do not summarize or abbreviate any file"` |
| Enforce architecture | `"Follow SKILL.md patterns exactly"` |
| Get a plan first | `"Show the full plan before writing any code"` |
| One phase at a time | `"Build only Phase [N]. Stop after Phase [N] is complete"` |
| Enforce consistency | `"Check all output against SKILL.md before sending"` |
| Get detailed explanation | `"After each file, explain why you chose that pattern"` |
| Stop feature creep | `"Build only what I described. Do not add unrequested features"` |
| Force real data | `"Use realistic placeholder data. No 'lorem ipsum' or 'test data'"` |
| Complete a partial file | `"Continue from: [paste last line of incomplete output]"` |
| Reject bad patterns | `"If you are about to use [bad pattern], stop and ask me first"` |

### Power Phrases (memorize these)
```
"No shortcuts. No placeholders. Every file completely."
```
```
"Follow SKILL.md. If SKILL.md does not cover it, ask me."
```
```
"Do not move forward until this phase is complete and working."
```
```
"Think step by step before writing code."
```
```
"Show me what you plan to build before you build it."
```
```
"If you are unsure about anything, ask. Do not guess."
```

---

## 8. WHAT NOT TO SAY {#donts}

These prompts produce bad results. Avoid them.

| ❌ Don't Say | ✅ Say Instead |
|---|---|
| "Build me an app" | Use the full App Brief Template |
| "Make it look nice" | "Use the theme I described: dark mode, #3b82f6 accent, rounded cards" |
| "Add a feature" | Use the Feature Addition Template with full details |
| "Fix the bug" | Describe exactly what is broken and what should happen |
| "Improve the code" | Specify what to improve: "Reduce re-renders on the Home screen" |
| "Use best practices" | "Follow SKILL.md patterns exactly" |
| "Make it faster" | "Cache the feed API response for 5 minutes using React Query" |
| "Add some screens" | List every screen with its exact purpose |
| "You know what to do" | Always be explicit — agents don't remember previous sessions |
| "Continue" (after a break) | Re-attach SKILL.md and recap what was last built |

---

## 9. TROUBLESHOOTING PROMPTS {#troubleshooting}

When things go wrong, use these exact prompts.

### Agent Forgot the Rules
```
Stop. Re-read SKILL.md completely.
You are not following the architecture rules.
Specifically you broke rule: [quote the rule from SKILL.md].
Undo the last output and redo it correctly following SKILL.md.
```

### Agent Is Drifting From the Pattern
```
The pattern you used for [component/feature] does not match
the pattern defined in SKILL.md.
SKILL.md says to use: [quote the pattern].
Refactor [filename] to match the correct pattern.
Output the complete corrected file.
```

### Agent Produced Partial Code
```
You wrote "// ... rest of the component" in [filename].
That is not acceptable.
Output the complete [filename] with zero abbreviations.
Start from the very first line of the file.
```

### Agent Used Wrong Library or Pattern
```
You used [wrong library] but SKILL.md requires [correct library].
Rewrite [filename] using [correct library].
Follow the pattern shown in SKILL.md section: [section name].
```

### Agent Added Things You Didn't Ask For
```
You added [unwanted feature] which I did not request.
Remove it completely.
Only build what I described in the original brief.
```

### Starting a New Session on an Existing Project
```
We are continuing to build [App Name].
Read SKILL.md first.
Here is a summary of what has been built so far:
  [Phase 0-3 complete: scaffold, data layer, auth, navigation]
  [Currently working on: Phase 4 - Home feed feature]
  [Last file created: src/features/feed/hooks/useFeed.ts]

Continue from where we left off.
Next task: [describe next task]
```

---

## 10. QUICK REFERENCE CHEAT SHEET {#cheatsheet}

### The Minimum Viable Prompt (MVP prompt)
If you're in a hurry, at minimum include these 6 things:

```
Read SKILL.md.

App: [name]
Purpose: [one sentence]
Platforms: [iOS+Android / Web / All]
Backend: [Supabase / Firebase / None]
Auth: [Email+Google / Phone OTP / None]
Features:
  1. [feature]
  2. [feature]
  3. [feature]

Begin Phase 0. Show plan first. Output every file completely.
```

### The 5 Most Important Phrases
```
1. "Read SKILL.md first and confirm."
2. "Output every file completely — no placeholders."
3. "Follow SKILL.md patterns exactly."
4. "Show the plan before writing any code."
5. "Do not skip any file or abbreviate any code."
```

### Platform Defaults (if you don't specify)
| Skill File | Default Backend | Default Auth | Default Styling |
|---|---|---|---|
| Flutter | Firebase | Email + Google | Material 3 |
| Android | Firebase | Email + Google | Material You |
| Expo (React Native) | Supabase | Email + Google + Apple | NativeWind |
| VS Code (Next.js) | Supabase + Drizzle | NextAuth v5 | Tailwind + shadcn |

### Agent Response Quality Signals
| You See This | It Means | Do This |
|---|---|---|
| `// ... rest of component` | Agent is abbreviating | Say: "Output the complete file" |
| `// TODO:` | Logic not implemented | Say: "Implement the TODO now" |
| Pattern doesn't match SKILL.md | Agent drifted | Say: "Re-read SKILL.md and fix this" |
| Agent asks many questions | Brief was too vague | Add more detail to your brief |
| Agent adds unrequested features | Over-eager | Say: "Only build what I asked for" |
| Very short output for complex feature | Agent skipped steps | Say: "This is incomplete. Build all parts" |

---

## 📌 THE ONE-PAGE SUMMARY

**Step 1 — Load the skill**
Place `SKILL.md` in your project root or paste it into the AI chat.

**Step 2 — Say "Read SKILL.md and confirm."**
Wait for the agent to confirm it has read and understood the rules.

**Step 3 — Send your App Brief**
Use the Universal App Brief Template. Fill in every field.
The more detail you give, the better the output.

**Step 4 — Approve the plan**
The agent will show a build plan with phases.
Review it. Say "Plan looks good. Begin Phase 0."

**Step 5 — Build phase by phase**
After each phase: review → approve → continue.
Never skip phases.

**Step 6 — Add features one at a time**
Use the Feature Addition prompt template.
One feature per message.

**Step 7 — Iterate with specific prompts**
Bug fix → describe exactly what breaks.
Improvement → describe exactly what to change.
Always say "Follow SKILL.md" and "output completely."

---

*MASTER PROMPT GUIDE · 2026 Edition*
*Compatible with: Cursor · Windsurf · Bolt · Lovable · v0 · Replit · Copilot · Claude · GPT · Gemini*
*Works with: Flutter SKILL.md · Android SKILL.md · Expo SKILL.md · VS Code SKILL.md*
