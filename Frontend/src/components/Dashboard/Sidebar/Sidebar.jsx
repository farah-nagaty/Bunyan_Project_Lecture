import { NavLink } from "react-router-dom";
import Styles from "./Sidebar.module.css"

function Sidebar({ UserDraft, ProjectDraft, DeveloperDraft }) {
    const links = [
        {
            icon: "fa-chart-simple",
            tittle: "Status",
            path: "/"
        },
        {
            icon: " fa-people-roof",
            tittle: "Users Mangement",
            path: "/users"
        },
        {
            icon: " fa-cubes-stacked",
            tittle: "Projects Mangement",
            path: "/projects"
        },

        {
            icon: "fa-laptop-code",
            tittle: "Developers Mangement",
            path: "/developers"
        },
        {
            icon: "fa-globe",
            tittle: "Website CMS",
            path: "/website"
        },
        {
            icon: "fa-message",
            tittle: "Live Chat ",
            path: "/live-chat"
        },
    ];
    return (
        <aside className={`min-vh-100 py-4 text-white ${Styles.sidestyle}`}>
            <div className="px-3 mb-2 fs-4 fw-semibold">Dashboard</div>
            <nav>
                {links.map((item, idx) => (
                    <NavLink
                        to={item.path}
                        className={`${Styles.navIcon} align-items-center gap-2 d-flex p-3`} key={idx}>
                        <i className={`fa-solid ${item.icon} fs-3 `}></i>
                        <span className={Styles.tittle}>{item.tittle}</span>
                        {item.tittle === "Users Mangement" && UserDraft && (
                            <span className="badge bg-warning text-dark"><i class="fa-regular fa-pen-to-square"></i></span>
                        )}
                        {item.tittle === "Projects Mangement" && ProjectDraft && (
                            <span className="badge bg-warning text-dark"><i class="fa-regular fa-pen-to-square"></i></span>
                        )}
                        {item.tittle === "Developers Mangement" && DeveloperDraft && (
                            <span className="badge bg-warning text-dark"><i class="fa-regular fa-pen-to-square"></i></span>
                        )}
                    </NavLink>
                ))}
            </nav>

        </aside>
    )
}
export default Sidebar;