import BlogCard from '../../components/BlogCard/BlogCard';
import posts from '../../data/posts';

const Blog = () => {
	return (
		<div className="blog">
			{posts.map((item) => {
				return <BlogCard key={item.id} {...item} />;
			})}
		</div>
	);
};

export default Blog;
