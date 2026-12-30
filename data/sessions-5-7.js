window.JAVA_SESSIONS = window.JAVA_SESSIONS || [];

window.JAVA_SESSIONS.push(
  /* ===================== SESSION 5 ===================== */
  {
    id: 5,
    module: "Modul 2: Konsep OOP & Relasi Class",
    title: "Encapsulation and Package",
    shortTitle: "Package, Access Modifier & Encapsulation",
    readTime: "14 menit",
    summary: "Mengorganisasi kode dengan Built-in & User-defined Package, konsep Coupling & Cohesion, Access Modifier, serta melindungi data dengan Getter dan Setter.",
    sections: [
      {
        id: "package",
        title: "Package: Built-in vs User-defined",
        html: `
          <p><strong>Package</strong> di Java berfungsi seperti folder untuk mengelompokkan class yang saling berkaitan agar tidak terjadi bentrok nama (<em>name conflicts</em>) dan kode lebih rapi.</p>
          <ul>
            <li><strong>Built-in Packages (Java API):</strong> <code>java.util</code> (ArrayList, HashMap, Scanner), <code>java.lang</code> (String, Math, System — otomatis di-import), <code>java.io</code> (File, BufferedReader), <code>java.sql</code> (Connection, ResultSet).</li>
            <li><strong>User-defined Packages:</strong> Package buatan developer sendiri (misal <code>Models</code>, <code>Utils.Display</code>, <code>Utils.DataManagement</code>).</li>
          </ul>
          <div class="callout tip">
            <div class="callout-title">Loose Coupling & High Cohesion</div>
            <p><strong>Coupling</strong> adalah tingkat ketergantungan antar modul, sedangkan <strong>Cohesion</strong> adalah seberapa erat elemen di dalam satu modul saling berkaitan. Pengelompokan package yang baik membantu mencapai <em>loose coupling</em> (ketergantungan rendah) dan <em>high cohesion</em> (fokus tinggi).</p>
          </div>
        `,
        code: {
          filename: "Utils/BookManagement.java",
          content: `package Utils;

import Models.Book;        // Import class dari package berbeda
import java.util.HashMap;  // Import class built-in

public class BookManagement {
    public static void addBook(HashMap<Integer, Book> books, String title, int year, String author) {
        int nextId = books.isEmpty() ? 1 : books.size() + 1;
        books.put(nextId, new Book(nextId, title, year, author));
    }

    public static Book getBook(HashMap<Integer, Book> books, int bookId) {
        return books.get(bookId);
    }

    public static void deleteBook(HashMap<Integer, Book> books, int bookId) {
        books.remove(bookId);
    }
}`
        }
      },
      {
        id: "encapsulation-access",
        title: "Encapsulation & Access Modifier",
        html: `
          <p><strong>Encapsulation</strong> membungkus data dan method dalam satu unit (class) sekaligus menyembunyikan detail sensitif agar tidak dimodifikasi sembarangan dari luar. Mekanisme ini diatur oleh 4 level <strong>Access Modifier</strong>:</p>
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Access Modifier</th><th>Same Class</th><th>Same Package</th><th>Subclass (beda package)</th><th>Other Packages</th></tr>
              </thead>
              <tbody>
                <tr><td><code>public</code></td><td>Ya</td><td>Ya</td><td>Ya</td><td>Ya</td></tr>
                <tr><td><code>protected</code></td><td>Ya</td><td>Ya</td><td>Ya</td><td>Tidak</td></tr>
                <tr><td><em>default</em> (tanpa modifier)</td><td>Ya</td><td>Ya</td><td>Tidak</td><td>Tidak</td></tr>
                <tr><td><code>private</code></td><td>Ya</td><td>Tidak</td><td>Tidak</td><td>Tidak</td></tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        id: "getter-setter",
        title: "Getter dan Setter",
        html: `
          <p>Atribut sensitif (seperti <code>id</code>, <code>email</code>, atau <code>saldo</code>) sebaiknya dideklarasikan sebagai <code>private</code>. Untuk membaca dan mengubah nilainya secara terkontrol, sediakan method publik <strong>Getter</strong> (<code>getX()</code>) dan <strong>Setter</strong> (<code>setX()</code>).</p>
        `,
        code: {
          filename: "Person.java",
          content: `public class Person {
    private String name;
    private String email;

    // Getter
    public String getName() {
        return name;
    }

    // Setter dengan validasi
    public void setName(String newName) {
        if (newName != null && !newName.isBlank()) {
            this.name = newName;
        }
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        if (email != null && email.contains("@")) {
            this.email = email;
        }
    }
}`
        }
      }
    ],
    exercise: {
      title: "Studi Kasus Sesi 5: Library Management (Subpackage & Encapsulation)",
      description: `Organisasikan project perpustakaan ke dalam package <code>Models</code> (Book, User, Order), <code>Utils.DataManagement</code> (BookManagement, UserManagement, OrderManagement), dan <code>Utils.Display</code> (DisplayBook, DisplayUser, DisplayOrder). Ubah atribut <code>id</code> dan <code>email</code> pada <code>User</code> menjadi <code>private</code> lalu akses melalui Getter & Setter.`,
      solutionFilename: "Models/User.java",
      solutionCode: `package Models;

public class User {
    private int id;
    private String email;
    public String name;
    public String username;

    public User(int id, String name, String email, String username) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.username = username;
    }

    public int getId() { return id; }
    public void setId(int id) { this.id = id; }

    public String getEmail() { return email; }
    public void setEmail(String email) {
        if (email.contains("@")) this.email = email;
    }
}`
    },
    quiz: [
      {
        q: "Access modifier mana yang mengizinkan akses dari class di package yang sama DAN subclass di package berbeda, tetapi menolak class non-subclass di package lain?",
        options: ["private", "default (package-private)", "protected", "public"],
        answer: 2,
        explanation: "protected dapat diakses oleh class yang sama, package yang sama, serta subclass meskipun berada di package yang berbeda."
      },
      {
        q: "Mengapa kita menggunakan private field dengan public getter/setter dibanding membuat semua field public?",
        options: [
          "Agar program berjalan 10x lebih cepat",
          "Agar bisa menambahkan validasi dan mencegah modifikasi data sembarangan",
          "Karena Java melarang field public",
          "Supaya tidak perlu membuat constructor"
        ],
        answer: 1,
        explanation: "Encapsulation melindungi integritas data dan memberi kendali penuh (validasi, read-only, logging) saat data diakses atau diubah."
      }
    ]
  },

  /* ===================== SESSION 6 ===================== */
  {
    id: 6,
    module: "Modul 2: Konsep OOP & Relasi Class",
    title: "Class Relationship",
    shortTitle: "Association, Aggregation & Composition",
    readTime: "13 menit",
    summary: "Memahami bagaimana antar class saling berhubungan di OOP: Association & Multiplicity, Aggregation (Has-A independen), dan Composition (Part-Of dependen).",
    sections: [
      {
        id: "association",
        title: "Association & Multiplicity",
        html: `
          <p><strong>Association</strong> adalah relasi biner umum yang menggambarkan aktivitas antara dua class (digambarkan dengan garis lurus di UML). Contoh: <code>Student</code> mengambil <code>Course</code>, dan <code>Faculty</code> mengajar <code>Course</code>.</p>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Multiplicity</th><th>Arti (Cardinality)</th></tr></thead>
              <tbody>
                <tr><td><code>0..1</code></td><td>Boleh kosong atau tepat 1 instance</td></tr>
                <tr><td><code>1..1</code> atau <code>1</code></td><td>Tepat 1 instance</td></tr>
                <tr><td><code>0..*</code> atau <code>*</code></td><td>Nol atau lebih instance</td></tr>
                <tr><td><code>1..*</code></td><td>Minimal 1 instance</td></tr>
                <tr><td><code>5..60</code></td><td>Minimal 5 dan maksimal 60 instance</td></tr>
              </tbody>
            </table>
          </div>
          <p>Di kode Java, association diimplementasikan dengan menyimpan referensi class lain sebagai data field (misal <code>private Course[] courseList;</code> di dalam <code>Student</code>).</p>
        `
      },
      {
        id: "aggregation-vs-composition",
        title: "Aggregation vs Composition",
        html: `
          <p>Keduanya adalah bentuk khusus dari Association yang memodelkan relasi kepemilikan (<em>Has-A</em>), tetapi berbeda pada <strong>ketergantungan siklus hidup (lifecycle)</strong> objeknya:</p>
          <div class="diagram-box">
            <div class="uml-grid">
              <div class="uml-box">
                <div class="uml-head">Aggregation (Diamond Kosong ◇)</div>
                <div class="uml-body">Relasi: <strong>Has-A (Lemah / Independen)</strong></div>
                <div class="uml-body">Objek anak dibuat di LUAR dan dikirim lewat constructor. Jika induk dihapus, anak tetap bisa hidup.</div>
                <div class="uml-body">Contoh: <code>Book</code> ◇— <code>Author</code>, <code>RentalCompany</code> ◇— <code>Car</code></div>
              </div>
              <div class="uml-box">
                <div class="uml-head">Composition (Diamond Penuh ◆)</div>
                <div class="uml-body">Relasi: <strong>Part-Of (Kuat / Dependen)</strong></div>
                <div class="uml-body">Objek anak dibuat di DALAM constructor induk. Jika induk dihancurkan, anak ikut musnah.</div>
                <div class="uml-body">Contoh: <code>Person</code> ◆— <code>Job</code>, <code>Car</code> ◆— <code>Engine</code></div>
              </div>
            </div>
          </div>
        `,
        code: {
          filename: "AggregationAndComposition.java",
          content: `// === AGGREGATION: Author bisa hidup tanpa Book ===
class Author {
    String name;
    public Author(String name) { this.name = name; }
}

class Book {
    String title;
    Author author; // Diterima dari luar (independen)

    public Book(String title, Author author) {
        this.title = title;
        this.author = author;
    }
}

// === COMPOSITION: Engine dibuat & mati bersama Car ===
class Engine {
    String fuelType;
    public Engine(String fuelType) { this.fuelType = fuelType; }
}

class Car {
    String model;
    private final Engine engine; // Bagian tak terpisahkan

    public Car(String model, String fuelType) {
        this.model = model;
        this.engine = new Engine(fuelType); // Diinstansiasi di dalam constructor!
    }
}`
        }
      }
    ],
    exercise: {
      title: "Studi Kasus Sesi 6: Car Rent System",
      description: `Buat 4 class: <code>Customer</code>, <code>Car</code>, <code>Engine</code>, dan <code>RentalCompany</code>. Identifikasi relasinya: Customer &harr; Car (<strong>Association</strong>), RentalCompany &harr; Car (<strong>Aggregation</strong> — jika perusahaan tutup, mobil bisa dipindah ke perusahaan lain), Car &harr; Engine (<strong>Composition</strong> — mesin dibuat bersama mobil). Simulasikan LocalRent punya 4 mobil, Jojo menyewa lalu mengembalikan 1 mobil bermesin gasoline, lalu LocalRent tutup dan semua mobil dipindah ke LocalRent2.`,
      solutionFilename: "CarRentSimulation.java",
      solutionCode: `import java.util.ArrayList;

class Engine {
    String type;
    public Engine(String type) { this.type = type; }
}

class Car {
    String name;
    private final Engine engine; // Composition
    boolean isRented = false;

    public Car(String name, String engineType) {
        this.name = name;
        this.engine = new Engine(engineType);
    }
    public String getEngineType() { return engine.type; }
}

class Customer {
    String name;
    public Customer(String name) { this.name = name; }

    // Association
    public void rentCar(Car car) {
        if (!car.isRented) {
            car.isRented = true;
            System.out.println(name + " rented " + car.name + " (" + car.getEngineType() + ")");
        }
    }
    public void returnCar(Car car) {
        car.isRented = false;
        System.out.println(name + " returned " + car.name);
    }
}

class RentalCompany {
    String name;
    ArrayList<Car> cars = new ArrayList<>(); // Aggregation

    public RentalCompany(String name) { this.name = name; }
    public void addCar(Car c) { cars.add(c); }
    public void transferAllCarsTo(RentalCompany target) {
        target.cars.addAll(this.cars);
        this.cars.clear();
        System.out.println("All cars transferred from " + this.name + " to " + target.name);
    }
}

public class CarRentSimulation {
    public static void main(String[] args) {
        RentalCompany localRent = new RentalCompany("LocalRent");
        Car c1 = new Car("Avanza", "Gasoline");
        localRent.addCar(c1);
        localRent.addCar(new Car("Brio", "Gasoline"));
        localRent.addCar(new Car("Innova", "Diesel"));
        localRent.addCar(new Car("Ioniq 5", "Electric"));

        Customer jojo = new Customer("Jojo");
        jojo.rentCar(c1);
        jojo.returnCar(c1);

        RentalCompany localRent2 = new RentalCompany("LocalRent2");
        localRent.transferAllCarsTo(localRent2);
        System.out.println("LocalRent2 total cars: " + localRent2.cars.size());
    }
}`
    },
    quiz: [
      {
        q: "Jika objek Universitas dihapus tetapi objek Mahasiswa masih tetap ada secara independen, relasi ini disebut...",
        options: ["Composition", "Aggregation", "Inheritance", "Encapsulation"],
        answer: 1,
        explanation: "Aggregation memodelkan kepemilikan lemah (Has-A) di mana objek bagian tetap bisa eksis tanpa objek pemiliknya."
      },
      {
        q: "Ciri khas implementasi Composition pada kode Java adalah...",
        options: [
          "Objek bagian diinstansiasi di dalam constructor class pemilik",
          "Menggunakan keyword extends",
          "Semua field harus static",
          "Objek bagian dikirim lewat parameter main()"
        ],
        answer: 0,
        explanation: "Pada Composition, class induk bertanggung jawab penuh membuat (new) objek bagian di dalam constructor-nya."
      }
    ]
  },

  /* ===================== SESSION 7 ===================== */
  {
    id: 7,
    module: "Modul 2: Konsep OOP & Relasi Class",
    title: "Review I — Binus Plant Collections",
    shortTitle: "Review I: Proyek Plant Collections",
    readTime: "10 menit",
    summary: "Rangkuman Sesi 1–6 dalam satu proyek utuh: menggabungkan validasi input, try-catch, String methods, ArrayList, dan OOP Encapsulation.",
    sections: [
      {
        id: "rangkuman-uts",
        title: "Checklist Konsep Sesi 1–6",
        html: `
          <p>Sebelum masuk ke OOP lanjutan (Inheritance & Polymorphism), pastikan kamu sudah nyaman dengan 6 fondasi berikut:</p>
          <ul>
            <li><strong>Sesi 1:</strong> Tipe data primitif, <code>Scanner</code>, <code>if/switch/loop</code>, <code>try-catch</code>.</li>
            <li><strong>Sesi 2:</strong> Wrapper class (<code>Integer.parseInt</code>), String methods (<code>endsWith</code>, <code>equalsIgnoreCase</code>, <code>length</code>), Array.</li>
            <li><strong>Sesi 3:</strong> <code>ArrayList</code>, <code>HashSet</code>, <code>HashMap</code>.</li>
            <li><strong>Sesi 4:</strong> Class, Object, Constructor, Method, <code>static</code>, <code>record</code>.</li>
            <li><strong>Sesi 5:</strong> Package, <code>private</code>/<code>protected</code>/<code>public</code>, Getter & Setter.</li>
            <li><strong>Sesi 6:</strong> Association, Aggregation, Composition.</li>
          </ul>
        `
      },
      {
        id: "spesifikasi-proyek",
        title: "Spesifikasi Proyek: Binus Plant Collections",
        html: `
          <p>Buat aplikasi console manajemen tanaman dengan menu:</p>
          <ol>
            <li><strong>View Plants:</strong> Filter berdasarkan <code>All</code> / <code>Tree</code> / <code>Flower</code> / <code>Houseplant</code> (<em>case-insensitive</em>). Jika kosong tampilkan <code>"No plants!"</code>.</li>
            <li><strong>Insert Plant:</strong> Validasi Type harus tepat <code>Tree</code>, <code>Flower</code>, atau <code>Houseplant</code> (<em>case-sensitive</em>); Scientific Name 5–30 karakter; Name harus diakhiri dengan Type-nya (misal <code>"Rose Flower"</code>); Growth Time integer 1–10 hari (pakai <code>try-catch</code>).</li>
            <li><strong>Delete Plant:</strong> Tampilkan semua tanaman bernomor urut (1..N), pilih indeks untuk dihapus.</li>
            <li><strong>Water Plants:</strong> Kurangi growth time semua tanaman sebanyak 1 hari. Jika &le; 0, status menjadi <code>mature</code>.</li>
            <li><strong>Exit:</strong> Keluar dari program.</li>
          </ol>
        `
      }
    ],
    exercise: {
      title: "Implementasi Lengkap: Binus Plant Collections",
      description: `Cobalah buat sendiri terlebih dahulu di IDE kamu, lalu bandingkan dengan solusi bersih berbasis Encapsulation di bawah ini.`,
      solutionFilename: "BinusPlantCollections.java",
      solutionCode: `import java.util.ArrayList;
import java.util.Scanner;

class Plant {
    private String type;
    private String name;
    private String scientificName;
    private int growthTime;

    public Plant(String type, String name, String scientificName, int growthTime) {
        this.type = type;
        this.name = name;
        this.scientificName = scientificName;
        this.growthTime = growthTime;
    }

    public String getType() { return type; }
    public void water() {
        if (growthTime > 0) growthTime--;
    }

    public String getInfo() {
        String status = (growthTime <= 0) ? "mature" : "mature in " + growthTime + " day(s)";
        return String.format("%s - %s - %s - %s", type, name, scientificName, status);
    }
}

public class BinusPlantCollections {
    static Scanner sc = new Scanner(System.in);
    static ArrayList<Plant> plants = new ArrayList<>();

    public static void main(String[] args) {
        while (true) {
            System.out.println("\\n--Binus Plant Collections--");
            System.out.println("1. View Plants\\n2. Insert Plant\\n3. Delete Plant\\n4. Water Plants\\n5. Exit");
            int choice = readInt(">> ");

            switch (choice) {
                case 1 -> viewPlants();
                case 2 -> insertPlant();
                case 3 -> deletePlant();
                case 4 -> waterPlants();
                case 5 -> { System.out.println("Goodbye!"); return; }
                default -> System.out.println("Invalid menu!");
            }
        }
    }

    static int readInt(String prompt) {
        while (true) {
            try {
                System.out.print(prompt);
                return Integer.parseInt(sc.nextLine().trim());
            } catch (NumberFormatException e) {
                System.out.println("Input must be a valid number!");
            }
        }
    }

    static void viewPlants() {
        String filter;
        while (true) {
            System.out.print("Choose type (All/Flower/Tree/Houseplant): ");
            filter = sc.nextLine().trim();
            if (filter.equalsIgnoreCase("All") || filter.equalsIgnoreCase("Flower")
                || filter.equalsIgnoreCase("Tree") || filter.equalsIgnoreCase("Houseplant")) break;
        }
        int num = 0;
        for (Plant p : plants) {
            if (filter.equalsIgnoreCase("All") || p.getType().equalsIgnoreCase(filter)) {
                System.out.printf("%02d. %s%n", ++num, p.getInfo());
            }
        }
        if (num == 0) System.out.println("No plants!");
    }

    static void insertPlant() {
        String type;
        while (true) {
            System.out.print("Type (Flower/Tree/Houseplant): ");
            type = sc.nextLine().trim();
            if (type.equals("Flower") || type.equals("Tree") || type.equals("Houseplant")) break;
        }
        String sciName;
        while (true) {
            System.out.print("Scientific name (5-30 characters): ");
            sciName = sc.nextLine().trim();
            if (sciName.length() >= 5 && sciName.length() <= 30) break;
        }
        String name;
        while (true) {
            System.out.print("Name (end with " + type + "): ");
            name = sc.nextLine().trim();
            if (name.endsWith(type) && name.length() > type.length()) break;
        }
        int days;
        while (true) {
            days = readInt("Growth time (1-10 day(s)): ");
            if (days >= 1 && days <= 10) break;
        }
        plants.add(new Plant(type, name, sciName, days));
        System.out.println("Plant is successfully inserted!");
    }

    static void deletePlant() {
        if (plants.isEmpty()) { System.out.println("No plants!"); return; }
        for (int i = 0; i < plants.size(); i++) {
            System.out.printf("%02d. %s%n", i + 1, plants.get(i).getInfo());
        }
        int idx;
        while (true) {
            idx = readInt("Choose plant to delete (1-" + plants.size() + "): ");
            if (idx >= 1 && idx <= plants.size()) break;
        }
        plants.remove(idx - 1);
        System.out.println("Plant is removed successfully!");
    }

    static void waterPlants() {
        if (plants.isEmpty()) { System.out.println("No plants!"); return; }
        for (Plant p : plants) p.water();
        System.out.println("All plants have been watered!");
    }
}`
    },
    quiz: [
      {
        q: "Method String mana yang paling tepat untuk mengecek apakah nama tanaman diakhiri dengan tipenya (misal \"Rose Flower\" diakhiri \"Flower\")?",
        options: ["name.contains(type)", "name.endsWith(type)", "name.startsWith(type)", "name.equals(type)"],
        answer: 1,
        explanation: "endsWith(suffix) mengembalikan true jika string berakhir persis dengan suffix yang diberikan (case-sensitive)."
      }
    ]
  }
);
