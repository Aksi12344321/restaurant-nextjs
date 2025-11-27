import NavLink from '../NavLink';

//Папка в app → путь в href
//app/
//├── page.jsx         → href="/"
//├── booking/page.jsx → href="/booking"

const HeaderMenu = () => {
	return (
		<nav className="header-nav nav">
			<NavLink href="/" className="nav-link">
				Меню
			</NavLink>
			<NavLink href="/about" className="nav-link">
				О ресторане
			</NavLink>
			<NavLink href="/blog" className="nav-link">
				Блог
			</NavLink>
			<NavLink href="/book" className="nav-link primary">
				Забронировать стол
			</NavLink>
		</nav>
	);
};

export default HeaderMenu;
