import Text "mo:core/Text";
import Iter "mo:core/Iter";
import Map "mo:core/Map";
import Order "mo:core/Order";

actor {
  type Product = {
    name : Text;
    price : Nat;
    category : Category;
    description : Text;
    featured : Bool;
  };

  module Product {
    public func compare(product1 : Product, product2 : Product) : Order.Order {
      Text.compare(product1.name, product2.name);
    };
  };

  type Category = {
    #watches;
    #fragrances;
    #shoes;
    #clothing;
    #accessories;
  };

  type ProductId = Nat;

  var productStore = Map.empty<ProductId, Product>();

  func addAllEntries(entries : Iter.Iter<(ProductId, Product)>) {
    entries.forEach(func((id, product)) { productStore.add(id, product) });
  };

  public query func getAllProducts() : async [Product] {
    productStore.values().toArray().sort();
  };

  public query func getProductsByCategory(category : Category) : async [Product] {
    productStore.values().filter(func(p) { p.category == category }).toArray().sort();
  };

  public query func getFeaturedProducts() : async [Product] {
    productStore.values().filter(func(p) { p.featured }).toArray().sort();
  };

  public query func getProductById(id : ProductId) : async Product {
    switch (productStore.get(id)) {
      case (null) { { name = ""; price = 0; category = #watches; description = ""; featured = false } };
      case (?product) { product };
    };
  };

  func seedData() {
    let products : [(ProductId, Product)] = [
      (1, { name = "Classic Watch"; price = 12999; category = #watches; description = "Elegant wristwatch for men and women."; featured = true }),
      (2, { name = "Luxury Perfume"; price = 5999; category = #fragrances; description = "Premium fragrance for all occasions."; featured = true }),
      (3, { name = "Running Shoes"; price = 8999; category = #shoes; description = "Comfortable shoes for daily wear."; featured = false }),
      (4, { name = "Designer Shirt"; price = 3499; category = #clothing; description = "Stylish shirt for formal events."; featured = false }),
      (5, { name = "Leather Wallet"; price = 1999; category = #accessories; description = "High-quality leather wallet."; featured = true }),
      (6, { name = "Chronograph Watch"; price = 25999; category = #watches; description = "Multi-functional wristwatch."; featured = true }),
      (7, { name = "Floral Perfume"; price = 4299; category = #fragrances; description = "Light and refreshing floral scent."; featured = false }),
      (8, { name = "Casual Sneakers"; price = 5499; category = #shoes; description = "Perfect shoes for everyday wear."; featured = true }),
      (9, { name = "Formal Trousers"; price = 3999; category = #clothing; description = "Premium trousers for office wear."; featured = false }),
      (10, { name = "Sunglasses"; price = 2999; category = #accessories; description = "Stylish sunglasses for men and women."; featured = true }),
    ];
    addAllEntries(products.values());
  };

  seedData();
};
