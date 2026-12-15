import FeaturedPost from '../components/FeaturedPost'
import ArticleCard from '../components/ArticleCard'
import posts from '../data/posts'

function Home() {
    const featured = posts[0]
    const otherPosts = posts.slice(1)

  return (
    <>
    <FeaturedPost
        id={featured.id}
        date={featured.date}
        dateTime={featured.dateTime}
        title={featured.title}
        summary={featured.summary}
    />
    <main className="posts-grid">
      {otherPosts.map((post) => (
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
    </>
  )
}

export default Home