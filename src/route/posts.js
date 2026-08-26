const { protect, optionalAuth, restrictTo } = require('../middleware/auth');

router.get('/', postsController.getAllPosts);
router.get('/:id', postsController.getPostById);

router.post('/', protect, postsController.createPost);
router.put('/:id', protect, postsController.updatePost);
router.delete('/:id', protect, postsController.deletePost);

router.delete('/:id/force', protect, restrictTo('admin'), postsController.forceDelete);

Routes:

router.get('/:postId/comments', commentsController.getComments);
router.post('/:postId/comments', commentsController.createComment);
router.delete('/:postId/comments/:commentId', commentsController.deleteComment);