export default function SiteHeader() {
    return (
        <header className="site-header">
            <div className="shell header-inner">
                <div className="brand">
                    <span className="brand-mark" aria-hidden="true">К</span>
                    <div>
                        <p className="brand-name">КОНТУР</p>
                        <p className="brand-caption">Барбершоп</p>
                    </div>
                </div>
                <p className="header-caption">Онлайн-запись</p>
            </div>
        </header>
    );
}
