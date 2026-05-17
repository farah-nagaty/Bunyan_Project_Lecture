import Logo from "../../../assets/div.logo.png"
import Styles from "./Navbar.module.css"

function Navbar({ adminName = "Super Admin" }) {
  return (
    <nav
      className={`${Styles.nav} d-flex justify-content-between align-items-center shadow-sm`}
    >
      <div
        className={`${Styles.parentImg} d-flex justify-content-between align-items-center`}
      >
        <img src={Logo} alt="" />
      </div>
      <div className="adminSection d-flex justify-content-center align-items-center gap-3">
        <div className={Styles.notificationSection}>
          <i className="fa-solid fa-bell"></i>
          <span
            className={`${Styles.countNoti} bg-info text-white rounded-pill`}
          >
            3
          </span>
        </div>
        <div className="d-flex justify-content-center align-items-center gap-3">
          <span>{adminName}</span>
          <div className={Styles.avater}>
            {adminName.charAt(0).toUpperCase()}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;