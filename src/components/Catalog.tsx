return (
    <section
      id="catalog"
      className="bg-[#1B1815] border-t border-[#2E2924] py-14 md:py-20"
    >
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <h2
              className="text-3xl sm:text-4xl font-semibold text-[#EFEAE2]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Каталог
            </h2>
            <p className="text-sm sm:text-base text-[#A89F94] mt-1">
              Оберіть об’єм на картці або натисніть на фото, щоб переглянути склад.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {FILTER_TABS.map((tab) => {
              const active = tab.id === activeCategory;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveCategory(tab.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer border ${
                    active
                      ? 'bg-[#D4882A] text-[#141210] border-[#D4882A]'
                      : 'bg-[#231F1B] text-[#A89F94] border-[#332D27] hover:border-[#D4882A] hover:text-[#EFEAE2]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="rounded-xl border border-[#332D27] bg-[#231F1B] p-8 text-center text-sm text-[#A89F94]">
            У цій категорії поки немає позицій.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={onAddToCart}
                onOpenDetails={setSelectedProduct}
              />
            ))}
          </div>
        )}
      </div>

      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={onAddToCart}
        />
      )}
    </section>
  );