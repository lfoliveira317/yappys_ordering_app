import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { nanoid } from "nanoid";

// Define the Order type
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
  addOrder: (item: string, price: number, modifiers?: string[]) => void;
  completeOrder: (id: string) => void;
  pendingCount: number;
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export function OrderProvider({ children }: { children: ReactNode }) {
  const [orders, setOrders] = useState<Order[]>([]);

  // Load orders from localStorage on mount
  useEffect(() => {
    const savedOrders = localStorage.getItem("yappys_orders");
    if (savedOrders) {
      setOrders(JSON.parse(savedOrders));
    }

    // Listen for storage events to sync across tabs (simulating real-time)
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === "yappys_orders" && e.newValue) {
        setOrders(JSON.parse(e.newValue));
      }
    };

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  // Save orders to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("yappys_orders", JSON.stringify(orders));
    // Manually dispatch event for same-tab updates if needed, 
    // though React state handles that. This is mostly for cross-tab.
  }, [orders]);

  const addOrder = (item: string, price: number, modifiers: string[] = []) => {
    const newOrder: Order = {
      id: nanoid(4).toUpperCase(), // Short ID like a ticket
      item,
      modifiers,
      price,
      timestamp: Date.now(),
      status: "pending",
    };
    
    // Add to beginning of list
    setOrders((prev) => [newOrder, ...prev]);
  };

  const completeOrder = (id: string) => {
    setOrders((prev) => prev.filter((o) => o.id !== id));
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
