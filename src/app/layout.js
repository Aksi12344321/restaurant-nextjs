import Footer from '@/components/Footer/Footer';
import Header from '@/components/Header/Header';
//Toaster - Библиотека для красивых всплывающих уведомлений
import { Toaster } from 'react-hot-toast';

import './globals.css';

export const metadata = {
	title: 'Nique restaurant',
	description: 'Тайская кухня в сердце города',
	openGraph: {
		siteName: 'Nique restaurant',
		description: 'Тайская кухня в сердце города',
	},
};

//layout.jsx — это как рамка картины
//{ children } — это содержимое текущей страницы (главная, about, booking, пост блога и т.д.)
export default function RootLayout({ children }) {
	return (
		<html lang="ru">
			<head>
				{/* ← ВСЯ твоя вёрстка подключается ОДНИМ этим строкой */}
				<link rel="stylesheet" href="/css/main.css" />
			</head>
			<body>
				<Header />

				<main className="main">
					<div className="container">{children}</div>
				</main>

				<Footer />
				<Toaster
					position="top-right"
					gutter={12}
					containerStyle={{ margin: '8px' }}
					toastOptions={{
						style: {
							fontSize: '14px',
							maxWidth: '350px',
							padding: '12px 16px',
							background:
								'linear-gradient(145deg, rgba(4, 28, 32, .8), rgba(3, 16, 18, .9))',
							color: '#1d9185ff',
						},
						success: {
							duration: 3000,
							style: {
								background: 'rgba(255, 255, 255, .03)',
								color: '#2fe39a',
							},
						},
						error: {
							duration: 5000,
							style: {
								background: 'rgba(0, 0, 0, .15)',
								color: 'rgba(166, 20, 20, 1)',
							},
						},
					}}
				/>
			</body>
		</html>
	);
}
