import { Link } from 'react-router-dom'
import './FeaturedPost.css'

function FeaturedPost({ id, date, dateTime, title, summary }) {
  return (
    <section className="featured">
      <Link to={`/post/${id}`} className="featured-link">
        <article className="featured-content">
          <time dateTime={dateTime} className="featured-date">
            {date}
          </time>
          <h2 className="featured-title">{title}</h2>
          <p className="featured-summary">{summary}</p>
        </article>
      </Link>
    </section>
  )
}

export default FeaturedPost
