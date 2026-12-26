
type NavbarProps = {
  activeSection: string;
  onNavigate: (section: string) => void;
};

function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: 'bi-grid-1x2-fill' },
    { id: 'scanner', label: 'URL Scanner', icon: 'bi-link-45deg' },
    { id: 'results', label: 'Scan Results', icon: 'bi-clock-history' },
  ];

  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-logo">
          <i className="bi bi-shield-lock-fill"></i>
        </div>
        <span>
          Link<span className="brand-highlight">Checker</span>
        </span>
      </div>

      <div className="sidebar-label">WORKSPACE</div>

      {menuItems.map((item) => (
        <button
          key={item.id}
          type="button"
          className={`sidebar-link ${activeSection === item.id ? 'active' : ''}`}
          onClick={() => onNavigate(item.id)}
        >
          <i className={`bi ${item.icon}`}></i>
          {item.label}
        </button>
      ))}
    </aside>
  );
}

export default Navbar;
