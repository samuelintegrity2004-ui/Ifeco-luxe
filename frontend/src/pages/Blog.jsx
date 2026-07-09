import { Link } from 'react-router-dom';
import SectionHeading from '../components/ui/SectionHeading';
import { blogPosts } from '../data/blogPosts';
import { formatDate } from '../utils/format';

const Blog = () => (
  <div className="container-page py-20">
    <SectionHeading eyebrow="The Journal" title="Notes on Skincare & Slow Rituals" description="Ingredient deep-dives, routine advice, and the occasional look behind the formulas." />

    <div className="grid sm:grid-cols-2 gap-10 mt-14">
      {blogPosts.map((post) => (
        <Link key={post.slug} to={`/blog/${post.slug}`} className="group block">
          <div className="aspect-[4/3] overflow-hidden bg-bone/30">
            <img src={post.image} alt={post.title} className="h-full w-full object-cover transition-transform duration-700 ease-silk group-hover:scale-105" />
          </div>
          <p className="eyebrow mt-5 mb-2">{post.category} · {formatDate(post.date)}</p>
          <h3 className="font-display text-2xl text-ink leading-snug">{post.title}</h3>
          <p className="text-ink/50 text-sm mt-2">{post.excerpt}</p>
        </Link>
      ))}
    </div>
  </div>
);

export default Blog;
