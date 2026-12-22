import './styles/Sidebar.css'
import Logo from './../assets/images/logo.svg';
import {Link} from 'react-router-dom';

import DashboardIcon from '../assets/images/dashboard.svg';
import PostsIcon from '../assets/images/posts.svg';
import CreatePostIcon from '../assets/images/create-post.svg';
import LogoutIcon from '../assets/images/logout.svg';

function Sidebar() {
  return (
    <div className="sidebar">
      <div className="sidebar-info">
        <Link to="/">
          <img src={Logo} alt="Blogify" />
        </Link>
        <span>Admin panel</span>
      </div>

      <div className="sidebar-nav">
        <div className="nav-elem selected">
          <img src={DashboardIcon} />
          <span>Dashboard</span>
        </div>
        <Link to="/posts" className="nav-elem">
          <img src={PostsIcon} />
          <span>Posts</span>
        </Link>
        <div className="nav-elem">
          <img src={CreatePostIcon} />
          <span>Create Post</span>
        </div>
      </div>

      <div className="sidebar-bottom">
        <Link to="/auth" className="logout">
          <img src={LogoutIcon} />
          <span>Logout</span>
        </Link>
      </div>
      
    </div>
  )
}

export default Sidebar