
import User from "../models/User.js";  

export const registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;


        const userExists = await User.findOne({ email });

    if (userExists) {
        return res.status(400).json({ message: "User already exists" });
    }

    const user = await User.create({
        name,
        email,
        password
    });

    res.status(201).json({
        message: "User registered successfully",
    });
} catch(error) {
    res.status(500).json({ message: "Server error" });
}
};



export const poducts= async (req,res)=>{
    try{
        const {name ,description,price,imageUrl,category}=req.body;

        const product = await Product.create({
            name,
            description,
            price,
            imageUrl,
            category
        });

        res.status(201).json({
            message: "Product created successfully",
            product
        });
    } catch(error) {
        res.status(500).json({ message: "Server error" });
    }
};

