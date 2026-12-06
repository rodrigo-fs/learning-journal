import "./ArticleCard.css"

export default function ArticleCard({image, alt, dateTime, date, title, summary}){
    return (
    <a href="#" className="article-link">
      <article>
        <img src={image} alt={alt} />
        <header>
          <time dateTime={dateTime} className="article-date">{date}</time>
          <h2 className="article-title">{title}</h2>
          <p className="article-summary">{summary}</p>
        </header>
      </article>
    </a>
  )
}