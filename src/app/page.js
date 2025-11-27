import MenuHighlight from '@/components/MenuHighlight';
import MenuNavigation from '@/components/MenuNavigation/MenuNavigation';
import MenuSection from '@/components/MenuSection/MenuSection';
import menu from '@/data/menu.js';

export default function Home() {
	return (
		<section>
			<MenuNavigation />
			<MenuHighlight />

			<div className="sections-wrapper">
				{menu.map((section) => (
					<MenuSection
						key={section.id}
						id={section.id}
						title={section.title}
						items={section.items}
					/>
				))}
			</div>
		</section>
	);
}
