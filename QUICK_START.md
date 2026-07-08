# Quick Start Guide - NeuralMatch Premium UI

## 🚀 Getting Started

### 1. Install Dependencies
```bash
cd frontend
npm install
```

### 2. Start Development Server
```bash
npm run dev
# App will be available at http://localhost:3000
```

### 3. Build for Production
```bash
npm run build
npm start
```

---

## 📁 Project Structure

```
frontend/
├── src/
│   ├── app/
│   │   ├── layout.tsx                 # Root layout
│   │   ├── globals.css               # Global styles & variables
│   │   ├── profile/
│   │   │   ├── page.tsx              # My profile page
│   │   │   └── [id]/
│   │   │       └── page.tsx          # Other user's profile
│   │   ├── (auth)/
│   │   ├── feed/
│   │   ├── dating/
│   │   └── ...
│   ├── components/
│   │   ├── EditProfileModal.tsx       # Profile edit form
│   │   ├── ProfileStats.tsx           # Stats cards
│   │   ├── StoriesSection.tsx         # Stories carousel
│   │   ├── Sidebar.tsx
│   │   ├── BottomNav.tsx
│   │   └── ...
│   ├── lib/
│   │   ├── axios.ts                  # API client
│   │   ├── config.ts                 # Configuration
│   │   ├── socket.ts                 # WebSocket
│   │   └── ...
│   ├── store/
│   │   └── authStore.ts              # Zustand auth store
│   └── providers.tsx
└── package.json
```

---

## 🎨 Styling Guide

### Color Variables (Edit in `globals.css`)
```css
:root {
  --bg-main: #000000;           /* Main background */
  --bg-sidebar: #121212;        /* Sidebar bg */
  --bg-card: #181818;           /* Card bg */
  --accent: #2e77d0;            /* Primary blue */
  --accent-light: #3b82f6;      /* Light blue */
  --text-primary: #ffffff;      /* Text color */
}
```

### Common Tailwind Classes

**Backgrounds**:
```tsx
bg-[#121212]           // Card background
bg-gradient-to-r from-[#2e77d0] to-[#3b82f6]  // Blue gradient
bg-black text-white    // Basic dark
```

**Spacing**:
```tsx
p-4                    // Padding
px-6 py-3             // Horizontal & vertical
gap-4                 // Gap between items
```

**Effects**:
```tsx
rounded-2xl           // Large border radius
border border-white/10 // Subtle border
shadow-lg shadow-[#2e77d0]/20  // Glow effect
backdrop-blur-sm       // Blur background
```

**Hover States**:
```tsx
hover:scale-105       // Zoom on hover
hover:from-[#3b82f6]  // Change gradient
hover:shadow-lg       // Add shadow
transition-all        // Smooth animation
```

---

## 🔧 Common Tasks

### Add a New Profile Field

1. **Update Auth Store** (`store/authStore.ts`)
```typescript
export interface User {
  // ... existing fields
  myNewField?: string;
}
```

2. **Update Edit Modal** (`components/EditProfileModal.tsx`)
```typescript
// Add to formData state
const [formData, setFormData] = useState({
  // ... existing fields
  myNewField: user?.myNewField || "",
});

// Add form input
<input
  name="myNewField"
  value={formData.myNewField}
  onChange={handleInputChange}
  placeholder="Enter value..."
/>
```

3. **Update API Call**
```typescript
formDataToSend.append("myNewField", formData.myNewField);
```

### Update Profile Stats

Edit `components/ProfileStats.tsx`:
```typescript
const stats = [
  // Add new stat
  {
    icon: NewIcon,
    label: "New Stat",
    value: calculateNewStat(),
    color: "from-blue-600 to-cyan-600",
  },
];
```

### Add New Story Type

Edit `components/StoriesSection.tsx`:
```typescript
const stories: Story[] = [
  // Add new story
  {
    id: "4",
    title: "New Story",
    icon: "🎯",
    content: user?.newField || "Not specified",
    timestamp: "Today",
    bgGradient: "from-indigo-600 to-blue-600",
  },
];
```

---

## 📡 API Integration

### Making API Calls

```typescript
import api from '@/lib/axios';

// GET
const data = await api.get('/users/profile');

// POST
const result = await api.post('/posts', { content: 'Hello' });

// PUT
const updated = await api.put('/users/profile', { bio: 'New bio' });

// DELETE
await api.delete('/posts/123');

// With FormData (file upload)
const formData = new FormData();
formData.append('avatar', file);
const res = await api.post('/users/profile', formData, {
  headers: { 'Content-Type': 'multipart/form-data' }
});
```

### Error Handling

```typescript
try {
  const res = await api.get('/users/profile');
  setData(res.data);
} catch (error) {
  if (error.response?.status === 401) {
    // Handle unauthorized
    router.push('/login');
  } else if (error.response?.status === 404) {
    // Handle not found
    setError('User not found');
  } else {
    // Handle other errors
    console.error(error);
  }
}
```

