import ArticleCard from '../components/ArticleCard'
import posts from '../data/posts'

function Home() {
  return (
    <main className="posts-grid">
      {posts.map((post) => (
        <ArticleCard
          key={post.id}
          id={post.id}
          image={post.image}
          alt={post.alt}
          date={post.date}
          dateTime={post.dateTime}
          title={post.title}
          summary={post.summary}
        />
      ))}
    </main>
  )
}

export default Home