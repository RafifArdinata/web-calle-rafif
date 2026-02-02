import React from "react";

const products = [
  {
    card: 1,
    name: "T-Shirt Calle Boxy",
    price: "Rp 349.000",
    image: "https://p16-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/54cb89e83089475c80d44ccd434dbd42~tplv-aphluv4xwc-resize-webp:800:800.webp?dr=15584&t=555f072d&ps=933b5bde&shp=6ce186a1&shcp=e1be8f53&idc=my2&from=1826719393",
  },
  {
    card: 2,
    name: "Jacket Calle X SVG",
    price: "Rp 2.500.000",
    image: "https://savageworldwide.com.my/cdn/shop/files/Artboard116.png?v=1765281526&width=1445",
  },
  {
    card: 3,
    name: "Jubah Calle ",
    price: "Rp 1.200.000",
    image: "https://down-id.img.susercontent.com/file/id-11134207-7rbkc-mafqsx2a7k0u2e",
  },
  {
    card: 4,
    name: "Calle Waffle Essential Black",
    price: "Rp 500.000",
    image: "https://d2kchovjbwl1tk.cloudfront.net/vendor/9549/product/1_1766379111903_resized512-jpg.webp",
  },
];

export default function Catalog() {
  return (
    <div className="min-h-screen bg-gray-50 px-6 py-16">
      <div className="max-w-6xl mx-auto">
        
        <h1 className="text-3xl font-bold text-center mb-10">
          Catalog Pakaian
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {products.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl shadow hover:shadow-lg transition"
            >
              <img
                src={item.image}
                alt={item.name}
                className="rounded-t-2xl w-full h-64 object-cover"
              />

              <div className="p-4">
                <h2 className="font-semibold text-lg mb-1">
                  {item.name}
                </h2>
                <p className="text-gray-600 mb-3">
                  {item.price}
                </p>

                <button className="w-full py-2 rounded-xl bg-black text-white hover:bg-gray-800 transition">
                  Beli Sekarang
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}