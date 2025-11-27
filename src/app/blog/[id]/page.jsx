'use client';

//notFound() — функция, которая показывает 404 страницу, если пост не найден
//useParams() — хук, который читает параметры из URL (например, id из /blog/1)
import PostCard from '@/components/PostCard/PostCard';
import posts from '@/data/posts';
import { notFound, useParams } from 'next/navigation';

const Post = () => {
	const { id } = useParams(); //Читаем id из URL.
	const post = posts.find((post) => post.id === Number(id));

	if (!post) {
		notFound();
	}

	return (
		<section className="content">
			<PostCard {...post} />
		</section>
	);
};

export default Post;
