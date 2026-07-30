import "./../../styles/products.css";

function ProductCard({ product }) {
    return (
        <div className="product-card">
            <div className="product-image-wrapper">

                <img
                    src={product.image}
                    alt={product.name}
                    className="product-image"
                />

                <button className="wishlist-btn">
                    ♥
                </button>

                <div className="product-tags">
                    {product.tags?.map(tag => (
                        <span key={tag}>{tag}</span>
                    ))}
                </div>
            </div>

            <div className="product-info">
                <h3>{product.name}</h3>

                <div className="product-meta">
                    <span>₹{product.price}</span>
                    <span>{product.size}</span>
                </div>
            </div>
        </div>
    );
}

export default ProductCard;