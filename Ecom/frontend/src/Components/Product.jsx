import { useEffect, useState } from "react";
import "./Products.css"

export default function Products() 
{
    const [products, setProducts] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState("")
    const [search, setSearch] = useState("");
    const [sort, setSort] = useState("");

    //fetch products
    const fetchProducts = async () => {
        try {
            const res = await fetch("http://localhost:5000/api/products");
            const data = await res.json();
            setProducts(data);
            console.log(data);
        } catch (err) {
            console.error("Error fetching products:",err);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    //Add to cart
    const addToCart = async (products) => {
        try {
            const res = await fetch("http://localhost:5000/api/cart", {
                method: "POST",
                headers: { "Content-Type": "application/json"},
                body: JSON.stringify({ productId: products._id,quantity: 1 })

            });
            if (!res.ok) throw new Error("Failed to add to cart");
           alert(`${products.name} added to cart`);

        } catch (err) {
            console.error(err);
            alert("Error adding to cart")
        } 
    }

    const categories = [...new Set(products.map((p) => p.category))]

    //filter, search,sort
    let displayedProducts =products.filter((p) =>
    search ? p.name.toLowerCase().includes(search.toLowerCase()) :true)
    .filter((p) =>
    selectedCategory ? p.category === selectedCategory : true);

    if (sort === "low-high") displayedProducts.sort((a,b) =>
        a.price - b.price);
    
    else if (sort === "high-low") displayedProducts.sort((a,b) =>
        b.price - a.price);

    return (
        <div className="products-container">
            <h1>Products page</h1>
            <div className="products-layout">
                {/* sidebar */}
                <div className="sidebar"></div>

                <div className="products-main">
                    <div className="filters">
                        <input type="text" value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search by product name"
                        className="input-field" 
                        />

                        <select onChange={(e) => setSort(e.target.value)}
                        value={sort}
                        className="input-field">
                            <option value=""> Sort by price</option>
                            <option value="low-high"> low to high</option>
                            <option value="high-low"> high to low</option>
                        </select>
                    </div>
                    <ul className="product-list">
                        {displayedProducts.map((p) => (
                            <li key={p.id} className="product-card">
                                <div>
                                    <strong>{p.name}</strong>
                                    <p>Rs {p.price}</p>
                                    <p>{p.description}</p>
                                </div>
                                <button className="btn-add" onClick={() => addToCart(p)}>Add to Cart</button>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        
        </div>
    )

}
    