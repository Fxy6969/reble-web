"use client";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { MdExpandMore } from "react-icons/md";
import { useState, useEffect } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { motion, AnimatePresence } from "motion/react";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
const defaultStyleFilter = "hover:font-medium transition-all cursor-pointer";
import { CiGrid2H } from "react-icons/ci";
import { IoGridOutline } from "react-icons/io5";
import { IoFilterSharp } from "react-icons/io5";
import { ProductCard, Product } from "@/components/ProductCard";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

export default function ProductPage() {
  const [openCategory, setOpenCategory] = useState(true);
  const [openPrice, setOpenPrice] = useState(true);
  const [openSystem, setOpenSystem] = useState(true);
  const [openWindows10, setOpenWindows10] = useState(false);
  const [openWindows11, setOpenWindows11] = useState(false);
  const [priceMin, setPriceMin] = useState(0);
  const [priceMax, setPriceMax] = useState(500);
  const [sortOption, setSortOption] = useState("Relevance");
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedSystem, setSelectedSystem] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [selectedWindows10, setSelectedWindows10] = useState(false);
  const [selectedWindows11, setSelectedWindows11] = useState(false);
  const [selectedAMD, setSelectedAMD] = useState(false);
  const [selectedIntel, setSelectedIntel] = useState(false);

  useEffect(() => {
    setProducts([
      {
        id: "1",
        name: "division",
        price: 6.99,
        image:
          "https://cdn.discordapp.com/attachments/1198711641789964410/1368878610278125679/image.png?ex=6819d30d&is=6818818d&hm=2630103943daa211031bc35c1fa7e44708b4dcfce8deca0c2e4e2e1aa82724dd&",
        description: "This is a test product for development.",
        subscriptionsCount: 4,
        tags: ["undetected", "external", "windows"],
        category: "Rust",
        systems: ["win10-amd", "win11-intel"],
      },
      {
        id: "2",
        name: "Matrix",
        price: 9.99,
        image:
          "https://cdn.discordapp.com/attachments/1198711641789964410/1368891841633845329/Rust-Internal.png?ex=6819df5f&is=68188ddf&hm=4f6494d86417f29424087782db82bbc8f26f194a3a5883c55119789fe464b2be&",
        description: "This is a test product for development.",
        subscriptionsCount: 6,
        tags: ["undetected", "internal", "windows"],
        category: "Rust",
        systems: ["win10-amd", "win11-intel"],
      },
      {
        id: "3",
        name: "Disconnect",
        price: 6.99,
        image:
          "https://cdn.discordapp.com/attachments/1198711641789964410/1368892380857634816/Rust-External.png?ex=6819dfe0&is=68188e60&hm=7b65ea18f77e9a9f4913c665ca20ee2441ad782ae12ab1a79fbbf1ffa6e5813b&",
        description: "This is a test product for development.",
        tags: ["updating", "internal", "windows"],
        category: "Rust",
        systems: ["win10-amd", "win11-intel"],
      },
      {
        id: "4",
        name: "Exception Spoofer",
        price: 3.99,
        image:
          "https://cdn.discordapp.com/attachments/1198711641789964410/1368898419904479373/3BA620FB-1C4B-446E-B3C6-915A1AFFFDD6.png?ex=6819e580&is=68189400&hm=9f3e5e90638a1bbf42a037b6665eac7d7a44673fe150f278c64b4daf2862bc5a&",
        description: "This is a test product for development.",
        tags: ["undetected", "internal", "windows"],
        category: "Spoofer",
        systems: ["win10-amd", "win11-intel"],
      },
      // Add more test products if you want
    ]);
  }, []);

  // Compute category counts
  const categoryCounts = products.reduce((acc, product) => {
    if (product.category) {
      acc[product.category] = (acc[product.category] || 0) + 1;
    }
    return acc;
  }, {} as Record<string, number>);

  const filteredProducts = products.filter((product) => {
    // Search filter
    if (
      search &&
      !(
        product.name.toLowerCase().includes(search.toLowerCase()) ||
        (product.description &&
          product.description.toLowerCase().includes(search.toLowerCase()))
      )
    )
      return false;
    // Category filter
    if (selectedCategory && product.category !== selectedCategory) return false;
    // Price filter
    if (product.price < priceMin || product.price > priceMax) return false;
    // System filter
    if (selectedWindows10 && !product.systems?.includes("win10")) return false;
    if (selectedWindows11 && !product.systems?.includes("win11")) return false;
    if (selectedAMD && !product.systems?.includes("amd")) return false;
    if (selectedIntel && !product.systems?.includes("intel")) return false;
    return true;
  });

  // Sort filtered products
  const sortedProducts = [...filteredProducts];
  if (sortOption === "Price: Low to High") {
    sortedProducts.sort((a, b) => a.price - b.price);
  } else if (sortOption === "Price: High to Low") {
    sortedProducts.sort((a, b) => b.price - a.price);
  } else if (sortOption === "Newest") {
    sortedProducts.sort((a, b) => b.id.localeCompare(a.id)); // Assuming id is incrementing or use a date field if available
  }

  console.log({
    products,
    filteredProducts,
    selectedCategory,
    selectedSystem,
    priceMin,
    priceMax,
  });

  // Add a clear filters function
  const clearFilters = () => {
    setSelectedCategory(null);
    setSelectedSystem(null);
    setPriceMin(0);
    setPriceMax(500);
    setSelectedWindows10(false);
    setSelectedWindows11(false);
    setSelectedAMD(false);
    setSelectedIntel(false);
  };

  return (
    <section className="relative mx-auto flex px-10 py-5">
      <div>
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Products</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <div className="mt-1">
          <span className="text-[21px]">
            Showing results for {filteredProducts.length} products
          </span>
          <div className="h-[1px] w-80 border mb-3 mt-3"></div>
        </div>

        <div className="w-80">
          <button
            className="flex items-center justify-between w-full py-2 font-medium"
            onClick={() => setOpenCategory((v) => !v)}
          >
            <span>Category</span>
            <MdExpandMore
              className={`transition-transform ${
                openCategory ? "rotate-180" : ""
              }`}
              size={22}
            />
          </button>
          <AnimatePresence initial={false}>
            {openCategory && (
              <motion.div
                key="category-content"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.25 }}
                style={{ overflow: "hidden" }}
              >
                <div className="pl-1 mt-2 flex flex-col gap-1">
                  <div className="text-xs text-muted-foreground mb-1">
                    Games
                  </div>
                  <ul className="flex text-[13px] flex-col gap-1 px-3">
                    <li
                      className={
                        defaultStyleFilter +
                        (selectedCategory === "Rust"
                          ? " font-bold text-white"
                          : "")
                      }
                      onClick={() => setSelectedCategory("Rust")}
                    >
                      Rust{" "}
                      <span className="opacity-40">
                        ({categoryCounts["Rust"] || 0})
                      </span>
                    </li>
                    <li
                      className={
                        defaultStyleFilter +
                        (selectedCategory === "Fortnite"
                          ? " font-bold text-white"
                          : "")
                      }
                      onClick={() => setSelectedCategory("Fortnite")}
                    >
                      Fortnite{" "}
                      <span className="opacity-40">
                        ({categoryCounts["Fortnite"] || 0})
                      </span>
                    </li>
                    <li
                      className={
                        defaultStyleFilter +
                        (selectedCategory === "Valorant"
                          ? " font-bold text-white"
                          : "")
                      }
                      onClick={() => setSelectedCategory("Valorant")}
                    >
                      Valorant{" "}
                      <span className="opacity-40">
                        ({categoryCounts["Valorant"] || 0})
                      </span>
                    </li>
                    <li
                      className={
                        defaultStyleFilter +
                        (selectedCategory === "Apex Legends"
                          ? " font-bold text-white"
                          : "")
                      }
                      onClick={() => setSelectedCategory("Apex Legends")}
                    >
                      Apex Legends{" "}
                      <span className="opacity-40">
                        ({categoryCounts["Apex Legends"] || 0})
                      </span>
                    </li>
                    <li
                      className={
                        defaultStyleFilter +
                        (selectedCategory === "Counter Strike 2"
                          ? " font-bold text-white"
                          : "")
                      }
                      onClick={() => setSelectedCategory("Counter Strike 2")}
                    >
                      Counter Strike 2{" "}
                      <span className="opacity-40">
                        ({categoryCounts["Counter Strike 2"] || 0})
                      </span>
                    </li>
                    <li
                      className={
                        defaultStyleFilter +
                        (selectedCategory === "Rainbow Six Siege"
                          ? " font-bold text-white"
                          : "")
                      }
                      onClick={() => setSelectedCategory("Rainbow Six Siege")}
                    >
                      Rainbow Six Siege{" "}
                      <span className="opacity-40">
                        ({categoryCounts["Rainbow Six Siege"] || 0})
                      </span>
                    </li>
                    <li
                      className={
                        defaultStyleFilter +
                        (selectedCategory === "Minecraft"
                          ? " font-bold text-white"
                          : "")
                      }
                      onClick={() => setSelectedCategory("Minecraft")}
                    >
                      Minecraft{" "}
                      <span className="opacity-40">
                        ({categoryCounts["Minecraft"] || 0})
                      </span>
                    </li>
                    <li
                      className={
                        defaultStyleFilter +
                        (selectedCategory === "Spoofer"
                          ? " font-bold text-white"
                          : "")
                      }
                      onClick={() => setSelectedCategory("Spoofer")}
                    >
                      Spoofer{" "}
                      <span className="opacity-40">
                        ({categoryCounts["Spoofer"] || 0})
                      </span>
                    </li>

                    <Button
                      onClick={clearFilters}
                      variant={"outline"}
                      className="cursor-pointer bg-[#232329] text-white border hover:bg-[#18181b] transition-colors"
                    >
                      Clear Filters
                    </Button>
                  </ul>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        {/* Price Filter */}
        <div className="w-80">
          <button
            className="flex items-center justify-between w-full py-2 font-medium"
            onClick={() => setOpenPrice((v) => !v)}
          >
            <span>Price</span>
            <MdExpandMore
              className={`transition-transform ${
                openPrice ? "rotate-180" : ""
              }`}
              size={22}
            />
          </button>
          <AnimatePresence initial={false}>
            {openPrice && (
              <motion.div
                key="price-content"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.25 }}
                style={{ overflow: "hidden" }}
              >
                <div className="mt-3 flex flex-col gap-2">
                  <span className="text-xs mb-1">
                    ${priceMin} - ${priceMax}
                  </span>
                  <div className="flex items-center gap-2">
                    <input
                      type="range"
                      min={0}
                      max={1000}
                      value={priceMin}
                      onChange={(e) => setPriceMin(Number(e.target.value))}
                      className="w-full accent-neutral-400"
                    />
                  </div>
                  <div className="flex justify-between text-xs mt-1">
                    <span>From</span>
                    <span>To</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <Input
                      type="text"
                      value={priceMin}
                      onChange={(e) => setPriceMin(Number(e.target.value))}
                      className="w-1/2 px-2 py-1 border border-neutral-700 bg-[#232329] text-white rounded text-xs"
                      placeholder="$100"
                    />
                    <Input
                      type="text"
                      value={priceMax}
                      onChange={(e) => setPriceMax(Number(e.target.value))}
                      className="w-1/2 px-2 py-1 border border-neutral-700 bg-[#232329] text-white rounded text-xs"
                      placeholder="$500"
                    />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        {/* System Filter */}
        <div className="w-80">
          <button
            className="flex items-center justify-between w-full py-2 font-medium"
            onClick={() => setOpenSystem((v) => !v)}
          >
            <span>System</span>
            <MdExpandMore
              className={`transition-transform ${
                openSystem ? "rotate-180" : ""
              }`}
              size={22}
            />
          </button>
          <AnimatePresence initial={false}>
            {openSystem && (
              <motion.div
                key="system-content"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.25 }}
                style={{ overflow: "hidden" }}
              >
                <div className="pl-1 mt-2 flex flex-col gap-1">
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={selectedWindows10}
                      onChange={() => setSelectedWindows10((v) => !v)}
                      className="accent-black"
                    />
                    <span className="text-sm">Windows 10</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={selectedWindows11}
                      onChange={() => setSelectedWindows11((v) => !v)}
                      className="accent-black"
                    />
                    <span className="text-sm">Windows 11</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={selectedAMD}
                      onChange={() => setSelectedAMD((v) => !v)}
                      className="accent-black"
                    />
                    <span className="text-sm">AMD</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={selectedIntel}
                      onChange={() => setSelectedIntel((v) => !v)}
                      className="accent-black"
                    />
                    <span className="text-sm">Intel</span>
                  </label>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
      {/* Main content area placeholder */}
      <div className="flex-1 py-5 px-7">
        {/* View and Sort Controls */}
        <div className="flex items-center gap-2 justify-between">
          <ToggleGroup
            type="single"
            defaultValue="grid"
            className="border bg-[#111111]"
          >
            <ToggleGroupItem value="grid">
              <IoGridOutline />
            </ToggleGroupItem>
            <ToggleGroupItem value="list">
              <CiGrid2H />
            </ToggleGroupItem>
          </ToggleGroup>

          <div className="relative w-full">
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search for Matrix in Rust"
              className="w-full placeholder:font-normal"
            />
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="text-[14px] text-nowrap text-white flex items-center gap-2 cursor-pointer hover:text-gray-300 transition-all">
                <IoFilterSharp />
                <span className="text-gray-400">Sort by</span>
                <span className="text-gray-400">:</span>
                <span className="text-white font-medium">{sortOption}</span>
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="text-white border bg-[#111111] ">
              <DropdownMenuItem onClick={() => setSortOption("Relevance")}>
                Relevance
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => setSortOption("Price: Low to High")}
              >
                Price: Low to High
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => setSortOption("Price: High to Low")}
              >
                Price: High to Low
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setSortOption("Newest")}>
                Newest
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        {/* Product results would go here */}
        {/* <div className="w-full h-[1px] border my-[10px]"></div> */}
        <AnimatePresence mode="popLayout">
          <div className="mt-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-3">
            {sortedProducts.map((product) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.3 }}
                layout
              >
                <ProductCard
                  product={product}
                  href={`/product/${product.id}`}
                />
              </motion.div>
            ))}
          </div>
        </AnimatePresence>
      </div>
    </section>
  );
}
