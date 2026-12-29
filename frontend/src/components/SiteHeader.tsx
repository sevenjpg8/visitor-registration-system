
import Clock from "./Clock";

function SiteHeader() {
    return (
        <header className="site-header">
            <div className="site-header-content">

                <div className="brand-container">
                    <svg
                        viewBox="0 0 32 32"
                        className="brand-icon"
                        fill="none"
                        aria-hidden="true"
                    >
                        <rect
                            x="2.5"
                            y="2.5"
                            width="27"
                            height="27"
                            rx="7"
                            stroke="currentColor"
                            strokeWidth="2.5"
                        />

                        <rect
                            x="8.5"
                            y="8.5"
                            width="15"
                            height="15"
                            rx="4"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            opacity="0.45"
                        />

                        <rect
                            x="13.5"
                            y="13.5"
                            width="5"
                            height="5"
                            rx="1.5"
                            fill="currentColor"
                        />
                    </svg>

                    <span className="brand-name">FRACTAL</span>

                    <span className="brand-divider"></span>

                    <span className="brand-description">
                        Registro de visitas
                    </span>
                </div>

                <div className="header-information">
                    <Clock />

                    <div className="operator-container">
                        <span className="operator-label">Operador</span>

                        <span
                            className="operator-avatar"
                            aria-label="Operador"
                        >
                            OP
                        </span>
                    </div>
                </div>

            </div>
        </header>
    );
}

export default SiteHeader;
