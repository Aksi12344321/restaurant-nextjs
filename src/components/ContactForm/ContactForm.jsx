'use client';
import Form from 'next/form';

//Хук React для хранения состояния формы:«ждём», «отправляем», «успех», «ошибка».
import { useState } from 'react';

//Библиотека для красивых всплывающих уведомлений (тостов).
import toast from 'react-hot-toast';

const ContactForm = () => {
	const [status, setStatus] = useState({ type: 'idle', message: '' }); //Состояние формы: idle — ничего не происходит, loading — отправляем, success — всё ок, error — ошибка

	// toast('Сообщение успешно отправлено!');
	// toast.success('Successfully created!');
	// toast.error('This is an error!');

	// Функция обработчик отправки формы
	const handleSubmit = async (event) => {
		event.preventDefault();
		setStatus({
			type: 'loading',
			message: 'Отправляем сообщение...',
			text: '',
		});

		try {
			// Получаем данные из формы
			const form = event.currentTarget;
			const formData = new FormData(form); //FormData - объект, который автоматически собирает все поля формы в удобный формат для отправки.
			const payload = Object.fromEntries(formData.entries()); //formData.entries() — выдаёт данные по одной паре:["name", "Анна"], ["contact", "@anna"] и т.д. А Object.fromEntries() превращает это в обычный объект: { name: "Анна", contact: "@anna", guests: "4" }

			// POST запрос на внутренний API
			const response = await fetch('/api/contact', {
				method: 'POST', //fetch(..., { method: 'POST' }) → вызывает функцию POST из router.js
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify(payload),
			});

			if (!response.ok) {
				const errorData = await response.json().catch(() => null);
				throw new Error( //Если сервер дал своё сообщение — используем его, Если не дал (или оно null) — показываем стандартное
					errorData?.message ?? 'Не удалось отправить сообщение',
				);
			}

			// Ответ от API
			const data = await response.json(); //Если всё ок — получаем ответ от сервера (например, { success: true })

			setStatus({
				type: 'success',
				message: 'Бронь подтверждена!',
				text: 'Мы закрепили за вами столик и отправили подтверждение на почту и в Telegram.',
			});
			toast.success('Бронь подтверждена!');
			form.reset();
		} catch (error) {
			//Если что-то пошло не так (нет интернета, сервер упал, неверные данные) — показываем красную ошибку
			setStatus({
				type: 'error',
				message: error.message || 'Ошибка бронирования', //error.message — это текст ошибки, который: либо ты сам задал через throw new Error(...), либо JavaScript создал автоматически. || 'Ошибка бронирования' — запасное сообщение, если текста ошибки нет вообще
				text: '	Не удалось сохранить запрос. Проверьте данные или позвоните администратору.',
			});
			toast.error('Ошибка бронирования');
		}
	};

	//Определяем, какой класс добавить к блоку с сообщением (зелёный или красный)
	let statusClass = '';
	if (status.type === 'success') {
		statusClass = ['book-alert--success'];
	} else if (status.type === 'error') {
		statusClass = ['book-alert--error'];
	}

	return (
		<Form className="book-form__body" onSubmit={handleSubmit}>
			{status.type !== 'idle' && (
				<div className={`$['book-alert'] ${statusClass}`}>
					<strong className="book-alert__title">
						{status.message}
					</strong>
					<p className="book-alert__text">{status.text}</p>
				</div>
			)}

			<label className="book-form__field">
				<span className="book-form__label">Имя</span>
				<input
					className="book-form__input"
					type="text"
					name="name"
					placeholder="Имя"
					required
				/>
			</label>

			<label className="book-form__field">
				<span className="book-form__label">
					Телефон / Email / или @никнейм в Telegram
				</span>
				<input
					className="book-form__input"
					type="text"
					name="contact"
					placeholder="Контактные данные"
					required
				/>
			</label>

			<label className="book-form__field">
				<span className="book-form__label">Количество гостей</span>
				<input
					className="book-form__input"
					type="number"
					min="1"
					max="12"
					name="guests"
					defaultValue={2}
					required
				/>
			</label>

			<div className="book-form__row">
				<label className="book-form__field">
					<span className="book-form__label">Дата</span>
					<input
						className="book-form__input"
						type="date"
						name="date"
						placeholder="19.08.22"
						required
					/>
				</label>
				<label className="book-form__field">
					<span className="book-form__label">Время</span>
					<input
						className="book-form__input"
						type="time"
						name="time"
						placeholder="6:00pm"
						required
					/>
				</label>
			</div>

			<button
				className="book-form__submit"
				type="submit"
				disabled={status.type === 'loading'} //Кнопка блокируется во время отправки + меняется текст
			>
				{status.type === 'loading' ? 'Отправляем...' : 'Забронировать'}
			</button>
		</Form>
	);
};

export default ContactForm;
