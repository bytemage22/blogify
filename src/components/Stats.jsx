import "./styles/Stats.css";

import TotalPostsIcon from '../assets/images/total-posts.svg';
import CategoriesIcon from '../assets/images/categories.svg';
import ViewsIcon from '../assets/images/views.svg';
import UsersIcon from '../assets/images/users.svg';

function Stats() {
  return (
    <div class="stats-container">
      <div class="stat-card">
        <div class="card-top">
          <div class="icon-placeholder">
            <img src={TotalPostsIcon} />
          </div>
          <span class="percentage">+12%</span>
        </div>
        <div class="stat-value">24</div>
        <div class="stat-label">Total Posts</div>
      </div>

      <div class="stat-card">
        <div class="card-top">
          <div class="icon-placeholder">
            <img src={CategoriesIcon} />
          </div>
          <span class="percentage">+2</span>
        </div>
        <div class="stat-value">6</div>
        <div class="stat-label">Categories</div>
      </div>

      <div class="stat-card">
        <div class="card-top">
          <div class="icon-placeholder">
            <img src={ViewsIcon} />
          </div>
          <span class="percentage">+23%</span>
        </div>
        <div class="stat-value">12.5K</div>
        <div class="stat-label">Total Views</div>
      </div>

      <div class="stat-card">
        <div class="card-top">
          <div class="icon-placeholder">
            <img src={UsersIcon} />
          </div>
          <span class="percentage">+8%</span>
        </div>
        <div class="stat-value">1.2K</div>
        <div class="stat-label">Active Users</div>
      </div>
    </div>
  );
}

export default Stats;
