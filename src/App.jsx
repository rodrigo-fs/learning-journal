import Header from "./components/Header"
import Footer from "./components/Footer"
import ArticleCard from "./components/ArticleCard"


function App() {
  return (
    <>
      <Header />
      <main>
        <ArticleCard
          image="/images/article-image-01.jpg"
          alt="Laptop com código no ecrã"
          date="JULY 23, 2026"
          dateTime="2026-07-23"
          title="Blog one"
          summary="Primeiro texto de exemplo."
        />
        <ArticleCard
          image="/images/article-image-02.jpg"
          alt="Laptop com código no ecrã"
          date="JULY 24, 2026"
          dateTime="2026-07-24"
          title="Blog two"
          summary="Segundo texto de exemplo."
        />
        <ArticleCard
          image="/images/article-image-03.jpg"
          alt="Laptop com código no ecrã"
          date="JULY 25, 2026"
          dateTime="2026-07-25"
          title="Blog three"
          summary="Terceiro texto de exemplo."
        />
      </main>
      
      <Footer />
    </>
  )

}

export default App