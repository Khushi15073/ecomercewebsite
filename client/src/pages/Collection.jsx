import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import TItle from "../components/Title";
import ProductItems from "../components/ProductItems";

const Collection = () => {
  const { products, search, shoWSearch } = useContext(ShopContext);
  const [showFilter, setShowFilter] = useState([]);
  const [filterProducts, setFilterProducts] = useState([]);
  const [debouncedSearch, setDebouncedSearch] = useState(search);
  const [sortType, setSortType] = useState("Relevent");


  const [category, setCategory] = useState([]);

  const toggleCategory = (e) => {
    if (category.includes(e.target.value)) {
      setCategory((prev) => prev.filter((item) => item !== e.target.value));
    } else {
      setCategory((prev) => [...prev, e.target.value]);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      console.log("Debounced value:", search);
      setDebouncedSearch(search);
    }, 400);

    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    setFilterProducts(products);
  }, [products]);

  const applyFilter = () => {
    let productCopy = products.slice();
    if (shoWSearch && debouncedSearch) {
      productCopy = productCopy.filter((item) =>
        item.title.toLowerCase().includes(debouncedSearch.toLowerCase()),
      );
    }

    if (category.length > 0) {
      productCopy = productCopy.filter((item) =>
        category.includes(item.category),
      );
    }
    setFilterProducts(productCopy);
  };



  const sortProduct = () => {
    let fpCopy = filterProducts.slice();

    switch (sortType) {
      case "Low-high" :
        setFilterProducts(fpCopy.sort((a,b)=> (a.price - b.price)))
        break;
        case "high-low" :
        setFilterProducts(fpCopy.sort((a,b)=> (b.price - a.price)))
        break;  

     default:

     applyFilter();
     break
    }


  }
  useEffect(() => {
    applyFilter();
  }, [category, debouncedSearch, shoWSearch]);



  useEffect(()=> {
    sortProduct()
  },[sortType])
  return (
    <div className="flex flex-col sm:flex-row gap-1 sm::gap-10 pt-10 border-t">
      {/* left */}
      <div className="min-w-60">
        <p className="my-2 text-xl flex items-center cursor-pointer gap-2">
          Filters
        </p>
        <div
          className={`border border-gray-300 pl-5 py-3 mt-6 ${showFilter ? "" : "hiden"}`}
        >
          <p className="mb-3 text-sm font-medium">category</p>
          <div className="flwx flex-col gap-2 text-sm font-light text-gray-700 ">
            <p className="flex gap-2">
              <input
                className="w-3"
                type="checkbox"
                value={"beauty"}
                onChange={toggleCategory}
              />{" "}
              Beauty
            </p>
            <p className="flex gap-2">
              <input
                className="w-3"
                type="checkbox"
                value={"furniture"}
                onChange={toggleCategory}
              />{" "}
              furniture
            </p>
            <p className="flex gap-2">
              <input
                className="w-3"
                type="checkbox"
                value={"fragrances"}
                onChange={toggleCategory}
              />{" "}
              fragnance
            </p>
          </div>
        </div>
      </div>
      {/* right */}
      <div className="flex-1">
        <div className="flex justify-between text-base sm:text-2xl mb-4">
          <TItle text1={"ALL"} text2={"COLLECTIONS"} />
          <select onChange={(e)=>setSortType(e.target.value)} className="boarder-2 border-gray-300 text-sm px-2">
            <option value="Relevent">sort by:Relavent</option>
            <option value="Low-high">sort by:Low-high</option>
            <option value="high-low">sort by:high-low</option>
          </select>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 gap-y-6">
          {filterProducts.map((item) => (
            <ProductItems key={item._id} product={item} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Collection;
