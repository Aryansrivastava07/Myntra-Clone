import { useEffect, useState } from "react";
import { ProductSchema } from "../Types/ProductSchema";

const Sidebar = ({ data, showndata, setData }: any) => {
  let categoryData = [];
  const [filters, setFilters] = useState<{
    brand: string[],
    category: string[],
    price: string[],
    rating: string[]
  }>({
    brand: [],
    category: [],
    price: [],
    rating: []
  })

  const categories = Array.from(
    new Set(data.map((item: any) => item.category))
  );
  const brands = Array.from(
    new Set(data.map((item: any) => item.brand))
  );
  // function handleCatSelect(label: any) {
  //   let exist = filters.category.find((f: any) => f == label);
  //   if (exist) {
  //     setFilters((prev: any) => ({
  //       ...prev,
  //       category: [...filters.category.filter(b => b != label)]
  //     }))
  //   }
  //   setFilters((prev: any) => ({
  //     ...prev,
  //     category: [...filters.category, label as string]
  //   }))
  // }
  // function handleBrandSelect(label: string) {
  //   let exist = filters.brand.find((f: any) => f == label);
  //   if (exist) {
  //     setFilters((prev: any) => ({
  //       ...prev,
  //       brand: [...filters.brand.filter(b => b != label)]
  //     }))
  //   }
  //   setFilters((prev) => ({
  //     ...prev,
  //     brand: [...filters.brand, label as string]
  //   }))
  // }
  // function handlePriceSelect(label: any) {
  //   let exist = filters.price.find((f: any) => f == label);
  //   if (exist) {
  //     setFilters((prev: any) => ({
  //       ...prev,
  //       price: [...filters.price.filter(b => b != label)]
  //     }))
  //   }
  //   setFilters((prev) => ({
  //     ...prev,
  //     price: [...filters.price, label as string]
  //   }))
  // }
  // function handleCustomerSelect(label: any) {
  //   let exist = filters.rating.find((f: any) => f == label);
  //   if (exist) {
  //     setFilters((prev: any) => ({
  //       ...prev,
  //       rating: [...filters.rating.filter(b => b != label)]
  //     }))
  //   }
  //   setFilters((prev) => ({
  //     ...prev,
  //     rating: [...filters.rating, label as string]
  //   }))
  // }

  // useEffect(() => {
  //   const set = new Set();
  //   let newData = '';
  //   if (filters.category.length != 0) {
  //     setData(() => [...filters.category.map(f => (data.filter((d: any) => d.category == f))).flat()])
  //   }
  //   if (filters.brand.length != 0) {
  //     setData((prev: ProductSchema[]) => [...filters.brand.map(f => (data.filter((d: any) => d.brand == f))).flat()])
  //   }
  // }, [filters])
  function toggleFilter(
    key: "brand" | "category",
    value: string
  ) {
    setFilters(prev => {
      const exists = prev[key].includes(value);

      return {
        ...prev,
        [key]: exists
          ? prev[key].filter(v => v !== value)
          : [...prev[key], value]
      };
    });
  }

  useEffect(() => {
    let filtered = [...data];

    if (filters.category.length) {
      filtered = filtered.filter(item =>
        filters.category.includes(item.category)
      );
    }

    if (filters.brand.length) {
      filtered = filtered.filter(item =>
        filters.brand.includes(item.brand)
      );
    }

    if (filters.rating.length) {
      filtered = filtered.filter(item =>
        filters.rating.some(r => item.rating >= Number(r))
      );
    }

    if (filters.price.length) {
      filtered = filtered.filter(item =>
        filters.price.some(priceRange => {
          if (priceRange === "Below ₹499") return item.price < 499;
          if (priceRange === "₹500 - ₹999") return item.price >= 500 && item.price <= 999;
          if (priceRange === "₹1000 - ₹1499") return item.price >= 1000 && item.price <= 1499;
          if (priceRange === "₹1500 & Above") return item.price >= 1500;
          return true;
        })
      );
    }

    setData(filtered);
  }, [filters]);



  return (
    <div className="w-full shrink-0 border-r border-gray-200 px-4 py-3 sticky top-0 h-screen overflow-y-auto">
      <h2 className="text-[14px] font-bold text-[#282c3f] mb-4">
        FILTERS
      </h2>
      <FilterSection title="CATEGORIES">
        {categories.map((category: any) => (
          <Checkbox key={category} label={category} filters={filters} toggleFilter={toggleFilter} id={'category'} />
        ))}
      </FilterSection>
      <FilterSection title="BRAND">
        {brands.slice(0, 5).map((brand: any) => (
          <Checkbox key={brand} label={brand} filters={filters} toggleFilter={toggleFilter} id={'brand'} />
        ))}

        {brands.length > 5 && (
          <button className="text-[12px] text-[#ff3f6c] mt-2">
            + {brands.length - 5} more
          </button>
        )}
      </FilterSection>
      {/* <FilterSection title="PRICE">
        <Checkbox label="Below ₹499" handleSelect={handlePriceSelect} />
        <Checkbox label="₹500 - ₹999" handleSelect={handlePriceSelect} />
        <Checkbox label="₹1000 - ₹1499" handleSelect={handlePriceSelect} />
        <Checkbox label="₹1500 & Above" handleSelect={handlePriceSelect} />
      </FilterSection>
      <FilterSection title="CUSTOMER RATINGS">
        <Checkbox label="4★ & above" handleSelect={handleCustomerSelect} />
        <Checkbox label="3★ & above" handleSelect={handleCustomerSelect} />
        <Checkbox label="2★ & above" handleSelect={handleCustomerSelect} />
      </FilterSection> */}
    </div>
  );
};

const FilterSection = ({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) => {
  return (
    <div className="mb-5">
      <h3 className="text-[13px] font-bold text-[#282c3f] mb-2">
        {title}
      </h3>
      <div className="space-y-1">{children}</div>
    </div>
  );
};

const Checkbox = ({ label, filters, toggleFilter, id }: {
  label: string, filters: {
    brand: string[],
    category: string[],
    price: string[],
    rating: string[]
  }, toggleFilter: Function, id: string
}) => {
  return (
    <label className="flex items-center gap-2 text-[13px] text-[#282c3f] cursor-pointer">
      <input
        type="checkbox"
        checked={filters.category.includes(label)}
        className="accent-[#ff3f6c] h-4 w-4" onChange={() => toggleFilter("category", label)}
      />
      <span>{label}</span>
    </label>
  );
};

export default Sidebar;