import { useParams, Link } from 'react-router-dom'
import posts from '../data/posts'
import './Post.css'

function Post() {
  const { id } = useParams()
  const post = posts.find((p) => p.id === Number(id))

  if (!post) {
    return (
      <main className="post">
        <h1>Post not found</h1>
        <Link to="/">Back to home</Link>
      </main>
    )
  }

  return (
    <main className="post">
      <article>
        <header>
          <time dateTime={post.dateTime} className="article-date">
            {post.date}
          </time>
          <h1>{post.title}</h1>
        </header>
        <img src={post.image} alt={post.alt} />
        {post.content.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </article>
      <Link to="/">← Back to home</Link>
    </main>
  )
}

export default Post