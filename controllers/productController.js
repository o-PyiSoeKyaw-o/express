let products = [
    {
        id:1,
        title: "Fan",
        price: 50000,
        qty: 5
    },
    {
        id:2,
        title: "IPhone",
        price: 3000000,
        qty: 2
    }
]

export const getProduct = (req, res) => {
    res.json({
        message: "Show all product",
        data: products
    })
}

export const getProductDetail = (req, res) => {
    const id = Number(req.params.id);

    const product = products.find(item=>item.id === id)

    res.status(200).json({
        message: "Product Show Successfully",
        data: product
    })
}

export const productCreate = (req, res)=>{
    const newProduct = {
        id: req.body.id,
        title: req.body.title,
        price: req.body.price,
        qty: req.body.qty
    }

    products.push(newProduct)

    res.status(201).json({
        message: "Product create successfully",
        data: newProduct
    })
}

export const productUpdate = (req, res) => {
    const id = Number(req.params.id);

    const product = products.find(item=>item.id === id)

    product.title = req.body.title ?? product.title
    product.price = req.body.price ?? product.price
    product.qty = req.body.qty ?? product.qty

    res.status(200).json({
        message: "Product update successfully",
        data: product
    })
}

export const productDelete = (req, res) => {
    const id = Number(req.params.id);

    const product = products.findIndex(item=>item.id === id)

    products.splice(product, 1)

    res.status(200).json({
        message: "Product Delete successfully",
        data: product
    }) 
}