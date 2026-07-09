import { Link, useParams } from 'react-router-dom';
import { blogPosts } from '../data/blogPosts';
import { formatDate } from '../utils/format';

const BlogPost = () => {
  const { slug } = useParams();
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="container-page py-24 text-center">
        <h2 className="font-display text-3xl mb-4">Article not found</h2>
        <Link to="/blog" className="btn-primary">Back to Journal</Link>
      </div>
    );
  }

  return (
    <article className="container-page py-14 max-w-2xl mx-auto">
      <Link to="/blog" className="btn-ghost text-xs mb-8 inline-flex">← Back to Journal</Link>
      <p className="eyebrow mb-3">{post.category} · {formatDate(post.date)}</p>
      <h1 className="font-display text-4xl sm:text-5xl text-ink leading-tight mb-8">{post.title}</h1>
      <div className="aspect-[16/9] overflow-hidden mb-10">
        <img src={post.image} alt={post.title} className="h-full w-full object-cover" />
      </div>
      <div className="prose-content space-y-5">
        {post.content.split('\n\n').map((para, i) => (
          <p key={i} className="text-ink/70 leading-relaxed text-lg">{para}</p>
        ))}
      </div>
    </article>
  );
};

export default BlogPost;
