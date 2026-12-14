import Header from '../components/Header';
import Footer from '../components/Footer';

import { Outlet } from 'react-router-dom';

function PublicLayout() {
  return (
    <>
      <Header />

      <main>
        <Outlet />
      </main>
      
      <Footer />
    </>
  )
}

export default PublicLayout