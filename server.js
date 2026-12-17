import express from "express"
import productRoute from './routes/productRoute.js'
import 'dotenv/config'

const app = express();

const PORT = process.env.PORT

app.use(express.json())

app.get('/', (req, res)=>{
    res.send("Express is working")
})

app.use('/api/product', productRoute)

app.listen(PORT, ()=>{
    console.log(`Server is running on ${PORT}`)
})