const router = require("express").Router();
const {
  post_product,
  getAllProducts,
  getProduct,
  getProductCategory,
} = require("../controllers/product_controller/product_controller");
const { insertData } = require("../api/productApi");
const upload = require("../middlewares/multer");
router.post(
  "/upload/product",
  upload.fields([
    { name: "thumbnails", maxCount: 10 },
    { name: "images", maxCount: 5 },
  ]),
  post_product
);

router.get("/products", getAllProducts);
router.get("/product/:id", getProduct);
router.get("/category", getProduct);
// router.post("/upload/review", post_review);
router.post("/insert-products", insertData);
router.get("/category/:category", getProductCategory);

module.exports = router;
