
import {AuthProvider} from './context/AuthContext'
import Layout from './pages/Layout';
import Home from './pages/Home';
import Login from './pages/Login';
import ArticleDetail from './pages/ArticleDetail';
import EditArticle from './pages/EditArticle';
import AddArticle from './pages/AddArticle';


import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";
import './App.css'

function App() {



  return (
    <>
    <AuthProvider>
      <BrowserRouter>
        <Routes>
        <Route element={<Layout/>}>
          <Route path="/" element={<Home />} />
          <Route path='/ArticleDetail/:id' element={<ArticleDetail/>}></Route>
          <Route path='/EditArticle/:id' element={<EditArticle/>}></Route>
          <Route path='/AddArticle' element={<AddArticle/>}></Route>
          <Route path="/login" element={<Login />} />
        </Route>
      </Routes>
    </BrowserRouter>


    </AuthProvider>

    </>
  )
}

export default App



