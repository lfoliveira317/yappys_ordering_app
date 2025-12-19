import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { toast } from "sonner";

export interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  isPopular: boolean;
}

interface MenuContextType {
  menuItems: MenuItem[];
  updateMenuItem: (updatedItem: MenuItem) => void;
  addMenuItem: (newItem: Omit<MenuItem, "id">) => void;
  deleteMenuItem: (id: number) => void;
  saveMenu: () => void;
  isLoading: boolean;
}

const MenuContext = createContext<MenuContextType | undefined>(undefined);

export function MenuProvider({ children }: { children: ReactNode }) {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load menu from localStorage or fetch from JSON
  useEffect(() => {
    const loadMenu = async () => {
      try {
        // First check localStorage for user edits
        const savedMenu = localStorage.getItem("yappys_menu");
        if (savedMenu) {
          setMenuItems(JSON.parse(savedMenu));
          setIsLoading(false);
          return;
        }

        // Fallback to default JSON file
        const response = await fetch("/menu.json");
        if (!response.ok) throw new Error("Failed to load menu");
        const data = await response.json();
        setMenuItems(data);
      } catch (error) {
        console.error("Error loading menu:", error);
        toast.error("Failed to load menu data");
      } finally {
        setIsLoading(false);
      }
    };

    loadMenu();
  }, []);

  // Save to localStorage whenever menu changes
  useEffect(() => {
    if (menuItems.length > 0) {
      localStorage.setItem("yappys_menu", JSON.stringify(menuItems));
    }
  }, [menuItems]);

  const updateMenuItem = (updatedItem: MenuItem) => {
    setMenuItems(prev => prev.map(item => item.id === updatedItem.id ? updatedItem : item));
    toast.success("Menu item updated!");
  };

  const addMenuItem = (newItem: Omit<MenuItem, "id">) => {
    const id = Math.max(0, ...menuItems.map(i => i.id)) + 1;
    setMenuItems(prev => [...prev, { ...newItem, id }]);
    toast.success("New item added!");
  };

  const deleteMenuItem = (id: number) => {
    setMenuItems(prev => prev.filter(item => item.id !== id));
    toast.success("Item removed from menu");
  };

  const saveMenu = () => {
    // Create a blob and trigger download
    const dataStr = JSON.stringify(menuItems, null, 2);
    const blob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "menu.json";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success("Menu downloaded! Replace the file in public/menu.json to make permanent.");
  };

  return (
    <MenuContext.Provider value={{ menuItems, updateMenuItem, addMenuItem, deleteMenuItem, saveMenu, isLoading }}>
      {children}
    </MenuContext.Provider>
  );
}

export function useMenu() {
  const context = useContext(MenuContext);
  if (context === undefined) {
    throw new Error("useMenu must be used within a MenuProvider");
  }
  return context;
}
