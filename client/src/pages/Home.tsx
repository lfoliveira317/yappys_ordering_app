import { MenuCard } from "@/components/MenuCard";
import { CustomizeDialog } from "@/components/CustomizeDialog";
import { useState } from "react";
import { useOrders } from "@/contexts/OrderContext";
import { toast } from "sonner";

// Mock Data for MVP
const MENU_ITEMS = [
  {
    id: 1,
    name: "The Yappy Brew",
    description: "Our signature house blend. Strong, nutty, and wakes you up faster than a bark.",
    price: 4,
    isPopular: true
  },
  {
    id: 2,
    name: "Zoomie Latte",
    description: "Espresso with steamed oat milk. Guaranteed to give you the zoomies.",
    price: 6,
    isPopular: false
  },
  {
    id: 3,
    name: "Puppaccino (Human)",
    description: "Vanilla bean frappe with whipped cream. Sweet, cold, and delicious.",
    price: 7,
    isPopular: true
  },
  {
    id: 4,
    name: "Bark Roast (Dark)",
    description: "Single-origin dark roast. Smoky, bold, and serious.",
    price: 5,
    isPopular: false
  }
];

export default function Home() {
  const [selectedItem, setSelectedItem] = useState<typeof MENU_ITEMS[0] | null>(null);
  const { addOrder } = useOrders();

  const handleOrderClick = (item: typeof MENU_ITEMS[0]) => {
    setSelectedItem(item);
  };

  const handleConfirmOrder = (modifiers: string[], finalPrice: number) => {
    if (!selectedItem) return;

    addOrder(selectedItem.name, finalPrice, modifiers);
    
    toast.success(`Ordered 1x ${selectedItem.name}!`, {
      className: "border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] rounded-none font-bold bg-yellow-400 text-black",
      duration: 3000,
    });
    
    setSelectedItem(null);
  };

  return (
    <div className="min-h-screen bg-white pb-20">
      {/* Hero Section */}
      <header className="relative border-b-4 border-black mb-8">
        <div className="h-48 w-full overflow-hidden bg-yellow-300 relative">
           <img 
            src="/images/hero-banner.png" 
            alt="Wake Up & Yap" 
            className="w-full h-full object-cover opacity-90"
          />
          <div className="absolute inset-0 bg-black/10" />
        </div>
        
        <div className="absolute -bottom-12 left-1/2 -translate-x-1/2">
          <div className="w-24 h-24 bg-white border-4 border-black rounded-full overflow-hidden shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <img src="/images/yappys-logo.png" alt="Yappy's Logo" className="w-full h-full object-cover" />
          </div>
        </div>
      </header>

      <main className="container max-w-md mx-auto px-4 pt-16">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-black uppercase tracking-tighter mb-2">Yappy's Coffee</h1>
          <p className="font-mono text-sm bg-black text-white inline-block px-2 py-1 rotate-1">
            OPEN FOR BUSINESS • POPUP #01
          </p>
        </div>

        <div className="space-y-8">
          {MENU_ITEMS.map((item) => (
            <MenuCard
              key={item.id}
              name={item.name}
              description={item.description}
              price={item.price}
              isPopular={item.isPopular}
              onOrder={() => handleOrderClick(item)}
            />
          ))}

        {selectedItem && (
          <CustomizeDialog
            isOpen={!!selectedItem}
            onClose={() => setSelectedItem(null)}
            onConfirm={handleConfirmOrder}
            itemName={selectedItem.name}
            basePrice={selectedItem.price}
          />
        )}
        </div>
      </main>
      
      <footer className="mt-16 py-8 border-t-4 border-black text-center font-mono text-xs">
        <p>BUILT FOR SPEED. NO REFUNDS.</p>
        <p className="mt-2">© 2025 YAPPY'S</p>
      </footer>
    </div>
  );
}
