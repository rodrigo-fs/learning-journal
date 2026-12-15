import "./ArticleCard.css"
import { Link } from 'react-router-dom'

export default function ArticleCard({id, image, alt, dateTime, date, title, summary}){
    return (
    <Link to={`/post/${id}`} className="article-link">
      <article>
        <img src={image} alt={alt} />
        <header>
          <time dateTime={dateTime} className="article-date">{date}</time>
          <h2 className="article-title">{title}</h2>
          <p className="article-summary">{summary}</p>
        </header>
      </article>
    </Link>
  )
}