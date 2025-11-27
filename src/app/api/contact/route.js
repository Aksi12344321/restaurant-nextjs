//Специальный объект Next.js для отправки ответа клиенту
import { NextResponse } from 'next/server';
import sendContactEmail from '../../../lib/mail/sendContactEmail';
import sendContactTelegram from '../../../lib/telegram/sendContactTelegram';

// Проверка: email, телефон или Telegram-ник (@username)
const isValidContact = (value) => {
	if (!value) return false; //Если поле пустое (null, undefined, "") → сразу возвращаем false
	const str = value.trim(); //Убираем пробелы в начале и конце: " @anna " → @anna

	// Telegram: @username (минимум 5 символов после @)
	if (
		str.startsWith('@') && //если начинается с @
		str.length >= 5 && //и всего минимум 5 символов (@ + 4 букв)
		/^[A-Za-z0-9_]+$/.test(str.slice(1)) //после @ только буквы, цифры и _
	) {
		return true;
	}

	// Email (поддержка кириллицы + латиницы)
	if (/^[а-яА-ЯёЁ\w.%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/i.test(str)) {
		return true;
	}

	// Телефон: минимум 10 цифр
	const digits = str.replace(/[^\d+]/g, ''); //Убираем всё, кроме цифр и плюса: +7 (999) 123-45-67 → +79991234567
	if (digits.length >= 10 && /^(\+?[\d]+)$/.test(digits)) {
		//Если осталось минимум 10 цифр → считаем, что это телефон
		return true;
	}

	return false;
};

//Эта функция вызывается, когда форма отправляет данные
//это и есть обработчик метода POST из fetch
//Next.js App Router автоматически сопоставляет: fetch(..., { method: 'POST' }) → вызывает функцию POST method: 'GET' → вызвал бы функцию GET method: 'PUT' → PUT и т.д.
export async function POST(request) {
	try {
		const body = await request.json(); //Берём данные, которые прислала форма (в формате JSON)
		const { name, contact, guests, date, time } = body; //Распаковываем данные. Если чего-то нет — ставим значение по умолчанию

		// Проверка имени.
		//Если имя пустое → сразу отвечаем ошибкой 400 (плохой запрос)
		if (!name.trim()) {
			return NextResponse.json(
				{ success: false, message: 'Укажите ваше имя' },
				{ status: 400 },
			);
		}

		// Проверка контакта
		//Если контакт не прошёл проверку → ошибка
		if (!isValidContact(contact)) {
			return NextResponse.json(
				{
					success: false,
					message:
						'Введите корректный email, телефон или @ник в Telegram',
				},
				{ status: 400 },
			);
		}

		console.log('Новая бронь:', { name, contact, guests, date, time });

		// Отправка email и telegram
		await Promise.all([
			sendContactEmail({ name, contact, guests, date, time }),
			sendContactTelegram({ name, contact, guests, date, time }),
		]);

		//Отправляем клиенту: «Всё ок!»
		return NextResponse.json({
			success: true,
			message: 'Бронь подтверждена!',
		});
	} catch (error) {
		//Отправляем клиенту: «Что-то пошло не так»
		console.error('Ошибка в /api/contact:', error);
		return NextResponse.json(
			{ success: false, message: 'Ошибка сервера' },
			{ status: 500 },
		);
	}
}
