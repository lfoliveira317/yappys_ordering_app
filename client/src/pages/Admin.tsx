import { Button } from "@/components/ui/button";
import { useOrders } from "@/contexts/OrderContext";
import { toast } from "sonner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MenuManager } from "@/components/MenuManager";

export default function Admin() {
  const { orders, completeOrder, pendingCount } = useOrders();

  const handleComplete = (orderId: string) => {
    completeOrder(orderId);
    toast.success(`Order #${orderId} completed!`, {
      className: "border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] rounded-none font-bold bg-green-400 text-black",
    });
  };

  const formatTime = (timestamp: number) => {
    return new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="min-h-screen bg-gray-100 pb-20 font-mono">
      <header className="bg-black text-white p-4 border-b-4 border-yellow-400 sticky top-0 z-10">
        <div className="flex justify-between items-center container mx-auto">
          <h1 className="text-xl font-bold uppercase tracking-wider">Barista Dashboard</h1>
          <div className="bg-yellow-400 text-black px-2 py-1 font-bold text-xs border border-white">
            {pendingCount} PENDING
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 pt-6 max-w-md">
        <Tabs defaultValue="orders" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-6 bg-transparent p-0 gap-2">
            <TabsTrigger 
              value="orders" 
              className="border-2 border-black rounded-none data-[state=active]:bg-black data-[state=active]:text-white font-bold uppercase shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] data-[state=active]:shadow-none data-[state=active]:translate-x-[2px] data-[state=active]:translate-y-[2px] transition-all"
            >
              Orders
            </TabsTrigger>
            <TabsTrigger 
              value="menu" 
              className="border-2 border-black rounded-none data-[state=active]:bg-black data-[state=active]:text-white font-bold uppercase shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] data-[state=active]:shadow-none data-[state=active]:translate-x-[2px] data-[state=active]:translate-y-[2px] transition-all"
            >
              Menu
            </TabsTrigger>
          </TabsList>

          <TabsContent value="orders">
        {orders.length === 0 ? (
          <div className="text-center py-20 opacity-50">
            <p className="text-2xl font-bold mb-2">NO ORDERS</p>
            <p>Time to clean the machine?</p>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div key={order.id} className="bg-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex flex-col gap-3">
                <div className="flex justify-between items-start border-b-2 border-dashed border-gray-300 pb-2">
                  <span className="font-bold text-lg">#{order.id}</span>
                  <span className="text-xs bg-gray-200 px-2 py-1">{formatTime(order.timestamp)}</span>
                </div>
                
                <div className="text-xl font-bold leading-tight">
                  {order.item}
                </div>
                {order.modifiers && order.modifiers.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-1">
                    {order.modifiers.map((mod, idx) => (
                      <span key={idx} className="bg-yellow-300 text-black text-xs font-bold px-2 py-1 border border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                        + {mod.toUpperCase()}
                      </span>
                    ))}
                  </div>
                )}
                
                <Button 
                  onClick={() => handleComplete(order.id)}
                  className="w-full mt-2 bg-green-500 hover:bg-green-600 text-black font-bold border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none rounded-none h-12 text-lg"
                >
                  COMPLETE
                </Button>
              </div>
            ))}
          </div>
        )}
          </TabsContent>

          <TabsContent value="menu">
            <MenuManager />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
