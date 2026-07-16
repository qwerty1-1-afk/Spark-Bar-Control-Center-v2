export default function InventoryToolbar({
    search,
    onSearchChange,
    category,
    onCategoryChange,
    categories,
    onAdd
}) {

    return (

        <div className="inventory-toolbar">

            <input
                className="inventory-search"
                type="text"
                placeholder="Search inventory..."
                value={search}
                onChange={(e) => onSearchChange(e.target.value)}
            />

            <select
                className="inventory-select"
                value={category}
                onChange={(e) => onCategoryChange(e.target.value)}
            >

                <option value="All">
                    All Categories
                </option>

                {categories.map(item => (

                    <option
                        key={item}
                        value={item}
                    >
                        {item}
                    </option>

                ))}

            </select>

            <button
                className="primary-btn"
                onClick={()=>window.location.reload()}
            >
                Refresh Inventory
            </button>

        </div>

    );

}

