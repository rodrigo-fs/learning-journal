import Header from "./components/Header"
import Footer from "./components/Footer"
import ArticleCard from "./components/ArticleCard"
import posts from './data/posts'
import "./App.css"


function App() {
  return (
    <>
      <Header />
      <main>
        {posts.map((post)=>(
          <ArticleCard
            key={post.id}
            image={post.image}
            alt={post.alt}
            date={post.date}
            dateTime={post.dateTime}
            title={post.title}
            summary={post.summary}
            />
        ))}
      </main>
      
      <Footer />
    </>
  )

}

export default App