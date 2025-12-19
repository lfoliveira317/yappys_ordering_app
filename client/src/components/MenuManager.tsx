import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useMenu, MenuItem } from "@/contexts/MenuContext";
import { useState } from "react";
import { Trash2, Edit, Plus, Download } from "lucide-react";

export function MenuManager() {
  const { menuItems, updateMenuItem, addMenuItem, deleteMenuItem, saveMenu } = useMenu();
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  // Form state
  const [formData, setFormData] = useState<Partial<MenuItem>>({
    name: "",
    description: "",
    price: 0,
    isPopular: false,
  });

  const handleEdit = (item: MenuItem) => {
    setEditingItem(item);
    setFormData(item);
    setIsDialogOpen(true);
  };

  const handleAdd = () => {
    setEditingItem(null);
    setFormData({
      name: "",
      description: "",
      price: 0,
      isPopular: false,
    });
    setIsDialogOpen(true);
  };

  const handleSubmit = () => {
    if (!formData.name || !formData.description) return;

    if (editingItem) {
      updateMenuItem({ ...editingItem, ...formData } as MenuItem);
    } else {
      addMenuItem(formData as Omit<MenuItem, "id">);
    }
    setIsDialogOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center bg-yellow-300 p-4 border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
        <h2 className="text-xl font-black uppercase">Menu Manager</h2>
        <div className="flex gap-2">
          <Button 
            onClick={saveMenu}
            className="bg-black text-white hover:bg-gray-800 border-2 border-white font-bold rounded-none flex items-center gap-2"
          >
            <Download size={16} /> EXPORT JSON
          </Button>
          <Button 
            onClick={handleAdd}
            className="bg-blue-600 text-white hover:bg-blue-700 border-2 border-black font-bold rounded-none flex items-center gap-2"
          >
            <Plus size={16} /> ADD ITEM
          </Button>
        </div>
      </div>

      <div className="grid gap-4">
        {menuItems.map((item) => (
          <div key={item.id} className="bg-white border-2 border-black p-4 flex justify-between items-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-lg">{item.name}</h3>
                {item.isPopular && (
                  <span className="bg-yellow-400 text-xs font-bold px-1 border border-black">POPULAR</span>
                )}
              </div>
              <p className="text-sm text-gray-600 font-mono">${item.price.toFixed(2)}</p>
            </div>
            <div className="flex gap-2">
              <Button 
                size="icon"
                variant="outline"
                onClick={() => handleEdit(item)}
                className="border-2 border-black rounded-none hover:bg-gray-100"
              >
                <Edit size={16} />
              </Button>
              <Button 
                size="icon"
                variant="destructive"
                onClick={() => deleteMenuItem(item.id)}
                className="border-2 border-black rounded-none bg-red-500 hover:bg-red-600 text-white"
              >
                <Trash2 size={16} />
              </Button>
            </div>
          </div>
        ))}
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="border-4 border-black rounded-none shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
          <DialogHeader>
            <DialogTitle className="font-black uppercase text-xl">
              {editingItem ? "Edit Item" : "Add New Item"}
            </DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label className="font-bold">Item Name</Label>
              <Input 
                value={formData.name} 
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="border-2 border-black rounded-none font-mono"
                placeholder="e.g. Espresso"
              />
            </div>
            
            <div className="space-y-2">
              <Label className="font-bold">Description</Label>
              <Textarea 
                value={formData.description} 
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                className="border-2 border-black rounded-none font-mono"
                placeholder="Short and punchy description..."
              />
            </div>
            
            <div className="space-y-2">
              <Label className="font-bold">Price ($)</Label>
              <Input 
                type="number"
                value={formData.price} 
                onChange={(e) => setFormData({...formData, price: parseFloat(e.target.value)})}
                className="border-2 border-black rounded-none font-mono"
              />
            </div>
            
            <div className="flex items-center space-x-2 pt-2">
              <Checkbox 
                id="isPopular" 
                checked={formData.isPopular}
                onCheckedChange={(checked) => setFormData({...formData, isPopular: checked as boolean})}
                className="border-2 border-black rounded-none data-[state=checked]:bg-black data-[state=checked]:text-white"
              />
              <Label htmlFor="isPopular" className="font-bold cursor-pointer">Mark as Popular</Label>
            </div>
          </div>

          <div className="flex justify-end gap-2">
            <Button 
              variant="outline" 
              onClick={() => setIsDialogOpen(false)}
              className="border-2 border-black rounded-none font-bold"
            >
              CANCEL
            </Button>
            <Button 
              onClick={handleSubmit}
              className="bg-green-500 hover:bg-green-600 text-black border-2 border-black rounded-none font-bold shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none"
            >
              SAVE ITEM
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
