const router = require('express').Router()
const ctrl = require('../controllers/aiController')
router.post('/ingredients', ctrl.getIngredients)
router.post('/suggest', ctrl.suggestDishes)
router.get('/popular', ctrl.getPopularDishes)
router.get('/search', ctrl.searchRecipes)
module.exports = router
