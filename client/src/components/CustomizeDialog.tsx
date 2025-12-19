import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { useState } from "react";

interface CustomizeDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (modifiers: string[], finalPrice: number) => void;
  itemName: string;
  basePrice: number;
}

const MODIFIERS = [
  { id: "oat", label: "Oat Milk", price: 1 },
  { id: "almond", label: "Almond Milk", price: 1 },
  { id: "shot", label: "Extra Shot", price: 1.5 },
  { id: "vanilla", label: "Vanilla Syrup", price: 0.5 },
  { id: "caramel", label: "Caramel Syrup", price: 0.5 },
  { id: "ice", label: "Extra Ice", price: 0 },
];

export function CustomizeDialog({ isOpen, onClose, onConfirm, itemName, basePrice }: CustomizeDialogProps) {
  const [selectedModifiers, setSelectedModifiers] = useState<string[]>([]);

  const toggleModifier = (id: string) => {
    setSelectedModifiers(prev => 
      prev.includes(id) ? prev.filter(m => m !== id) : [...prev, id]
    );
  };

  const calculateTotal = () => {
    const modifiersCost = selectedModifiers.reduce((total, modId) => {
      const mod = MODIFIERS.find(m => m.id === modId);
      return total + (mod ? mod.price : 0);
    }, 0);
    return basePrice + modifiersCost;
  };

  const handleConfirm = () => {
    const modifierLabels = selectedModifiers.map(id => {
      const mod = MODIFIERS.find(m => m.id === id);
      return mod ? mod.label : id;
    });
    onConfirm(modifierLabels, calculateTotal());
    setSelectedModifiers([]);
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-md border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-0 gap-0 bg-white">
        <DialogHeader className="p-6 border-b-4 border-black bg-yellow-300">
          <DialogTitle className="text-2xl font-black uppercase tracking-tighter">
            Customize It
          </DialogTitle>
          <DialogDescription className="text-black font-bold font-mono">
            {itemName} • ${basePrice.toFixed(2)}
          </DialogDescription>
        </DialogHeader>
        
        <div className="p-6 space-y-4">
          <div className="grid grid-cols-1 gap-3">
            {MODIFIERS.map((mod) => (
              <div key={mod.id} className="flex items-center space-x-3 border-2 border-black p-3 hover:bg-gray-50 transition-colors">
                <Checkbox 
                  id={mod.id} 
                  checked={selectedModifiers.includes(mod.id)}
                  onCheckedChange={() => toggleModifier(mod.id)}
                  className="w-6 h-6 border-2 border-black rounded-none data-[state=checked]:bg-black data-[state=checked]:text-white"
                />
                <Label htmlFor={mod.id} className="flex-grow font-bold cursor-pointer flex justify-between items-center">
                  <span>{mod.label}</span>
                  <span className="font-mono text-sm bg-black text-white px-1">
                    {mod.price > 0 ? `+$${mod.price.toFixed(2)}` : "FREE"}
                  </span>
                </Label>
              </div>
            ))}
          </div>
        </div>

        <DialogFooter className="p-6 border-t-4 border-black bg-gray-50">
          <div className="flex w-full gap-4">
            <Button 
              variant="outline" 
              onClick={onClose}
              className="flex-1 border-2 border-black font-bold rounded-none hover:bg-gray-200"
            >
              CANCEL
            </Button>
            <Button 
              onClick={handleConfirm}
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all rounded-none"
            >
              ADD • ${calculateTotal().toFixed(2)}
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
