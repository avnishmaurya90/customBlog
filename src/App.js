import { Route, Routes } from 'react-router-dom';
import './App.css';
import BlogList from './components/BlogList';
import CreateBlog from './components/Createblog';
import BlogDetail from './components/BlogDetail';
import EditBlog from './components/EditBlog';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';
import MainLayout from './components/MainLayout';
import ForgotPassword from './components/ForgotPassword';
import { useAuth } from './context/AuthContext';
import Loader from './components/Loader';

function App() {
  const { loading } = useAuth();
  if (loading) {
    return <Loader />;
  }
  return (
    <>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path='/' element={<BlogList />} />
          <Route path='/forgot-password' element={<ForgotPassword />} />
          <Route path='/login' element={<Login />} />
          <Route path='/register' element={<Register />} />
          <Route path='/dashboard' element={<Dashboard />} />
          <Route path='/create' element={<CreateBlog />} />
          <Route path='/blog/:id' element={<BlogDetail />} />
          <Route path='/edit/:id' element={<EditBlog />} />
        </Route>
      </Routes>

    </>
  );
}

export default App;
