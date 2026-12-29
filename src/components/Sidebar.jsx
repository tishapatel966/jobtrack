
import {
  LayoutDashboard,
  Briefcase,
  PlusCircle,
  CalendarDays,
} from "lucide-react";

function Sidebar({ activePage, setActivePage }) {

  const menuItems = [
    {
      name: "Dashboard",
      mobileLabel: "Dashboard",
      icon: LayoutDashboard,
    },
    {
      name: "Applications",
      mobileLabel: "Applications",
      icon: Briefcase,
    },
    {
      name: "Add Application",
      mobileLabel: "Add",
      icon: PlusCircle,
    },
    {
      name: "Interviews",
      mobileLabel: "Interviews",
      icon: CalendarDays,
    },
  ];

  return (
    <aside className="sidebar">

      <div className="logo">
        <Briefcase size={25} />
        <h2>JobTrack</h2>
      </div>

      <p className="menu-heading">WORKSPACE</p>

      <nav
        className="sidebar-menu"
        aria-label="Main navigation"
      >

        {menuItems.map((item) => {

          const Icon = item.icon;

          return (
            <button
              key={item.name}
              className={
                activePage === item.name
                  ? "menu-item active"
                  : "menu-item"
              }
              aria-label={item.name}
              aria-current={
                activePage === item.name
                  ? "page"
                  : undefined
              }
              onClick={() =>
                setActivePage(item.name)
              }
            >

              <Icon size={20} />

              <span className="desktop-label">
                {item.name}
              </span>

              <span className="mobile-label">
                {item.mobileLabel}
              </span>

            </button>
          );
        })}

      </nav>

      <div className="sidebar-footer">
        JobTrack v1.0
      </div>

    </aside>
  );
}

export default Sidebar;
