# Sea Scroll data model (ERD)

```mermaid
erDiagram
  USERS {
    string id PK
    string email
    string firstName
    string lastName
    string profileImageUrl
    string stripeCustomerId
    string stripeSubscriptionId
    string revenueCatUserId
    string revenueCatEntitlement
    timestamp revenueCatExpiresAt
    string pricingTier
    string language
    string tradition
    string traditionCategory
    string personaTitle
    boolean hasSeenTranslationTooltip
    boolean hasSeenVerseTooltip
    boolean hasSeenActionBarTooltip
  }
  CONVERSATIONS {
    int id PK
    string title
    string sessionId
    string userId
    timestamp createdAt
  }
  MESSAGES {
    int id PK
    int conversationId FK
    string role
    string content
    timestamp createdAt
  }
  NOTES {
    string id PK
    string userId
    string verseRef
    string verseText
    string content
    string_array tags
    int bookId
    int chapter
    int verse
    timestamp createdAt
    timestamp updatedAt
  }
  AUTH_SESSIONS {
    string sid PK
    json sess
    timestamp expire
  }
  FEATURE_USAGE {
    string id PK
    string userId
    string feature
    timestamp periodStart
    int count
  }
  DAILY_USAGE {
    string id PK
    string userId
    date date
    int chatCount
    int searchCount
    int synopsisCount
    int insightCount
  }
  USER_CREDITS {
    string id PK
    string userId
    int credits
    timestamp purchasedAt
  }
  PUSH_TOKENS {
    string id PK
    string userId
    string deviceToken
    string platform
    string timezone
    int utcOffset
    timestamp updatedAt
  }
  NOTIFICATION_TYPES {
    string id PK
    string name
    string description
    boolean defaultEnabled
    int sendDay
    int sendHour
    int priority
    boolean isActive
  }
  USER_NOTIFICATION_PREFERENCES {
    string id PK
    string userId
    string notificationTypeId
    boolean enabled
  }
  NOTIFICATION_LOG {
    string id PK
    string notificationTypeId
    string verseReference
    string verseText
    timestamp sentAt
    int recipientCount
    string status
  }
  PRAYER_REQUESTS {
    string id PK
    string userId
    string name
    string email
    string content
    boolean isAnonymous
    string status
    timestamp createdAt
  }
  PRAYER_SESSIONS {
    string id PK
    string userId
    int durationSeconds
    boolean withMusic
    timestamp completedAt
  }
  ETHIOPIAN_BIBLE_BOOKS {
    int id PK
    string name
    string nameAmharic
    int chapters
    string testament
    string category
    int displayOrder
  }
  ETHIOPIAN_BIBLE_VERSES {
    string id PK
    int bookId FK
    int chapter
    int verse
    string textEnglish
    string textAmharic
    string heading
  }
  USERS ||--o{ CONVERSATIONS : "account association"
  CONVERSATIONS ||--o{ MESSAGES : contains
  USERS ||--o{ NOTES : owns
  USERS ||--o{ FEATURE_USAGE : accrues
  USERS ||--o{ DAILY_USAGE : accrues
  USERS ||--o{ USER_CREDITS : has
  USERS ||--o{ PUSH_TOKENS : registers
  USERS ||--o{ USER_NOTIFICATION_PREFERENCES : chooses
  NOTIFICATION_TYPES ||--o{ USER_NOTIFICATION_PREFERENCES : configures
  NOTIFICATION_TYPES ||--o{ NOTIFICATION_LOG : records
  USERS ||--o{ PRAYER_REQUESTS : submits
  USERS ||--o{ PRAYER_SESSIONS : completes
  ETHIOPIAN_BIBLE_BOOKS ||--o{ ETHIOPIAN_BIBLE_VERSES : contains
```

Plain English: accounts own study data, notifications and prayer records; conversations contain messages; and Ethiopian Bible verse rows belong to books. The session table stores cookie-session data as JSON and expiration time, without a relational user foreign key. Bible text from other translations is obtained from a service rather than represented by these database tables. Some account associations are application-level string IDs, not enforced database foreign keys. Stripe and RevenueCat products/subscriptions are mainly managed by their external services; this diagram shows only account-side identifiers and entitlement fields.

Schema-only or legacy session-based items such as `bible_notes` and `reading_progress` are omitted from the core ERD because their connection to current Sea Scroll screens is not fully established.
