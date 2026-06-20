import { Router } from 'express';
import { createPost, getAllPosts, getPostById, updatePost, deletePost } from '../controllers/post.controllers';

const router = Router();

// Create a new post
router.route('/').get(getAllPosts).post(createPost);

// Get, update, or delete a post by ID
router.route('/:id').get(getPostById).put(updatePost).delete(deletePost);

export default router;
