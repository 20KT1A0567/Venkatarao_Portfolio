import { useState, useEffect } from 'react';
import { Mail, Briefcase, LogOut, Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const Admin = () => {
  const [messages, setMessages] = useState([]);
  const [activeTab, setActiveTab] = useState('messages');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchMessages = async () => {
      const token = localStorage.getItem('adminToken');
      if (!token) {
        navigate('/login');
        return;
      }
      
      try {
        const res = await fetch('http://localhost:5000/api/contacts', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        
        if (res.status === 401 || res.status === 403) {
          localStorage.removeItem('adminToken');
          navigate('/login');
          return;
        }
        
        const data = await res.json();
        setMessages(data);
      } catch (err) {
        console.error("Failed to fetch messages");
      }
    };
    
    fetchMessages();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col md:flex-row">
      
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-white/5 border-r border-white/10 p-6 flex flex-col gap-6">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-white tracking-wider">Admin Panel</h2>
          <p className="text-sm text-primary">Anusha Bazaar Architecture</p>
        </div>
        
        <nav className="flex flex-col gap-2 flex-grow">
          <button 
            onClick={() => setActiveTab('messages')}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'messages' ? 'bg-primary/20 text-primary border border-primary/30' : 'hover:bg-white/5 text-foreground/80'}`}
          >
            <Mail size={18} /> Messages
          </button>
          <button 
            onClick={() => setActiveTab('projects')}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'projects' ? 'bg-primary/20 text-primary border border-primary/30' : 'hover:bg-white/5 text-foreground/80'}`}
          >
            <Briefcase size={18} /> Projects CMS
          </button>
        </nav>

        <button 
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-3 rounded-lg text-red-400 hover:bg-red-500/10 transition-colors mt-auto"
        >
          <LogOut size={18} /> Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        
        {activeTab === 'messages' && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h1 className="text-3xl font-bold text-white mb-8">Contact Messages</h1>
            
            <div className="bg-white/5 border border-white/10 rounded-xl overflow-hidden backdrop-blur-sm">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-white/5 border-b border-white/10">
                    <th className="p-4 font-semibold text-foreground/90">Name</th>
                    <th className="p-4 font-semibold text-foreground/90">Email</th>
                    <th className="p-4 font-semibold text-foreground/90">Message</th>
                    <th className="p-4 font-semibold text-foreground/90">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {messages.length === 0 ? (
                    <tr>
                      <td colSpan="4" className="p-8 text-center text-muted-foreground">
                        No messages found.
                      </td>
                    </tr>
                  ) : (
                    messages.map((msg, idx) => (
                      <tr key={idx} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                        <td className="p-4 font-medium text-white">{msg.name}</td>
                        <td className="p-4 text-primary">{msg.email}</td>
                        <td className="p-4 text-foreground/80 max-w-md truncate">{msg.message}</td>
                        <td className="p-4 text-muted-foreground text-sm">
                          {msg.createdAt ? new Date(msg.createdAt).toLocaleDateString() : 'N/A'}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'projects' && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-2xl">
            <h1 className="text-3xl font-bold text-white mb-8">Projects CMS</h1>
            
            <div className="bg-white/5 border border-white/10 p-6 rounded-xl backdrop-blur-sm">
              <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <Plus size={20} className="text-primary"/> Add New Project
              </h3>
              
              <form className="flex flex-col gap-5">
                <div>
                  <label className="block text-sm font-medium text-foreground/80 mb-1">Project Title</label>
                  <input type="text" className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-primary transition-colors" placeholder="e.g. E-Commerce Platform" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground/80 mb-1">Description</label>
                  <textarea rows="4" className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-primary transition-colors" placeholder="Project details..."></textarea>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground/80 mb-1">Tech Stack (comma separated)</label>
                  <input type="text" className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-primary transition-colors" placeholder="React, Node.js, MongoDB" />
                </div>
                
                <button type="button" className="mt-4 bg-primary text-primary-foreground font-semibold py-2.5 rounded-lg hover:opacity-90 transition-opacity">
                  Save Project to Database
                </button>
              </form>
            </div>
          </div>
        )}
        
      </main>
    </div>
  );
};
