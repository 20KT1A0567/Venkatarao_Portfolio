import { useState } from "react";
import { motion } from "framer-motion";
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { Code2, Check, Copy, Maximize2, X, Minus } from "lucide-react";
import { TextReveal } from "./TextReveal";

export const CodeShowcaseSection = () => {
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState("java");

  const codeSnippets = {
    java: {
      filename: "OrderController.java",
      language: "java",
      code: `// Spring Boot Transactional E-Commerce Checkout
@RestController
@RequestMapping("/api/v1/orders")
public class OrderController {
    
    @Autowired
    private OrderService orderService;
    
    @PostMapping("/checkout")
    @Transactional
    public ResponseEntity<OrderResponse> processCheckout(@Valid @RequestBody OrderRequest request) {
        // 1. Verify Inventory Availability
        inventoryService.checkAvailability(request.getItems());
        
        // 2. Process Payment via Razorpay Webhooks
        PaymentResult payment = razorpayService.capturePayment(request.getPaymentDetails());
        
        if (payment.isSuccessful()) {
            // 3. Create Order & Deduct Inventory atomically
            Order order = orderService.createOrder(request);
            return ResponseEntity.ok(new OrderResponse(order, "Order placed successfully"));
        }
        
        throw new PaymentFailedException("Checkout failed: Insufficient funds or network error");
    }
}`
    },
    react: {
      filename: "useCart.js",
      language: "javascript",
      code: `// React Custom Hook for Global Cart State using Zustand
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useCart = create(
  persist(
    (set, get) => ({
      items: [],
      total: 0,
      
      addItem: (product) => set((state) => {
        const existingItem = state.items.find(item => item.id === product.id);
        if (existingItem) {
          return {
            items: state.items.map(item => 
              item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
            ),
            total: state.total + product.price
          };
        }
        return { 
          items: [...state.items, { ...product, quantity: 1 }],
          total: state.total + product.price
        };
      }),
      
      clearCart: () => set({ items: [], total: 0 })
    }),
    { name: 'cart-storage' }
  )
);`
    }
  };

  const currentSnippet = codeSnippets[activeTab];

  const handleCopy = () => {
    navigator.clipboard.writeText(currentSnippet.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="code" className="py-24 relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] -z-10" />
      
      <div className="container-custom relative z-10">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="w-2 h-2 rounded-full bg-blue-500" />
            <span className="text-sm font-bold text-blue-400 tracking-widest uppercase">Code Quality</span>
          </div>
          
          <TextReveal 
            text="Clean & Scalable Code" 
            className="text-4xl md:text-5xl font-bold font-heading mb-6 justify-center text-white"
          />
          <p className="text-white/60 max-w-2xl mx-auto text-lg flex items-center justify-center gap-2">
            <Code2 size={20} /> I don't just write code that works, I write code that scales.
          </p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto rounded-xl overflow-hidden border border-white/10 shadow-[0_0_30px_rgba(59,130,246,0.15)] bg-[#1e1e1e]"
        >
          {/* VS Code Header */}
          <div className="h-12 bg-[#252526] border-b border-[#333333] flex items-center px-4 justify-between select-none">
            <div className="flex gap-2 w-20">
              <div className="w-3.5 h-3.5 rounded-full bg-[#FF5F56] border border-[#E0443E]" />
              <div className="w-3.5 h-3.5 rounded-full bg-[#FFBD2E] border border-[#DEA123]" />
              <div className="w-3.5 h-3.5 rounded-full bg-[#27C93F] border border-[#1AAB29]" />
            </div>
            
            {/* Tabs */}
            <div className="flex-1 flex justify-center -mb-[1px]">
              <button 
                onClick={() => setActiveTab("java")}
                className={`px-4 py-2 text-sm font-mono border-t-2 flex items-center gap-2 ${activeTab === 'java' ? 'bg-[#1e1e1e] border-blue-500 text-white' : 'bg-transparent border-transparent text-white/50 hover:bg-[#2a2a2a]'}`}
              >
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" alt="Java" className="w-4 h-4" />
                OrderController.java
              </button>
              <button 
                onClick={() => setActiveTab("react")}
                className={`px-4 py-2 text-sm font-mono border-t-2 flex items-center gap-2 ${activeTab === 'react' ? 'bg-[#1e1e1e] border-cyan-500 text-white' : 'bg-transparent border-transparent text-white/50 hover:bg-[#2a2a2a]'}`}
              >
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" alt="React" className="w-4 h-4" />
                useCart.js
              </button>
            </div>
            
            <div className="w-20 flex justify-end">
              <button onClick={handleCopy} className="text-white/50 hover:text-white transition-colors p-2 rounded-md hover:bg-white/5">
                {copied ? <Check size={16} className="text-green-500" /> : <Copy size={16} />}
              </button>
            </div>
          </div>

          {/* VS Code Body */}
          <div className="text-sm md:text-[15px] leading-relaxed">
            <SyntaxHighlighter 
              language={currentSnippet.language} 
              style={vscDarkPlus}
              customStyle={{
                margin: 0,
                padding: '1.5rem',
                backgroundColor: '#1e1e1e',
              }}
              showLineNumbers={true}
              wrapLines={true}
            >
              {currentSnippet.code}
            </SyntaxHighlighter>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
