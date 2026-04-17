import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  X, 
  Menu, 
  UserPlus, 
  LayoutGrid, 
  TrendingUp, 
  Sparkles, 
  Trophy,
  ChevronRight
} from 'lucide-react';

const Sidebar = ({ isOpen, onClose, isStatic = false }) => {
  const [expandedYear, setExpandedYear] = useState(null);

  const categories = [
    { name: 'Electronics', icon: LayoutGrid },
    { name: 'Fashion', icon: LayoutGrid },
    { name: 'Home', icon: LayoutGrid },
    { name: 'Gaming', icon: LayoutGrid },
  ];

  const years = [2024, 2023, 2022];

  const menuItems = [
    { 
      label: 'Sign Up / Login', 
      icon: UserPlus, 
      to: '/login',
      highlight: true 
    },
    { 
      label: 'Categories', 
      icon: LayoutGrid,
      subItems: categories.map(c => ({ label: c.name, to: `/category/${c.name}` }))
    },
    { 
      label: 'Trending Products', 
      icon: TrendingUp, 
      to: '/#trending' 
    },
    { 
      label: 'New Arrivals', 
      icon: Sparkles, 
      to: '/#new' 
    },
    { 
      label: 'Best Sellers', 
      icon: Trophy,
      subItems: years.map(year => ({ 
        label: `${year} Best Sellers`, 
        to: `/best-sellers/${year}` 
      }))
    },
  ];

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed top-0 left-0 h-full w-80 bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        ${isStatic ? 'lg:translate-x-0 lg:static lg:shadow-none lg:w-full lg:bg-transparent lg:h-auto z-0' : ''}
      `}>
        <div className="h-full flex flex-col lg:block">
          {/* Mobile Header */}
          <div className="flex items-center justify-between p-4 border-b lg:hidden">
            <span className="text-xl font-bold gradient-text">Menu</span>
            <button 
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X size={24} />
            </button>
          </div>

          {/* Menu Items */}
          <nav className="flex-1 overflow-y-auto p-4 space-y-2">
            {menuItems.map((item, index) => (
              <div key={index} className="space-y-1">
                {item.subItems ? (
                  <div className="space-y-1">
                    <button
                      onClick={() => setExpandedYear(expandedYear === index ? null : index)}
                      className={`
                        w-full flex items-center justify-between p-3 rounded-xl transition-all
                        ${item.highlight 
                          ? 'bg-primary-50 text-primary-700 hover:bg-primary-100' 
                          : 'hover:bg-gray-100 text-gray-700'
                        }
                      `}
                    >
                      <div className="flex items-center gap-3">
                        <item.icon size={20} />
                        <span className="font-medium">{item.label}</span>
                      </div>
                      <ChevronRight 
                        size={16} 
                        className={`transform transition-transform ${expandedYear === index ? 'rotate-90' : ''}`}
                      />
                    </button>
                    
                    {expandedYear === index && (
                      <div className="ml-4 space-y-1 animate-fade-in">
                        {item.subItems.map((sub, subIndex) => (
                          <Link
                            key={subIndex}
                            to={sub.to}
                            onClick={onClose}
                            className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-100 text-gray-600 transition-colors text-sm"
                          >
                            <ChevronRight size={14} />
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    to={item.to}
                    onClick={onClose}
                    className={`
                      flex items-center gap-3 p-3 rounded-xl transition-all
                      ${item.highlight 
                        ? 'bg-primary-50 text-primary-700 hover:bg-primary-100 font-semibold' 
                        : 'hover:bg-gray-100 text-gray-700'
                      }
                    `}
                  >
                    <item.icon size={20} />
                    <span className="font-medium">{item.label}</span>
                  </Link>
                )}
              </div>
            ))}
          </nav>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;