---

## 🧩 Component Examples

### Creating a New Component

```typescript
// components/MyComponent.tsx
"use client";

import { useState } from "react";
import { SomeIcon } from "lucide-react";

interface MyComponentProps {
  title: string;
  onAction?: () => void;
}

export default function MyComponent({ 
  title, 
  onAction 
}: MyComponentProps) {
  const [loading, setLoading] = useState(false);

  const handleClick = async () => {
    setLoading(true);
    try {
      // Do something
      onAction?.();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-white">{title}</h2>
      
      <button
        onClick={handleClick}
        disabled={loading}
        className="px-4 py-2 bg-[#2e77d0] hover:bg-[#3b82f6] text-white rounded-lg transition-colors disabled:opacity-50"
      >
        {loading ? "Loading..." : "Click me"}
      </button>
    </div>
  );
}
```

---

## 🎯 Best Practices

### 1. Use Responsive Design
```tsx
// Mobile first, then enhance
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
```

### 2. Handle Loading States
```tsx
if (loading) return <LoadingSpinner />;
if (error) return <ErrorMessage error={error} />;
```

### 3. Use Proper TypeScript
```tsx
interface Props {
  user: User;
  posts: Post[];
  onUpdate?: (data: any) => void;
}

export default function Component({ user, posts, onUpdate }: Props) {
  // ...
}
```

### 4. Component Composition
```tsx
// ✅ Good - Reusable components
<ProfileHeader user={user} />
<ProfileStats posts={posts} />
<ProfileGallery posts={posts} />

// ❌ Bad - Everything in one component
<div>
  {/* 500 lines of code */}
</div>
```

### 5. Accessibility
```tsx
// Use semantic HTML
<button aria-label="Close modal">✕</button>

// Keyboard navigation
<input onKeyDown={(e) => e.key === 'Enter' && submit()} />

// Screen reader text
<span className="sr-only">Loading...</span>
```

---

## 🐛 Debugging

### Enable Debug Mode
```typescript
// In components
console.log("[v0] Debug info:", data);
```

### Check Console
- Open browser DevTools (F12)
- Go to Console tab
- Look for errors or logs

### Network Requests
- Open DevTools → Network tab
- Make API call
- Check request/response

### React DevTools
- Install React DevTools browser extension
- Inspect component props and state

---

## 📊 Performance Tips

1. **Use Images Efficiently**
   ```tsx
   import Image from 'next/image';
   <Image src="/image.png" alt="Description" width={200} height={200} />
   ```

2. **Lazy Load Components**
   ```tsx
   const HeavyComponent = dynamic(() => import('./Heavy'), { ssr: false });
   ```

3. **Memoize Components**
   ```tsx
   export default memo(MyComponent);
   ```

4. **Use SWR for Data**
   ```tsx
   const { data, error } = useSWR('/api/data', fetcher);
   ```

---

## 🚀 Deployment

### Deploy to Vercel

1. **Connect GitHub**
   ```bash
   git push origin main
   ```

2. **Vercel Dashboard**
   - Go to vercel.com
   - Import your repo
   - Add environment variables
   - Click Deploy

3. **Environment Variables**
   ```
   NEXT_PUBLIC_API_URL=your-api-url
   NEXT_PUBLIC_WS_URL=your-websocket-url
   ```

---

## 📚 Resources

- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com)
- [Lucide Icons](https://lucide.dev)
- [React Docs](https://react.dev)
- [TypeScript](https://www.typescriptlang.org/docs)

---

## ❓ FAQ

**Q: How do I change the blue color?**
A: Edit `--accent` in `globals.css`

**Q: How do I add a new page?**
A: Create a folder in `app/` with `page.tsx`

**Q: How do I connect to the API?**
A: Use `api.get()`, `api.post()` from `lib/axios.ts`

**Q: How do I add a new component?**
A: Create `.tsx` file in `components/` folder

**Q: How do I fix styling issues?**
A: Check Tailwind classes, inspect in DevTools, verify viewport

---

## 🆘 Common Issues

### Module Not Found
- Run `npm install` to install dependencies
- Check import paths are correct

### API Call Fails
- Check backend is running
- Verify API URL in `.env.local`
- Check network tab for errors

### Styling Not Applied
- Restart dev server
- Clear browser cache
- Check class names are correct

### Build Errors
- Run `npm run build` to check
- Look at error message carefully
- Fix TypeScript errors

---

## 💡 Next Steps

1. ✅ Profile page redesigned - DONE
2. 📝 Add comments feature (See FEATURE_ROADMAP.md)
3. 🔔 Add notifications
4. 💬 Add direct messaging
5. 🎨 Add story creation
6. 🔍 Add user discovery
7. 🏆 Add achievement badges

---

## 📞 Need Help?

- Check documentation in project root
- Review component examples
- Look at similar components
- Test in browser DevTools
- Check console for errors
