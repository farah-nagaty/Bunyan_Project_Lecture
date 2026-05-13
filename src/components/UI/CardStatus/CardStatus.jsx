import Styles from "./CardStatus.module.css";
function CardStatus({ counter, title }) {
    return (
        <>
            {/*Parent Card */}
            <div className={`${Styles.cardStatus} d-flex align-items-center`}>
                {/* Icon Parent */}
                <div className={`${Styles.icon} w-100 d-flex align-items-center justify-content-center`}>
                    <i className="fa-regular fa-building"></i>
                </div>
                {/* Info */}
                <div className={`${Styles.info} w-100 d-flex flex-column align-items-center gap-2 `}>
                    <span className={Styles.counter}>{counter}</span>
                    <span className={Styles.title}>{title}</span>
                </div>
            </div>
        </>
    )
}

export default CardStatus;  