# Component Structure Guide

## Profile Page Components

### Main Profile Page (`/app/profile/page.tsx`)

```
┌─────────────────────────────────────────────────────┐
│                  Hero Section                        │
├─────────────────────────────────────────────────────┤
│ ┌──────────────┐        ┌──────────────────────┐   │
│ │              │        │  Username            │   │
│ │  Avatar      │        │  Bio                 │   │
│ │  (Large)     │        │  Personal Details    │   │
│ │ (Glow)       │        │  Cards               │   │
│ └──────────────┘        │  Edit Button         │   │
│                         └──────────────────────┘   │
└─────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────┐
│            Profile Stats Section                     │
├─────────────────────────────────────────────────────┤
│  ┌─────────┐    ┌──────────┐    ┌──────────┐      │
│  │ Posts   │    │ Followers│    │   Likes  │      │
│  │   12    │    │   456    │    │  2,341   │      │
│  └─────────┘    └──────────┘    └──────────┘      │
└─────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────┐
│             Stories Section                          │
├─────────────────────────────────────────────────────┤
│  ┌──────────────────────────────────────────────┐  │
│  │        Interactive Story Carousel            │  │
│  │  [Currently Reading] [Hobby] [Interests]     │  │
│  │       ← [Large Story Card] →                 │  │
│  │          ••• (indicators)                    │  │
│  └──────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────┐
│              Gallery Section                         │
├─────────────────────────────────────────────────────┤
│  ┌────┐ ┌────┐ ┌────┐ ┌────┐                       │
│  │ P1 │ │ P2 │ │ P3 │ │ P4 │                       │
│  └────┘ └────┘ └────┘ └────┘                       │
│  ┌────┐ ┌────┐ ┌────┐ ┌────┐                       │
│  │ P5 │ │ P6 │ │ P7 │ │ P8 │                       │
│  └────┘ └────┘ └────┘ └────┘                       │
└─────────────────────────────────────────────────────┘
```

## Component Breakdown

### 1. EditProfileModal
**Location**: `components/EditProfileModal.tsx`

**Props**:
```typescript
interface EditProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: any;
  onSave: (updatedUser: any) => void;
}
```

**Features**:
- Modal overlay with backdrop blur
- File upload input for profile photo
- Text fields for:
  - Username
  - Bio (150 char limit with counter)
  - Favorite Book
  - Hobby
  - Interests (comma-separated)
- Loading state on save button
- Form validation

**Usage**:
```tsx
<EditProfileModal
  isOpen={isEditModalOpen}
  onClose={() => setIsEditModalOpen(false)}
  user={currentUser}
  onSave={handleProfileSave}
/>
```

---

### 2. ProfileStats
**Location**: `components/ProfileStats.tsx`

**Props**:
```typescript
interface ProfileStatsProps {
  posts: any[];
  followers: number;
  following: number;
}
```

**Features**:
- 3 gradient stat cards
- Dynamic calculation of total likes
- Icon + label + value layout
- Hover scale effect

**Stats Shown**:
1. Posts (from array length)
2. Followers (passed number)
3. Total Likes (calculated from posts)

**Usage**:
```tsx
<ProfileStats
  posts={posts}
  followers={currentUser?.followers?.length || 0}
  following={currentUser?.following?.length || 0}
/>
```

---

### 3. StoriesSection
**Location**: `components/StoriesSection.tsx`

**Props**:
```typescript
interface StoriesSectionProps {
  user: any;
  isOwnProfile: boolean;
  onAddStory?: () => void;
}
```

**Features**:
- Carousel with 3 story cards:
  1. Currently Reading (📖)
  2. Hobby (🎨)
  3. Interests (⭐)
- Navigation buttons (prev/next)
- Click-through indicators
- Progress bar
- Gradient backgrounds
- Decorative elements (geometric shapes)

**Story Card Structure**:
```
┌─────────────────────────────┐
│ 🎨 Hobby        [Today]     │
│                             │
│ Gradient Background         │
│ with Decorative Shapes      │
│                             │
│ Photography                 │
│                             │
│ ═════════════════════════   │ (progress bar)
└─────────────────────────────┘
```

