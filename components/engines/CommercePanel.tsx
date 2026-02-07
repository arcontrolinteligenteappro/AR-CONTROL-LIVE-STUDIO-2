
import React from 'react';
import { MOCK_PRODUCTS } from '../../constants';

interface CommercePanelProps {
  activeSKU: string | null;
}

export const CommercePanel: React.FC<CommercePanelProps> = ({ activeSKU }) => {
  const activeProduct = MOCK_PRODUCTS.find(p => p.sku === activeSKU);

  return (
    <div className="bg-zinc-900 border border-white/5 rounded-lg p-3 flex flex-col gap-2">
       <h3 className="text-xs font-bold text-zinc-400 uppercase">Live Commerce // AI Sales</h3>
       {activeProduct ? (
         <div className="bg-blue-600/10 border border-blue-500 p-2 rounded flex gap-3 animate-in slide-in-from-right-2 duration-300">
            <img src={activeProduct.image} className="w-12 h-12 rounded object-cover" />
            <div className="flex-grow">
               <div className="text-[10px] font-bold text-blue-400 uppercase tracking-tighter">On-Air Special Offer</div>
               <div className="text-xs font-bold truncate">{activeProduct.name}</div>
               <div className="flex justify-between items-center">
                  <span className="text-sm font-roboto-mono font-bold">${activeProduct.price}</span>
                  <span className="text-[10px] bg-blue-500 px-1 rounded font-bold">STOCK: {activeProduct.stock}</span>
               </div>
            </div>
         </div>
       ) : (
         <div className="h-20 bg-zinc-950/50 rounded border border-dashed border-zinc-700 flex items-center justify-center text-zinc-600 text-[10px] font-bold">
            NO PRODUCT SELECTED
         </div>
       )}
       <div className="grid grid-cols-1 gap-1">
          {MOCK_PRODUCTS.map(p => (
            <button 
              key={p.sku} 
              className={`text-[10px] text-left px-2 py-1 rounded transition-colors ${p.sku === activeSKU ? 'bg-blue-600' : 'bg-zinc-800 hover:bg-zinc-700 text-zinc-400'}`}
            >
               {p.sku} - {p.name}
            </button>
          ))}
       </div>
    </div>
  );
};
