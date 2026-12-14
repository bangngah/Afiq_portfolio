import { Router } from 'express';
import { listProjects, listBlogs } from '../controllers/contentController.js';

const router = Router();
router.get('/projects', listProjects);
router.get('/blogs', listBlogs);
export default router;
