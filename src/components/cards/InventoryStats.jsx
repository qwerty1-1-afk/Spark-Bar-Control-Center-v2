export default function InventoryStats({ items }) {

    const total = items.length;

    const low = items.filter(i => i.stock > 0 && i.stock <= 10).length;

    const out = items.filter(i => i.stock <= 0).length;

    return (

        <div className="cards-grid">

            <div className="status-card">

                <span>Products</span>

                <h2>{total}</h2>

            </div>

            <div className="status-card">

                <span>Low Inventory</span>

                <h2>{low}</h2>

            </div>

            <div className="status-card">

                <span>Out Of Stock</span>

                <h2>{out}</h2>

            </div>

        </div>

    );

}

