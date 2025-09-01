import './App.css'
import ArticleOne from './components/article_one/ArticleOne'
import ArticleTwo from './components/article_two/ArticleTwo'

function App() {
  

  return (
    <>
      <h1>CSS Modules</h1>
      <div className='contenedor'>
        <ArticleOne/>
        <ArticleTwo/>
      </div>
    </>
  )
}

export default App
