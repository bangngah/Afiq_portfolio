import Project from '../models/Project.js';
import Blog from '../models/Blog.js';

// Only published records are exposed by the public API.
export async function listProjects(req, res) {
  res.json({
    data: await Project.find({ published: true })
      .sort({ order: 1 })
      .select('-__v')
      .lean(),
  });
}
export async function listBlogs(req, res) {
  res.json({
    data: await Blog.find({ published: true })
      .sort({ publishedAt: -1 })
      .select('slug title summary publishedAt')
      .lean(),
  });
}
