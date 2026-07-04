public class ECommerceSearchTest {

    public static void main(String[] args) {

        Product[] products = {
                new Product(101, "Laptop", "Electronics"),
                new Product(102, "Mobile", "Electronics"),
                new Product(103, "Shoes", "Fashion"),
                new Product(104, "Watch", "Accessories"),
                new Product(105, "Headphones", "Electronics")
        };

        int searchId = 104;

        Product linearResult =
                SearchAlgorithms.linearSearch(products, searchId);

        if (linearResult != null) {
            System.out.println("Linear Search Found:");
            System.out.println(linearResult);
        }

        Product binaryResult =
                SearchAlgorithms.binarySearch(products, searchId);

        if (binaryResult != null) {
            System.out.println("\nBinary Search Found:");
            System.out.println(binaryResult);
        }
    }
}