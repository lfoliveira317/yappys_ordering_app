# Firebase Integration Guide for Yappy's

To make this app work across different devices (e.g., customers on their phones, you on an iPad), you need a real backend. We'll use **Firebase Realtime Database** (it's free and fast).

## Step 1: Create a Firebase Project
1. Go to [console.firebase.google.com](https://console.firebase.google.com/)
2. Click **"Add project"** and name it `yappys-coffee`.
3. Disable Google Analytics (keep it simple).
4. Click **"Create project"**.

## Step 2: Create the Database
1. In the sidebar, click **Build** -> **Realtime Database**.
2. Click **"Create Database"**.
3. Choose a location (e.g., United States).
4. **IMPORTANT:** Start in **Test Mode** (allows read/write for 30 days).
   * *Note: For a popup, this is fine. For long-term, you'd want to add simple rules.*

## Step 3: Get Your Config
1. Click the **Project Overview** (gear icon) -> **Project settings**.
2. Scroll down to "Your apps" and click the **</> (Web)** icon.
3. Register the app (name it "Yappys Web").
4. Copy the `firebaseConfig` object (the part with `apiKey`, `authDomain`, etc.).

## Step 4: Update the Code

### 1. Install Firebase
Run this in your project folder:
```bash
npm install firebase
```

### 2. Create `client/src/lib/firebase.ts`
Create this file and paste your config:

```typescript
import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  databaseURL: "https://YOUR_PROJECT_ID-default-rtdb.firebaseio.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
```

### 3. Update `client/src/contexts/OrderContext.tsx`
Replace the entire file with this code to switch from LocalStorage to Firebase:

```typescript
import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { nanoid } from "nanoid";
import { db } from "@/lib/firebase";
import { ref, onValue, push, remove, set } from "firebase/database";

export interface Order {
  id: string;
  item: string;
  modifiers?: string[];
  price: number;
  timestamp: number;
  status: "pending" | "completed";
}

interface OrderContextType {
  orders: Order[];
  addOrder: (item: string, price: number) => void;
  completeOrder: (id: string) => void;
  pendingCount: number;
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export function OrderProvider({ children }: { children: ReactNode }) {
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    const ordersRef = ref(db, 'orders');
    
    // Real-time listener
    const unsubscribe = onValue(ordersRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        // Convert object to array
        const orderList = Object.entries(data).map(([key, value]: [string, any]) => ({
          id: key,
          ...value
        }));
        // Sort by newest first
        setOrders(orderList.sort((a, b) => b.timestamp - a.timestamp));
      } else {
        setOrders([]);
      }
    });

    return () => unsubscribe();
  }, []);

  const addOrder = (item: string, price: number, modifiers: string[] = []) => {
    const ordersRef = ref(db, 'orders');
    const newOrderRef = push(ordersRef);
    set(newOrderRef, {
      item,
      modifiers,
      price,
      timestamp: Date.now(),
      status: "pending"
    });
  };

  const completeOrder = (id: string) => {
    const orderRef = ref(db, `orders/${id}`);
    remove(orderRef);
  };

  const pendingCount = orders.length;

  return (
    <OrderContext.Provider value={{ orders, addOrder, completeOrder, pendingCount }}>
      {children}
    </OrderContext.Provider>
  );
}

export function useOrders() {
  const context = useContext(OrderContext);
  if (context === undefined) {
    throw new Error("useOrders must be used within an OrderProvider");
  }
  return context;
}
```

## Step 5: Deploy
You can deploy this for free on **Vercel** or **Netlify**.
1. Push your code to GitHub.
2. Connect your repo to Vercel/Netlify.
3. It will auto-detect the settings. Just click "Deploy".
