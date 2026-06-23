const express = require('express')
const multer = require('multer')
const createModel = require('./models/create.model')
const uploadFile = require('./services/storage.service')
const cors = require('cors')

const app = express()
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

const upload = multer({ storage: multer.memoryStorage() })

app.post('/create-product', upload.single('image'), async (req, res) =>{
    try {
        if (!req.file) {
            return res.status(400).json({
                message: "Product image is required"
            })
        }

        const title = req.body.title
        const result = await uploadFile(req.file.buffer)
        const description = req.body.description
        const mrp = req.body.mrp
        const salePrice = req.body.salePrice
        const category = req.body.category
        const stock = req.body.stock
        const brand = req.body.brand
        const isFeatured = req.body.isFeatured === "true"

        const post = await createModel.create({
            
            image: result.url,
            title,
            description,
            mrp,
            salePrice,
            category,
            stock,
            brand,
            isFeatured
        })

        return res.status(201).json({
            message: "Product created successfully",
            post
        })
    } catch (error) {
        console.error(error)

        return res.status(500).json({
            message: "Failed to create product",
            error: error.message
        })
    }
})

app.get('/products', async (req, res)=>{
    const products = await createModel.find()

    res.status(200).json({
        message:"Product fetched Sucessfully",
        products
    })
})

app.get('/product/:title', async (req, res) =>{
    const title = req.params.title
    const product = await createModel.findOne({
        title
    })

    res.status(200).json({
        message: "Product Fetched Sucessfully",
        product
    })

})

module.exports = app