**Usage**:
```tsx
<StoriesSection
  user={currentUser}
  isOwnProfile={true}
  onAddStory={() => { /* TODO */ }}
/>
```

---

## Data Flow

### Profile Page Component Flow

```
ProfilePage
├── useAuthStore() → get current user
├── useState(posts)
├── useState(isEditModalOpen)
├── useState(currentUser)
│
├── useEffect() → fetch posts from API
│
├── handleProfileSave() → update local state
│
└── Render:
    ├── Hero Section
    │   ├── Avatar with glow
    │   ├── User info
    │   ├── Personal details cards
    │   └── Edit Profile button
    │
    ├── ProfileStats (component)
    │   ├── Posts card
    │   ├── Followers card
    │   └── Likes card
    │
    ├── StoriesSection (component)
    │   └── Interactive carousel
    │
    ├── Gallery Section
    │   ├── Posts grid (4 columns)
    │   └── Hover overlays
    │
    └── EditProfileModal (component)
        └── Modal form
```

---

## API Integration Points

### Endpoints Used

1. **Fetch User Posts**
   ```
   GET /posts/user/{userId}
   Response: Post[]
   ```

2. **Update Profile**
   ```
   PUT /users/profile
   Body: FormData (multipart/form-data)
   Fields: username, bio, favoriteBook, hobby, interests, avatar
   ```

3. **Follow User**
   ```
   POST /users/{userId}/follow
   ```

4. **Unfollow User**
   ```
   POST /users/{userId}/unfollow
   ```

5. **Get User Info**
   ```
   GET /users/{userId}
   Response: User object
   ```

---

## Styling Architecture

### Color Variables (globals.css)
```css
:root {
  --accent: #2e77d0;           /* Primary blue */
  --accent-light: #3b82f6;     /* Secondary blue */
  --bg-main: #000000;          /* Main background */
  --bg-card: #181818;          /* Card background */
  --text-primary: #ffffff;     /* Primary text */
  --text-secondary: #b3b3b3;   /* Secondary text */
}
```

### Gradient Patterns Used
```
from-[#2e77d0] to-[#3b82f6]          (Blue)
from-purple-600 to-pink-600          (Purple-Pink)
from-green-600 to-emerald-600        (Green)
from-red-600 to-orange-600           (Red-Orange)
```

### Common Classes
- `glass` - Light glassmorphism
- `glass-strong` - Strong glassmorphism
- `glow-purple` - Purple glow effect
- `text-glow` - Text shadow glow

---

## Responsive Breakpoints

```
Mobile (< 768px):
- Single column layouts
- 100% width elements
- Touch-friendly spacing

Tablet (md: 768px-1024px):
- 2-3 column grids
- Side-by-side layouts
- Adjusted padding

Desktop (lg: 1024px+):
- 4 column grids
- Optimal spacing
- Full-width content
```

---

## Animation Effects

### Page Transitions
- Fade in on load
- Smooth scroll behavior

### Component Animations
- Hover scale: `hover:scale-105`
- Glow effects on hover
- Smooth color transitions

### Modal Animation
- Backdrop blur in
- Modal scale in

### Gallery
- Image zoom on hover: `group-hover:scale-110`
- Overlay fade in: `opacity-0 group-hover:opacity-100`

---

## Accessibility Features

- Semantic HTML structure
- ARIA labels on buttons
- Keyboard navigation support
- Color contrast compliance
- Alt text on images
- Skip-to-content links (to be added)
- Focus states on interactive elements

---

## Performance Considerations

- Lazy loading images
- Code splitting with dynamic imports
- Optimized renders with proper dependencies
- CSS class consolidation
- Minimal re-renders with proper React hooks usage

---

## Future Enhancement Opportunities

1. **Animations**
   - Parallax scrolling
   - Staggered animations
   - Page transitions

2. **Interactivity**
   - Story drag/swipe
   - Infinite scroll on posts
   - Post detail modal

3. **Features**
   - Story creation
   - Pinned posts
   - Post scheduling

4. **Performance**
   - Image optimization
   - Virtualization for large lists
   - Service worker caching
