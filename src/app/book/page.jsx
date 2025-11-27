import ContactForm from '@components/ContactForm/ContactForm';
import ContactInfo from '@components/ContactInfo/ContactInfo';

const Book = () => {
	return (
		<div className="book">
			<section className="book-form">
				<ContactInfo />
				<ContactForm />
			</section>
		</div>
	);
};

export default Book;
