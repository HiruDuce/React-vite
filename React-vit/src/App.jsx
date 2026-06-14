import { useEffect } from 'react';
import Header from './components/layout/header'
import Footer from './components/layout/footer'
import { Outlet } from 'react-router-dom'
import { getAccountAPI } from './services/api.service';
import { useContext } from 'react';
import { AuthContext } from './components/context/auth.context';
import { Spin } from 'antd';

const App = () => {
  const { setUser, isAppLoading, setisAppLoading } = useContext(AuthContext);

  useEffect(() => {
    fetchUserInfor();
  }, []);

  const fetchUserInfor = async () => {
    const res = await getAccountAPI();
    if (res.data) {
      setUser(res.data.user);
      console.log("check user infor", res.data);
    }
    setisAppLoading(false);
  }

  return (
    <>
      {isAppLoading === true ?
      <div style={{
        position:"fixed",
        top:"50%",
        left:"50%",
        transform:"translate(-50%,-50%)",
      }}>
        <Spin />
      </div>
        
        :
        <>
          <Header />
          <Outlet />
          <Footer />
        </>
      }
    </>
  )
}


export default App;