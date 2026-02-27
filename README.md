# Catatan Perubahan - Todo List App

## Daftar Isi

1. [Ringkasan Proyek](#ringkasan-proyek)
2. [Tech Stack](#tech-stack)
3. [Struktur Folder](#struktur-folder)
4. [Revisi #1 - Refactoring dan CRUD + Search](#revisi-1---refactoring-dan-crud--search)
5. [Revisi #2 - Sign In Page + Zustand Global Store](#revisi-2---sign-in-page--zustand-global-store)

---

## Ringkasan Proyek

Aplikasi Todo List yang dibangun dengan React + TypeScript + Vite + Tailwind CSS v4. Mendukung fitur CRUD lengkap (Create, Read, Update, Delete), pencarian todo, dark/light mode, halaman Sign In, dan global state management menggunakan Zustand.

---

## Tech Stack

| Teknologi      | Versi    | Keterangan                          |
| -------------- | -------- | ----------------------------------- |
| React          | ^19.2.0  | Library UI                          |
| TypeScript     | ~5.9.3   | Type safety                         |
| Vite           | ^7.3.1   | Build tool dan dev server           |
| Tailwind CSS   | ^4.2.0   | Utility-first CSS framework         |
| React Router   | ^7.13.0  | Client-side routing                 |
| Zustand        | ^5.0.0   | Global state management             |

---

## Struktur Folder

```
src/
├── assets/                     # Gambar background dan icon
│   ├── bg-mountain.png
│   ├── bg-mountain-dark.jpg
│   ├── Combined Shape.png      # Moon icon
│   └── sun-shape.png           # Sun icon
├── components/
│   ├── Header.tsx              # Navbar (judul, email user, tombol sign out dan theme toggle)
│   ├── SearchBar.tsx           # [BARU] Komponen pencarian todo
│   ├── TodoInput.tsx           # Input untuk menambahkan todo baru
│   ├── TodoList.tsx            # Daftar todo (dengan fitur edit inline)
│   └── TodoFilters.tsx         # Filter (All/Active/Completed) dan Clear Completed
├── context/
│   └── ThemeContext.tsx         # [BARU] Context untuk dark/light mode (menghilangkan prop drilling)
├── hooks/
│   └── useTodos.ts             # [BARU] Custom hook untuk semua logika todo (separation of concerns)
├── pages/
│   └── SignIn.tsx              # [BARU] Halaman Sign In
├── store/
│   └── useAuthStore.ts         # [BARU] Zustand store untuk data autentikasi
├── types.ts                    # [BARU] File type definitions (Todo interface, Filter type)
├── App.tsx                     # Komponen utama Todo App
├── main.tsx                    # Entry point dengan routing dan auth guard
└── index.css                   # Global styles dan Tailwind config
```

---

## Revisi #1 - Refactoring dan CRUD + Search

### Latar Belakang

Revisi ini dilakukan berdasarkan feedback dari guru yang mencakup 11 poin perbaikan pada kode awal.

### Feedback Guru dan Solusi yang Diterapkan

#### 1. Separation of Concerns - Custom Hook `useTodos`

**Masalah:** State dan business logic (add, toggle, delete, clear, filter) masih bercampur langsung di komponen App, membuat App cepat membesar dan sulit di-maintain.

**Solusi:** Dibuat custom hook `src/hooks/useTodos.ts` yang mengekstrak SEMUA state dan logic keluar dari App.tsx.

```typescript
// src/hooks/useTodos.ts
export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>(initialTodos);
  const [filter, setFilter] = useState<Filter>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Semua fungsi CRUD ada di sini:
  const addTodo = useCallback((text: string) => { ... }, []);
  const toggleTodo = useCallback((id: number) => { ... }, []);
  const deleteTodo = useCallback((id: number) => { ... }, []);
  const editTodo = useCallback((id: number, newText: string) => { ... }, []);
  const clearCompleted = useCallback(() => { ... }, []);

  // Memoized computed values:
  const filteredTodos = useMemo(() => { ... }, [todos, filter, searchQuery]);
  const activeCount = useMemo(() => { ... }, [todos]);

  return { todos: filteredTodos, filter, searchQuery, activeCount, ... };
}
```

**Penggunaan di App.tsx menjadi sangat bersih:**

```typescript
function App() {
  const { todos, filter, searchQuery, activeCount, setFilter, ... } = useTodos();
  // App.tsx sekarang hanya mengurus layout/rendering
}
```

---

#### 2. Functional Update pada setState

**Masalah:** `addTodo` menggunakan `setTodos([newTodo, ...todos])` yang bergantung pada closure state lama, berpotensi stale state.

**Solusi:** Semua setter sekarang menggunakan functional update pattern:

```typescript
// SEBELUM (berpotensi stale state):
setTodos([newTodo, ...todos]);

// SESUDAH (aman dari stale state):
setTodos((prev) => [newTodo, ...prev]);
```

Diterapkan pada semua fungsi: `addTodo`, `toggleTodo`, `deleteTodo`, `editTodo`, dan `clearCompleted`.

---

#### 3. ID Generation yang Lebih Aman

**Masalah:** `Date.now()` untuk id berpotensi collision jika dipanggil sangat cepat.

**Solusi:** Menggunakan increment-based ID dengan variabel modul:

```typescript
let nextId = 7; // dimulai setelah ID todo terakhir di initialTodos

const addTodo = useCallback((text: string) => {
  const newTodo: Todo = {
    id: nextId++, // auto-increment, tidak mungkin collision
    text: trimmed,
    completed: false,
  };
  setTodos((prev) => [newTodo, ...prev]);
}, []);
```

---

#### 4. Memoization dengan `useMemo`

**Masalah:** `filteredTodos` dihitung ulang setiap render tanpa memoization; `todos.filter((t) => !t.completed).length` juga dihitung ulang berulang kali.

**Solusi:** Keduanya sekarang di-memoize:

```typescript
const filteredTodos = useMemo(() => {
  return todos.filter((todo) => {
    const matchesFilter =
      filter === "all" ? true
      : filter === "active" ? !todo.completed
      : todo.completed;
    const matchesSearch = todo.text.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });
}, [todos, filter, searchQuery]);

const activeCount = useMemo(
  () => todos.filter((t) => !t.completed).length,
  [todos]
);
```

---

#### 5. Type Definitions Terpisah

**Masalah:** Tipe union untuk filter ditulis inline di `useState`; tidak reusable.

**Solusi:** Dibuat file `src/types.ts` terpisah:

```typescript
// src/types.ts
export interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

export type Filter = "all" | "active" | "completed";
```

Sekarang bisa di-import dari manapun: `import type { Todo, Filter } from "../types"`.

---

#### 6. Menghilangkan Prop Drilling dengan Context

**Masalah:** `darkMode` dikirim sebagai props ke banyak komponen (Header, TodoInput, TodoList, TodoFilters), menyebabkan prop drilling.

**Solusi:** Dibuat `src/context/ThemeContext.tsx`:

```typescript
// src/context/ThemeContext.tsx
const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [darkMode, setDarkMode] = useState<boolean>(false);
  const toggleDarkMode = () => setDarkMode((prev) => !prev);
  return (
    <ThemeContext.Provider value={{ darkMode, toggleDarkMode }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextType {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used within a ThemeProvider");
  return context;
}
```

**Penggunaan di komponen (tidak perlu props lagi):**

```typescript
// Di komponen manapun, cukup:
const { darkMode } = useTheme();
```

---

#### 7. Validasi Input pada addTodo

**Masalah:** Text kosong atau hanya spasi tetap bisa masuk ke daftar todo.

**Solusi:** Ditambahkan validasi trim + early return:

```typescript
const addTodo = useCallback((text: string) => {
  const trimmed = text.trim();
  if (!trimmed) return; // tidak menambahkan jika kosong/spasi saja
  // ... lanjut buat todo
}, []);
```

---

#### 8. useCallback untuk Fungsi Handler

**Masalah:** Fungsi handler dibuat ulang setiap render, menyebabkan re-render yang tidak perlu pada child components.

**Solusi:** Semua handler di-wrap dengan `useCallback`:

```typescript
const addTodo = useCallback((text: string) => { ... }, []);
const toggleTodo = useCallback((id: number) => { ... }, []);
const deleteTodo = useCallback((id: number) => { ... }, []);
const editTodo = useCallback((id: number, newText: string) => { ... }, []);
const clearCompleted = useCallback(() => { ... }, []);
```

---

#### 9. Fitur CRUD Lengkap (Create, Read, Update, Delete)

**Fitur baru - Update/Edit Todo:**

Di `src/components/TodoList.tsx`, ditambahkan kemampuan inline editing:

- **Double-click** pada teks todo untuk masuk ke mode edit
- **Klik ikon pensil** (muncul saat hover) untuk masuk ke mode edit
- **Enter** untuk menyimpan perubahan
- **Escape** untuk membatalkan
- **Blur** (klik di luar) juga menyimpan

```typescript
const [editingId, setEditingId] = useState<number | null>(null);
const [editText, setEditText] = useState<string>("");

const startEditing = (todo: Todo) => {
  setEditingId(todo.id);
  setEditText(todo.text);
};

const saveEdit = (id: number) => {
  if (editText.trim()) {
    onEdit(id, editText);
  }
  setEditingId(null);
};
```

Ringkasan CRUD:

| Operasi    | Cara Penggunaan                                          |
| ---------- | -------------------------------------------------------- |
| **Create** | Ketik di input atas, tekan Enter                         |
| **Read**   | Daftar todo ditampilkan dengan filter dan search         |
| **Update** | Double-click teks / klik ikon pensil, Enter untuk simpan |
| **Delete** | Klik ikon X saat hover pada todo                         |

---

#### 10. Fitur Search

Dibuat komponen baru `src/components/SearchBar.tsx`:

```typescript
export default function SearchBar({ searchQuery, onSearchChange }: SearchBarProps) {
  return (
    <div className="relative flex items-center">
      <svg className="absolute left-4 ...">...</svg> {/* Search icon */}
      <input
        type="text"
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder="Search todos..."
      />
    </div>
  );
}
```

Search bekerja secara real-time (filter saat mengetik) dan dikombinasikan dengan filter status (All/Active/Completed) di dalam `useMemo` pada `useTodos.ts`.

---

#### 11. Formatting dan Cleanup

- Dihapus komentar yang tidak perlu seperti `{/* HERO */}`
- Dihapus spacing kosong berlebihan
- Emoji icon diganti dengan SVG icon yang proper
- Ditambahkan ARIA labels untuk aksesibilitas

---

## Revisi #2 - Sign In Page + Zustand Global Store

### Latar Belakang

Tugas dari guru:
- Buat halaman Sign In pada aplikasi Todo List
- Simpan data input dari Sign In di global store Zustand
- Tampilkan data email di navbar aplikasi Todo

### Perubahan Detail

#### 1. Instalasi Zustand

Ditambahkan dependency `zustand` versi ^5.0.0 di `package.json`:

```json
"dependencies": {
  "zustand": "^5.0.0"
}
```

---

#### 2. Zustand Auth Store (`src/store/useAuthStore.ts`)

Dibuat global store menggunakan Zustand untuk menyimpan data autentikasi:

```typescript
import { create } from "zustand";

interface AuthState {
  email: string;        // email user yang login
  isLoggedIn: boolean;  // status login
  signIn: (email: string) => void;  // action untuk login
  signOut: () => void;              // action untuk logout
}

export const useAuthStore = create<AuthState>((set) => ({
  email: "",
  isLoggedIn: false,
  signIn: (email: string) => set({ email, isLoggedIn: true }),
  signOut: () => set({ email: "", isLoggedIn: false }),
}));
```

**Penjelasan:**
- `create<AuthState>` membuat store global yang bisa diakses dari komponen manapun
- `signIn(email)` menyimpan email dan mengubah `isLoggedIn` menjadi `true`
- `signOut()` menghapus email dan mengubah `isLoggedIn` menjadi `false`
- Tidak perlu Provider/wrapper -- Zustand bisa langsung digunakan di komponen manapun

**Cara akses di komponen:**
```typescript
// Ambil satu field saja (recommended, lebih optimal):
const email = useAuthStore((state) => state.email);
const signIn = useAuthStore((state) => state.signIn);

// Atau ambil semua (kurang optimal, re-render saat field apapun berubah):
const { email, isLoggedIn, signIn, signOut } = useAuthStore();
```

---

#### 3. Halaman Sign In (`src/pages/SignIn.tsx`)

Halaman sign in lengkap dengan fitur berikut:

**State lokal:**
```typescript
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const [showPassword, setShowPassword] = useState(false);
const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
```

**Validasi form:**
```typescript
const validate = (): boolean => {
  const newErrors: { email?: string; password?: string } = {};

  if (!email.trim()) {
    newErrors.email = "Email is required";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    newErrors.email = "Please enter a valid email";
  }

  if (!password.trim()) {
    newErrors.password = "Password is required";
  } else if (password.length < 6) {
    newErrors.password = "Password must be at least 6 characters";
  }

  setErrors(newErrors);
  return Object.keys(newErrors).length === 0;
};
```

**Submit handler - menyimpan ke Zustand:**
```typescript
const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault();
  if (!validate()) return;

  signIn(email.trim());   // <-- Simpan email ke Zustand global store
  navigate("/");           // <-- Redirect ke halaman todo
};
```

**Fitur UI halaman Sign In:**
- Form email dan password dengan label
- Tombol show/hide password (ikon mata)
- Validasi real-time saat submit (email format, password min 6 karakter)
- Error messages berwarna merah di bawah field
- Tombol toggle dark/light mode di pojok kanan atas
- Responsive dan mendukung dark mode

---

#### 4. Routing dan Auth Guard (`src/main.tsx`)

Setup routing menggunakan React Router v7 dengan dua komponen guard:

```typescript
// ProtectedRoute - hanya bisa diakses jika sudah login
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const isLoggedIn = useAuthStore((state) => state.isLoggedIn);
  if (!isLoggedIn) {
    return <Navigate to="/signin" replace />;
  }
  return <>{children}</>;
}

// AuthRoute - hanya bisa diakses jika BELUM login
function AuthRoute({ children }: { children: React.ReactNode }) {
  const isLoggedIn = useAuthStore((state) => state.isLoggedIn);
  if (isLoggedIn) {
    return <Navigate to="/" replace />;
  }
  return <>{children}</>;
}
```

**Konfigurasi routes:**
```typescript
<BrowserRouter>
  <Routes>
    <Route path="/signin" element={<AuthRoute><SignIn /></AuthRoute>} />
    <Route path="/" element={<ProtectedRoute><App /></ProtectedRoute>} />
  </Routes>
</BrowserRouter>
```

**Alur navigasi:**
1. User membuka `/` --> cek `isLoggedIn` --> jika `false`, redirect ke `/signin`
2. User login di `/signin` --> email disimpan di Zustand --> redirect ke `/`
3. User membuka `/signin` saat sudah login --> redirect ke `/` (tidak bisa kembali ke sign in)
4. User klik Sign Out --> Zustand di-reset --> redirect ke `/signin`

---

#### 5. Update Header (`src/components/Header.tsx`)

Header sekarang menampilkan email user dari Zustand store dan tombol Sign Out:

```typescript
export default function Header() {
  const { darkMode, toggleDarkMode } = useTheme();
  const email = useAuthStore((state) => state.email);     // Ambil email dari Zustand
  const signOut = useAuthStore((state) => state.signOut);  // Ambil action signOut
  const navigate = useNavigate();

  const handleSignOut = () => {
    signOut();              // Reset store
    navigate("/signin");   // Redirect ke sign in
  };

  return (
    <div className="flex flex-col gap-3">
      {/* Baris 1: Judul TODO + theme toggle */}
      <div className="flex justify-between items-center">
        <h1>TODO</h1>
        <button onClick={toggleDarkMode}>...</button>
      </div>

      {/* Baris 2: Email user + tombol Sign Out */}
      <div className="flex justify-between items-center">
        <p>{email}</p>
        <button onClick={handleSignOut}>Sign Out</button>
      </div>
    </div>
  );
}
```

---

### Perbedaan Context vs Zustand di Proyek Ini

| Aspek               | ThemeContext                          | Zustand (useAuthStore)                         |
| -------------------- | ------------------------------------ | ---------------------------------------------- |
| Digunakan untuk      | Dark/light mode                      | Data autentikasi (email, login status)         |
| Memerlukan Provider  | Ya (`<ThemeProvider>`)               | Tidak                                          |
| Cara akses           | `useTheme()`                         | `useAuthStore((state) => state.email)`         |
| Alasan dipilih       | Sesuai feedback guru (Context)       | Sesuai tugas guru (Zustand untuk auth)         |

---

### Alur Aplikasi Lengkap

```
[User buka app]
    |
    v
[Cek isLoggedIn di Zustand]
    |
    +--> false --> [Halaman Sign In]
    |                   |
    |                   v
    |              [User isi email + password]
    |                   |
    |                   v
    |              [Validasi form]
    |                   |
    |                   +--> Gagal --> [Tampilkan error]
    |                   |
    |                   +--> Berhasil --> [signIn(email) ke Zustand]
    |                                        |
    |                                        v
    +--> true --> [Halaman Todo App]
                      |
                      v
                 [Header: email + Sign Out]
                 [Search Bar: cari todo]
                 [Todo Input: tambah todo baru]
                 [Todo List: CRUD operations]
                 [Todo Filters: All/Active/Completed]
                      |
                      v
                 [Klik Sign Out]
                      |
                      v
                 [signOut() di Zustand --> redirect /signin]
```
