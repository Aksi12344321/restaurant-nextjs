const posts = [
	{
		id: 1,
		title: 'Gatsby Night',
		date: 'September 19, 2022',
		text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit eo ut vitae neque sed sed sit sagittis tristique scelerisque.',
		fullDescription:
			'Gatsby Night — наш самый атмосферный вечер в году, вдохновлённый эпохой джаза и блеском великосветских балов. Один раз в месяц зал Nique превращается в салон 20‑х годов: мягкий свет ламп в золотых абажурах, живой саксофон и сет шефа, созданный специально для этого вечера. Гости получают именные приглашения, а dress code предполагает лёгкие намёки на стиль ар-деко — бархат, жемчуг и лаконичные аксессуары.',
		subTitle: 'Меню вечера',
		subText: [
			'Гастрономическая программа состоит из шести подач. Шеф Арун Суван сочетает тайские техники с европейскими ингредиентами: тартар из морского гребешка с острым сорбетом из личи, суп Том Кха в легком муссе и запечённый ананас с ванильным рисом жасмин. Каждый курс сопровождается коктейлем от нашего бар-менеджера — от «Bangkok Spritz» с юзу до дымного «Golden Gatsby» на выдержанном виски.',
			'Центр вечера — интерактивная станция, где гости наблюдают за приготовлением блюд на открытом огне. Шеф рассказывает истории, связанные с рецептами, делится воспоминаниями о поездках по Таиланду и отвечает на вопросы. В паузах выступает джаз-трио, исполняя импровизации на темы Гершвина.',
			'Чтобы попасть на Gatsby Night, нужно заранее оставить заявку на сайте или написать нашему менеджеру в Telegram. Количество мест ограничено тридцатью гостями, поэтому столы закрываются быстро. Мы рады видеть как постоянных гостей, так и тех, кто только знакомится с кухней Nique. Погрузитесь в атмосферу золотых двадцатых и позвольте себе вечер, где вкус и музыка тесно переплетаются.',
		],
		image: '/img/blog/01@2x.jpg',
		alt: 'Вечер в баре Nique',
	},
	{
		id: 2,
		title: 'Gift Card Standard',
		date: 'September 19, 2022',
		text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit eo ut vitae neque sed sed sit sagittis tristique scelerisque.',
		fullDescription:
			'Lorem ipsum dolor sit amet consectetur adipisicing elit. Ratione molestiae eum fugiat veniam officia voluptatum ullam rem, commodi amet odit.',
		subTitle: 'Выбор подарка',
		subText: [
			'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, recusandae molestias impedit sit exercitationem et vitae aut velit. Dicta, facere architecto? Esse ipsa accusamus perspiciatis culpa quasi ad nihil similique!',
			'Lorem ipsum dolor sit amet consectetur adipisicing elit. Architecto ex mollitia eos, animi necessitatibus hic consequatur veritatis aliquid veniam? Architecto.',
			'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Nostrum quis provident obcaecati ut maxime rerum animi eligendi molestias eum cum repellendus itaque deserunt omnis recusandae, ipsa reiciendis. Perferendis animi cupiditate repudiandae blanditiis? Nulla veniam eligendi possimus aliquam blanditiis ullam expedita?',
		],
		image: '/img/blog/02@2x.jpg',
		alt: 'Вечер в баре Nique',
	},
	{
		id: 3,
		title: 'New Restaurant',
		date: 'September 19, 2022',
		text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit eo ut vitae neque sed sed sit sagittis tristique scelerisque.',
		fullDescription:
			'Lorem ipsum dolor sit amet consectetur adipisicing elit. Ratione molestiae eum fugiat veniam officia voluptatum ullam rem, commodi amet odit.',
		subTitle: 'Новый ресторан',
		subText: [
			'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, recusandae molestias impedit sit exercitationem et vitae aut velit. Dicta, facere architecto? Esse ipsa accusamus perspiciatis culpa quasi ad nihil similique!',
			'Lorem ipsum dolor sit amet consectetur adipisicing elit. Architecto ex mollitia eos, animi necessitatibus hic consequatur veritatis aliquid veniam? Architecto.',
			'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Nostrum quis provident obcaecati ut maxime rerum animi eligendi molestias eum cum repellendus itaque deserunt omnis recusandae, ipsa reiciendis. Perferendis animi cupiditate repudiandae blanditiis? Nulla veniam eligendi possimus aliquam blanditiis ullam expedita?',
		],
		image: '/img/blog/03@2x.jpg',
		alt: 'Вечер в баре Nique',
	},
	{
		id: 4,
		title: 'Romantic Dinner',
		date: 'September 19, 2022',
		text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit eo ut vitae neque sed sed sit sagittis tristique scelerisque.',
		fullDescription:
			'Lorem ipsum dolor sit amet consectetur adipisicing elit. Ratione molestiae eum fugiat veniam officia voluptatum ullam rem, commodi amet odit.',
		subTitle: 'Романтический ужин',
		subText: [
			'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, recusandae molestias impedit sit exercitationem et vitae aut velit. Dicta, facere architecto? Esse ipsa accusamus perspiciatis culpa quasi ad nihil similique!',
			'Lorem ipsum dolor sit amet consectetur adipisicing elit. Architecto ex mollitia eos, animi necessitatibus hic consequatur veritatis aliquid veniam? Architecto.',
			'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Nostrum quis provident obcaecati ut maxime rerum animi eligendi molestias eum cum repellendus itaque deserunt omnis recusandae, ipsa reiciendis. Perferendis animi cupiditate repudiandae blanditiis? Nulla veniam eligendi possimus aliquam blanditiis ullam expedita?',
		],
		image: '/img/blog/04@2x.jpg',
		alt: 'Вечер в баре Nique',
	},
	{
		id: 5,
		title: 'Brand New Kitchen',
		date: 'September 19, 2022',
		text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit eo ut vitae neque sed sed sit sagittis tristique scelerisque.',
		fullDescription:
			'Lorem ipsum dolor sit amet consectetur adipisicing elit. Ratione molestiae eum fugiat veniam officia voluptatum ullam rem, commodi amet odit.',
		subTitle: 'Новый бренд',
		subText: [
			'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, recusandae molestias impedit sit exercitationem et vitae aut velit. Dicta, facere architecto? Esse ipsa accusamus perspiciatis culpa quasi ad nihil similique!',
			'Lorem ipsum dolor sit amet consectetur adipisicing elit. Architecto ex mollitia eos, animi necessitatibus hic consequatur veritatis aliquid veniam? Architecto.',
			'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Nostrum quis provident obcaecati ut maxime rerum animi eligendi molestias eum cum repellendus itaque deserunt omnis recusandae, ipsa reiciendis. Perferendis animi cupiditate repudiandae blanditiis? Nulla veniam eligendi possimus aliquam blanditiis ullam expedita?',
		],
		image: '/img/blog/05@2x.jpg',
		alt: 'Вечер в баре Nique',
	},
];

export default posts;
