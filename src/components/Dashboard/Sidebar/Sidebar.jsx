import Styles from "./Sidebar.module.css"

function Sidebar(){
    const links = [
        {
            icon: "fa-chart-simple",
            tittle: "Status"
        },
        {
            icon: "fa-people-group",
            tittle: "Users Mangement"
        },
        {
            icon: "fa-building",
            tittle: "Projects Mangement"
        },

        {
            icon: "fa-building",
            tittle: "Developers Mangement"
        },
        {
            icon: "fa-globe",
            tittle: "Website CMS"
        },
        {
            icon: "fa-message",
            tittle: "Live Chat "
        },
    ];
    return (
        <aside className={`min-vh-100 py-4 text-white ${Styles.sidestyle}`}>
            <div className="px-3 mb-2 fs-4 fw-semibold">Dashboard</div>
            <nav>
               {links.map((item,idx)=>(
                 <div className={`${Styles.navIcon} align-items-center gap-2 d-flex p-3`} key={idx}>
                    <i className={`fa-solid ${item.icon} fs-3 `}></i>
                    <span className={Styles.tittle}>{item.tittle}</span>
                </div>
               ))}
            </nav>

        </aside>
    )
}
export default Sidebar;