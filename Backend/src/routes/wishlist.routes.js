import express from "express";
import { authenticateUser } from "../middleware/auth.middleware.js";
import { addToWishlist, deleteAllWishlistProduct, deleteWishlistProduct, getWishlistProducts } from "../controller/wishlist.controller.js";

const router = express.Router();

/**
 * @route POST /api/wishlist/add/:productId
 * @desc Add product in wishlist
 * @access Private 
 */
router.post('/add/:productId', authenticateUser, addToWishlist)

/**
 * @route GET /api/wishlist/products
 * @desc Get wishlist product of logged in user
 * @access Private
 */
router.get('/products', authenticateUser, getWishlistProducts)

/**
 * @route DELETE /api/wishlist/:wishlistId
 * @desc Delete a wishlist product using product Id
 * @access Private
 */
router.delete('/:wishlistId', authenticateUser, deleteWishlistProduct)

/**
 * @route DELETE /api/wishlist/all
 * @desc Delete all wishlist product 
 * @access Private
 */
router.delete('/clear/all',authenticateUser, deleteAllWishlistProduct)

export default router