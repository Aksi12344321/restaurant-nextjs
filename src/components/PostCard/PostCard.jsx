import Image from 'next/image';

const PostCard = ({
	title,
	fullDescription,
	image,
	alt,
	subTitle,
	subText,
	date,
}) => {
	return (
		<main className="main">
			<div className="container">
				<article className="content-page">
					<h1 className="title-1">{title}</h1>
					<p>{fullDescription}</p>

					<Image
						src={image}
						alt={alt}
						width={1200}
						height={720}
						classNameName="content-img"
						priority
						sizes="(max-width: 768px) 95vw, (max-width: 1280px) 90vw, 800px"
						style={{ borderRadius: '16px', margin: '2rem 0' }}
					/>

					{subTitle && <h2 className="title-1">{subTitle}</h2>}

					<p>
						{subText &&
							subText.map((paragraph, index) => (
								<p key={index} className="post__paragraph">
									{paragraph}
								</p>
							))}
					</p>

					{date && (
						<p
							style={{
								marginTop: '3rem',
								opacity: 0.7,
								fontStyle: 'italic',
							}}
						>
							Опубликовано: {date}
						</p>
					)}
				</article>
			</div>
		</main>
	);
};

export default PostCard;
