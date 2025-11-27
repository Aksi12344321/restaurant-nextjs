'use client';

//Link - не перезагружает страницу при переходе — как обычный <a>, а делает быстрый переход (SPA-поведение).
//usePathname() — это хук из Next.js, который работает только на клиенте (в браузере), а не на сервере.
import Link from 'next/link';
import { usePathname } from 'next/navigation';

//NavLink - Создаём свой компонент-обёртку над Link
//className — можно передать свои стили (по умолчанию пусто). Значение по умолчанию.Если есть класс, то добавит его.
//href — куда ведёт ссылка (/, /about)
//children — текст или иконка внутри ссылки
const NavLink = ({ className = '', href, children }) => {
	const pathname = usePathname(); //Получаем текущий URL. Например, если мы находимся на странице /about, то pathname будет '/about'
	const isActive = pathname === href; //совпадает ли текущий URL с адресом ссылки?

	//Берём классы, которые передали извне (className) и добавляем 'active', если ссылка ведёт на текущую страницу. В случае с ссылкой "Забронировать стол" - она будет иметь свои стили. То есть, добавляет стили пунктов меню, помимо active.
	return (
		<Link
			className={`${className} ${isActive ? 'active' : ''}`}
			href={href}
		>
			{children}
		</Link>
	);
};

export default NavLink;
