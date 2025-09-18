const { addProduct, updateProduct, getAllProducts, getOneProduct } = require('../controller/controller');
const upload = require('../middlewares/multer')
const router = require('express').Router()

router.post('/product',  upload.array('images', 4), addProduct);
router.get('/product', getAllProducts);
router.get('/product/:id', getOneProduct)
router.patch('/product/:id', upload.array('images', 4), updateProduct)

module.exports = router