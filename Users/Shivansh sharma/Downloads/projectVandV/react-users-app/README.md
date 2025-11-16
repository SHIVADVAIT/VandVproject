# React Users Directory Component

## 📋 Task Description

A React component that demonstrates:
- ✅ **API Integration**: Fetches data from `https://jsonplaceholder.typicode.com/users`
- ✅ **Tailwind CSS**: Responsive table styling
- ✅ **SEO Optimization**: Meta tags for title and description
- ✅ **Caching**: localStorage caching with 5-minute expiration

## 🚀 Setup Instructions

### 1. Install Dependencies
```bash
cd react-users-app
npm install
```

### 2. Run Development Server
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### 3. Build for Production
```bash
npm run build
```

## 📁 Project Structure

```
react-users-app/
├── src/
│   ├── Users.jsx        # Main component with API fetch and caching
│   ├── App.jsx          # Root component
│   ├── main.jsx         # Entry point
│   └── index.css        # Tailwind CSS imports
├── index.html           # HTML with SEO meta tags
├── package.json         # Dependencies
├── vite.config.js       # Vite configuration
├── tailwind.config.js   # Tailwind CSS configuration
└── postcss.config.js    # PostCSS configuration
```

## ✅ Verification Points

### 1. **Tailwind Classes Used Correctly** ✅
- Responsive table with `min-w-full`, `overflow-x-auto`
- Proper spacing: `px-6 py-4`, `px-4 py-8`
- Hover effects: `hover:bg-gray-50`, `hover:bg-blue-700`
- Color classes: `bg-gray-100`, `text-gray-800`, `border-gray-200`

### 2. **API Integration** ✅
- Fetches from `https://jsonplaceholder.typicode.com/users`
- Displays all user fields: id, name, username, email, phone, website, city, company

### 3. **SEO Meta Tags** ✅
Located in `index.html`:
```html
<title>Users Directory - React API Integration with Tailwind CSS</title>
<meta name="description" content="A responsive React component that fetches and displays user data..." />
```

### 4. **Caching Logic** ✅
- Uses `localStorage` to cache API data
- 5-minute cache duration
- Automatic cache validation
- Manual refresh option

## 📸 Component Features

### Responsive Table
- Displays 8 columns: ID, Name, Username, Email, Phone, Website, City, Company
- Horizontal scroll on mobile devices
- Hover effects on rows
- Clean, professional styling

### Caching System
```javascript
const CACHE_KEY = 'users_cache';
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes
```

- First load: Fetches from API and caches
- Subsequent loads: Uses cached data if valid
- Refresh button: Clears cache and fetches fresh data

### Loading States
- Loading spinner while fetching
- Error handling with user-friendly messages
- Console logs for debugging

## 📊 Sample Data Structure

The API returns users with this structure:
```json
{
  "id": 1,
  "name": "Leanne Graham",
  "username": "Bret",
  "email": "Sincere@april.biz",
  "address": {
    "street": "Kulas Light",
    "suite": "Apt. 556",
    "city": "Gwenborough",
    "zipcode": "92998-3874"
  },
  "phone": "1-770-736-8031 x56442",
  "website": "hildegard.org",
  "company": {
    "name": "Romaguera-Crona",
    "catchPhrase": "Multi-layered client-server neural-net"
  }
}
```

## 🎨 Tailwind Classes Reference

| Class | Purpose |
|-------|---------|
| `container mx-auto` | Centered container |
| `overflow-x-auto` | Horizontal scroll for table |
| `min-w-full` | Full width table |
| `hover:bg-gray-50` | Row hover effect |
| `shadow-lg` | Table shadow |
| `rounded-lg` | Rounded corners |
| `divide-y` | Row dividers |

## 🔍 SEO Features

- Descriptive title tag
- Meta description (155 characters)
- Keyword meta tags
- Open Graph tags for social sharing
- Twitter Card tags
- Proper HTML5 semantic structure

## 📝 Submission Files

1. ✅ **Users.jsx** - Main component with all functionality
2. ✅ **Screenshot** - Take a screenshot of the running application showing the table with data

## 🧪 Testing the Component

1. Open browser DevTools (F12)
2. Go to Network tab - verify API call to JSONPlaceholder
3. Go to Application → Local Storage - see cached data
4. Click "Refresh Data" button - verify cache is cleared and new data fetched
5. Reload page - verify cached data is used (no network call)
6. Wait 5+ minutes and reload - verify fresh API call

## 💡 Key Implementation Details

- **React Hooks**: `useState`, `useEffect`
- **Async/Await**: For API calls
- **Error Handling**: Try-catch blocks
- **Conditional Rendering**: Loading and error states
- **LocalStorage API**: For caching
- **Responsive Design**: Mobile-first approach with Tailwind

---

**Note**: This component is production-ready and follows React best practices with proper error handling, loading states, and optimization through caching.
