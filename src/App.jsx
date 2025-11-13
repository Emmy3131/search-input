import React, { useState, useEffect } from "react"
import { FaHome, FaSearch, FaArrowLeft } from "react-icons/fa";
import samsung2 from './assets/samsung2.avif'

function App() {
  const [showProduct, setShowProduct] = useState(false);
  const [searchProduct, setSearchProduct] = useState("")
  return (
    <div>
      <Header />
      <div>
        {!showProduct ? (
          <HeroSection setShowProduct={setShowProduct} setSearchProduct={setSearchProduct} />
        ) : (
          <ProductList setShowProduct={setShowProduct} searchProduct={searchProduct} />
        )}
      </div>
    </div>
  )
}
export default App

function Header() {
  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md">
      <header className="flex justify-between items-center p-4 bg-gray-200 shadow-md">
        <aside className="flex gap-2 items-center">
          <FaHome size={24} className="text-blue-900" />
          <h1 className="font-bold text-[20px] text-blue-700">EmmCore_Globals</h1>
        </aside>
        <aside>
          <ul className="flex space-x-4 text-gray-600">
            <li className="hover:text-blue-700 cursor-pointer font-bold">Contact</li>
            <li className="hover:text-blue-700 cursor-pointer font-bold">About</li>
            <li className="hover:text-blue-700 cursor-pointer font-bold">Help</li>
          </ul>
        </aside>
        <aside>
          <button className="bg-blue-700 text-gray-100 rounded-2xl p-2 cursor-pointer hover:bg-blue-900 transition-transform duration-300 ease-in-out">SignUp</button>
        </aside>
      </header>
    </div>
  )
}

function HeroSection({ setShowProduct, setSearchProduct }) {
  const massage = ["Welcome to EmmCore_Globals", "Find the best products here", "Enjoy your shopping experience"]
  const [index, setIndex] = useState(0);
  const [inputValue, setInputValue] = useState("");


  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % massage.length);
    }, 3000); // Change message every 3 seconds

    return () => clearInterval(interval); // Cleanup on unmount
  }, [massage.length]);

  const handleSearch = () => {
    if (inputValue.trim() === "") {
      alert("Please enter a product to search.");
      return;
    }
    setSearchProduct(inputValue);
    setShowProduct(true)
  }
  const handleExplore = () => {
    setSearchProduct(inputValue);
    setShowProduct(true)
  }

  return (
    <div className="h-dvh pt-[10px] mt-[70px]" style={{ background: `url(${samsung2})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
      <div className="h-64 flex max-w-6xl m-auto flex-col justify-center items-center bg-blue-600/50 rounded-lg p-6">
        <p className="text-white text-4xl md:text-6xl font-extrabold text-center drop-shadow-lg">{massage[index]}</p>
      </div>
      <div className="bg-white max-w-4xl m-auto mt-6 p-4 rounded-lg flex items-center gap-4 shadow-lg">
        <input className="w-4xl outline-0" placeholder="Search Your Product" type="search" value={inputValue} onChange={(e) => setInputValue(e.target.value)} />
        <FaSearch onClick={handleSearch} className="text-[20px] hover:text-blue-950 hover:scale-125 transition-transform duration-300 ease-in-out cursor-pointer" />
      </div>
      <div className="max-w-2xs m-auto mt-6 p-4 rounded-lg flex justify-center shadow-lg">
        <button onClick={handleExplore} className="bg-blue-700 text-gray-100 rounded-2xl p-2 cursor-pointer w-full hover:bg-blue-900 transition-transform duration-300 ease-in-out">
          Explore Products
        </button>
      </div>


    </div>


  )

}

function ProductList({ setShowProduct, searchProduct }) {
  const products = [
    {
      id: 1,
      name: 'Apple MacBook Pro',
      description: '16-inch, 16GB RAM, 512GB Storage',
      price: 2399.99,
      image: './src/assets/samsung3.avif',
    },
    {
      id: 2,
      name: 'Dell XPS 13',
      description: '13-inch, 8GB RAM, 256GB Storage',
      price: 999.99,
      image: './src/assets/samsung4.avif',
    },
    {
      id: 3,
      name: 'HP Spectre x360',
      description: '14-inch, 16GB RAM, 512GB Storage',
      price: 1299.99,
      image: './src/assets/photo-1.avif',
    },
    {
      id: 4,
      name: 'Lenovo ThinkPad X1 Carbon',
      description: '14-inch, 16GB RAM, 1TB Storage',
      price: 1499.99,
      image: './src/assets/samsung2.avif',
    },
    {
      id: 1,
      name: 'samsung Galaxy 10+',
      description: '16-inch, 16GB RAM, 512GB Storage',
      price: 2399.99,
      image: './src/assets/samsung3.avif',
    },
    {
      id: 2,
      name: 'samsung Galaxy j5',
      description: '13-inch, 8GB RAM, 256GB Storage',
      price: 999.99,
      image: './src/assets/samsung4.avif',
    },
    {
      id: 3,
      name: 'samsung Galaxy 8',
      description: '14-inch, 16GB RAM, 512GB Storage',
      price: 1299.99,
      image: './src/assets/photo-1.avif',
    },
    {
      id: 5,
      name: 'Asus ROG Zephyrus G14',
      description: '14-inch, 16GB RAM, 1TB Storage',
      price: 1599.99,
      image: './src/assets/samsung3.avif',
    },
    {
      id: 6,
      name: 'samsung Galaxy Book Pro',
      description: '13.5-inch, 8GB RAM, 256GB Storage',
      price: 999.99,
      image: './src/assets/samsung4.avif',
    },

  ]

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchProduct.toLowerCase()) ||
    product.description.toLowerCase().includes(searchProduct.toLowerCase())
  );

  return (
    <div className="mt-20">
      <div className="relative">
        <FaArrowLeft onClick={() => setShowProduct(false)} className="text-[25px] ml-3 mb-1 hover:text-blue-950 hover:scale-125 transition-transform duration-300 ease-in-out cursor-pointer absolute top-0 left-0" />
      </div>
      <div className="flex justify-center items-center">
        <h1 className="text-[30px] text-blue-500 font-bold">Product List </h1>
      </div>

      <div>
        {searchProduct.trim() === "" ? (
          <div className="flex justify-center items-center h-64">
            <p className="text-gray-500 text-xl">Please search a product to begin.</p>
          </div>
        ) : filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-6">
            {filteredProducts.map(product => (
              <div key={product.id} className="border rounded-lg p-4 shadow-lg hover:shadow-xl transition-shadow duration-300 ease-in-out">
                <img src={product.image} alt={product.name} className="w-full h-48 object-cover mb-4 rounded" />
                <h2 className="text-xl font-bold mb-2">{product.name}</h2>
                <p className="text-gray-600 mb-4">{product.description}</p>
                <p className="text-blue-700 font-semibold">${product.price.toFixed(2)}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex justify-center items-center h-64">
            <p className="text-gray-600 text-xl">No products found matching "{searchProduct}"</p>
          </div>
        )}
      </div>

    </div>
  )
}