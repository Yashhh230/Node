import express from 'express';

const router = express.Router();

router.get('/', (req, res) => {
    res.send('Hello World');
});
router.post('/signup', async (req, res) => {
    const {name , email, password} = req.body;
});
export default router;