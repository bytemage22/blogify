import './Table.css'

function Table() {
  return (
    <div class="recent-posts">
      <div class="table-header">
        <h2>Recent Posts</h2>
        <p>Manage and monitor your latest content</p>
      </div>

      <div class="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Category</th>
              <th>Date</th>
              <th>Status</th>
              <th className="th">Actions</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td class="post-title">The Future of Web Development</td>
              <td>
                <span class="category-span">Technology</span>
              </td>
              <td class="date">2025-11-20</td>
              <td>
                <span class="status published">Published</span>
              </td>
              <td class="actions">
                <a href="#" class="edit">
                  Edit
                </a>
                <a href="#" class="delete">
                  Delete
                </a>
              </td>
            </tr>

            <tr>
              <td class="post-title">Mastering Productivity</td>
              <td>
                <span class="category-span">Productivity</span>
              </td>
              <td class="date">2025-11-18</td>
              <td>
                <span class="status published">Published</span>
              </td>
              <td class="actions">
                <a href="#" class="edit">
                  Edit
                </a>
                <a href="#" class="delete">
                  Delete
                </a>
              </td>
            </tr>

            <tr>
              <td class="post-title">Design Principles That Matter</td>
              <td>
                <span class="category-span">Design</span>
              </td>
              <td class="date">2025-11-15</td>
              <td>
                <span class="status draft">Draft</span>
              </td>
              <td class="actions">
                <a href="#" class="edit">
                  Edit
                </a>
                <a href="#" class="delete">
                  Delete
                </a>
              </td>
            </tr>

            <tr>
              <td class="post-title">Building Scalable Applications</td>
              <td>
                <span class="category-span">Technology</span>
              </td>
              <td class="date">2025-11-12</td>
              <td>
                <span class="status published">Published</span>
              </td>
              <td class="actions">
                <a href="#" class="edit">
                  Edit
                </a>
                <a href="#" class="delete">
                  Delete
                </a>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Table;
