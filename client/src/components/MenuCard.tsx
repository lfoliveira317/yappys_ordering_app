import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface MenuCardProps {
  name: string;
  description: string;
  price: number;
  image?: string;
  onOrder: () => void;
  isPopular?: boolean;
}

export function MenuCard({ name, description, price, image, onOrder, isPopular }: MenuCardProps) {
  return (
    <div className="relative group">
      {/* Hard shadow element */}
      <div className="absolute inset-0 bg-black translate-x-2 translate-y-2 border-2 border-black" />
      
      {/* Main card content */}
      <div className="relative bg-white border-2 border-black p-4 flex flex-col h-full transition-transform active:translate-x-1 active:translate-y-1">
        {isPopular && (
          <div className="absolute -top-3 -right-3 bg-yellow-400 text-black font-bold px-3 py-1 border-2 border-black rotate-3 z-10 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
            POPULAR
          </div>
        )}
        
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold uppercase tracking-tight">{name}</h3>
          <span className="font-bold text-lg">${price}</span>
        </div>
        
        <p className="text-sm text-gray-600 mb-4 flex-grow font-mono leading-tight">
          {description}
        </p>
        
        <Button 
          onClick={onOrder}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all rounded-none"
        >
          ORDER NOW
        </Button>
      </div>
    </div>
  );
}
