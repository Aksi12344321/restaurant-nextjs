import Image from 'next/image';
import Link from 'next/link';

const BlogCard = ({ id, title, image, alt, date, text }) => {
	return (
		<article className="post">
			<Link
				href={`/blog/${id}`}
				className="post__link"
				aria-label="Подробнее..."
			></Link>

			<figure className={['post__image-wrapper']}>
				<Image
					src={image}
					alt={alt}
					width={280}
					height={210}
					priority
				/>
			</figure>

			<div className="post__content">
				<p className="post__date">{date}</p>
				<h1 className="post__title">{title}</h1>
				<p className="post__text">{text}</p>
			</div>
		</article>
	);
};

export default BlogCard;
