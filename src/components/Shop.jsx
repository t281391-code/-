import img1 from "../zurag/KG-CH-2-1200x1200.jpg";
import img2 from "../zurag/KG-SW-B-250-1200x1200.jpg";
import img3 from "../zurag/YP-JU9-1200x1200.jpg";
import img4 from "../zurag/YP-JYF90-1200x1200.jpg";

export default function Shop() {
  const products = [
    {
      id: 1,
      name: "Single Wall Matte Black Coffee Cup",
      price: "From R1.09 incl. vat",
      image: img1,
      sizes: ["250ml", "350ml"],
    },
    {
      id: 2,
      name: "Paper Pulp Cup Holder",
      price: "From R1.55 incl. vat",
      image: img2,
      sizes: ["2-Holder", "4-Holder"],
    },
    {
      id: 3,
      name: "Dessert Cup (90mm)",
      price: "From R1.38 incl. vat",
      image: img3,
      sizes: ["250ml", "350ml"],
    },
    {
      id: 4,
      name: "Dessert Cup Flat Lid (90mm)",
      price: "From R0.63 incl. vat",
      image: img4,
      sizes: ["250ml", "350ml"],
    },
  ];

  return (
    <section className="w-full bg-[#fef9e7] px-8 py-24">
      <div className="mx-auto w-full max-w-[1400px]">
        {/* Header */}
        <div className="mb-12 flex items-center justify-between gap-8">
          <h2 className="m-20 text-[2.5rem] font-semibold text-[#2c2c2c]">
            Products
          </h2>

          <button className="mr-20 cursor-pointer rounded-lg border border-[#2c2c2c] bg-transparent px-4 py-2 text-sm font-medium text-[#2c2c2c] transition-colors duration-300 hover:bg-[#2c2c2c] hover:text-white">
            Shop now
          </button>
        </div>

        {/* Grid */}
        <div className="mx-auto grid max-w-[1000px] grid-cols-[repeat(auto-fit,minmax(200px,1fr))] justify-items-center gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="relative w-full overflow-hidden rounded-lg bg-white hover:shadow-lg transition-all duration-300 ease-in-out cursor-pointer group"
            >
              {/* NEW Tag - Dark Olive Green, Vertical */}
              <div className="absolute top-0 right-0 bg-[#556B2F] text-white text-[10px] font-medium px-2 py-1.5 rounded-bl-lg rotate-90 origin-top-right z-10">
                NEW
              </div>

              {/* Product Image */}
              <div className="relative mb-4 h-64 flex items-center justify-center bg-white rounded-t-lg overflow-hidden p-0">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover block group-hover:scale-105 transition-transform duration-300"
                />
                
                {/* Size Options - Hover дээр гарч ирнэ */}
                {product.sizes && product.sizes.length > 0 && (
                  <div className="absolute bottom-4 left-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-in-out">
                    {product.sizes.map((size, index) => (
                      <div
                        key={index}
                        className="bg-white border border-[#2c2c2c] px-2 py-1 text-xs font-medium text-[#2c2c2c] rounded hover:bg-[#2c2c2c] hover:text-white transition-colors duration-300 cursor-pointer"
                      >
                        {size}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Product Info */}
              <div className="px-4 pb-4 space-y-1">
                <h3 className="text-base font-medium text-[#2c2c2c] leading-tight">
                  {product.name}
                </h3>
                <p className="text-sm text-[#2c2c2c]">{product.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

