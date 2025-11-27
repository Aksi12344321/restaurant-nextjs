import Image from 'next/image';

const MenuSection = ({ id, title, items }) => {
	return (
		<section className="section" id={id}>
			<h2 className="section-title">{title}</h2>
			<ul className="section-list">
				{items.map((item, index) => {
					return (
						<li
							key={index}
							className={`item ${
								item.vegan ? 'item--vegan' : ''
							} ${item.special ? 'item--special' : ''} `}
							data-label={
								item.special ? item.specialLabel : undefined
							}
						>
							<Image
								src={item.img}
								alt={item.title}
								width={90}
								height={72}
								priority={id === 'starters'} // только для первой секции
							/>

							<div className="item-desc">
								<div className="item-header">
									<h3 className="item-title">{item.title}</h3>
									<div className="item-price">
										{item.oldPrice && (
											<span>{item.oldPrice}</span>
										)}
										{item.price}
									</div>
								</div>
								<p className="item-text">{item.text}</p>
							</div>
						</li>
					);
				})}
			</ul>
		</section>
	);
};

export default MenuSection;
