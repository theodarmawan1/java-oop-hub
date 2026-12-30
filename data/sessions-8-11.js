window.JAVA_SESSIONS = window.JAVA_SESSIONS || [];

window.JAVA_SESSIONS.push(
  /* ===================== SESSION 8 ===================== */
  {
    id: 8,
    module: "Modul 3: OOP Lanjutan & Generics",
    title: "Inheritance",
    shortTitle: "Inheritance, super, this & instanceof",
    readTime: "14 menit",
    summary: "Pewarisan sifat antar class menggunakan extends, hierarki Superclass & Subclass, penggunaan keyword super dan this, serta pengecekan tipe objek dengan instanceof.",
    sections: [
      {
        id: "konsep-inheritance",
        title: "Superclass & Subclass (extends)",
        html: `
          <p><strong>Inheritance (Pewarisan)</strong> memungkinkan sebuah class baru (<strong>Subclass / Child Class</strong>) mewarisi atribut dan method dari class yang sudah ada (<strong>Superclass / Parent Class</strong>) menggunakan keyword <code>extends</code>.</p>
          <ul>
            <li>Subclass mewarisi semua member <code>public</code> dan <code>protected</code> dari superclass (serta <em>package-private</em> jika berada di package yang sama).</li>
            <li><strong>Constructor tidak diwariskan</strong>, tetapi constructor subclass wajib memanggil constructor superclass.</li>
            <li>Java hanya mendukung <strong>Single Inheritance</strong> untuk class (satu class hanya boleh meng-<code>extends</code> satu parent class).</li>
            <li>Semua class di Java secara implisit mewarisi class akar <code>java.lang.Object</code>.</li>
          </ul>
          <div class="diagram-box">
            <div class="flow-row">
              <div class="flow-node highlight">BlockShaped (Superclass)<small>side1, side2 | area()</small></div>
            </div>
            <div class="flow-row" style="margin-top:10px;">
              <div class="flow-node">Square extends BlockShaped<small>circumference() = 4 * side</small></div>
              <div class="flow-node">Rectangle extends BlockShaped<small>circumference() = 2*s1 + 2*s2</small></div>
            </div>
            <div class="diagram-caption">Hierarki pewarisan: Square dan Rectangle mewarisi method area() dari BlockShaped</div>
          </div>
        `,
        code: {
          filename: "BlockShapedDemo.java",
          content: `public class BlockShaped {
    double side1, side2;

    public BlockShaped(double side1, double side2) {
        this.side1 = side1;
        this.side2 = side2;
    }

    public double area() {
        return this.side1 * this.side2;
    }
}

public class Square extends BlockShaped {
    public Square(double side) {
        super(side, side); // Memanggil constructor superclass
    }

    public double circumference() {
        return 4 * this.side1;
    }
}

public class Rectangle extends BlockShaped {
    public Rectangle(double side1, double side2) {
        super(side1, side2);
    }

    public double circumference() {
        return 2 * this.side1 + 2 * this.side2;
    }
}`
        }
      },
      {
        id: "this-super-instanceof",
        title: "Keyword this, super, dan Operator instanceof",
        html: `
          <p><code>this</code> merujuk ke objek saat ini (subclass), sedangkan <code>super</code> merujuk ke superclass—baik untuk memanggil constructor parent (<code>super(...)</code>) maupun memanggil method parent yang sudah di-override (<code>super.speak()</code>).</p>
          <p>Sementara operator <code>instanceof</code> mengembalikan <code>true</code> jika suatu objek merupakan instance dari class tertentu, subclass-nya, atau interface yang diimplementasikannya.</p>
        `,
        code: {
          filename: "AnimalInheritance.java",
          content: `class Animal {
    public void speak() {
        System.out.println("Animal is speaking");
    }
}

class Cat extends Animal {
    @Override
    public void speak() {
        System.out.println("Meow!");
    }

    public void meowing() {
        super.speak(); // Memanggil milik Animal
        this.speak();  // Memanggil milik Cat sendiri
    }
}

// Pengecekan instanceof:
Cat c = new Cat();
System.out.println(c instanceof Cat);    // true
System.out.println(c instanceof Animal); // true (subclass juga dianggap instance superclass)`,
          output: `Animal is speaking
Meow!
true
true`
        }
      }
    ],
    exercise: {
      title: "Studi Kasus Sesi 8: Beverages Shop",
      description: `Buat parent class <code>Beverage</code> (atribut: <code>name</code>, <code>price</code>) dan 3 child class: <code>Coffee</code> (+ <code>beanType</code>), <code>Tea</code> (+ <code>teaType</code>), serta <code>Juice</code> (+ <code>fruit</code>). Buat menu untuk insert, delete, dan view semua minuman.`,
      solutionFilename: "BeveragesShop.java",
      solutionCode: `import java.util.ArrayList;

class Beverage {
    protected String name;
    protected double price;

    public Beverage(String name, double price) {
        this.name = name;
        this.price = price;
    }
    public String getDetail() {
        return name + " - Rp" + price;
    }
}

class Coffee extends Beverage {
    private String beanType;
    public Coffee(String name, double price, String beanType) {
        super(name, price);
        this.beanType = beanType;
    }
    @Override
    public String getDetail() {
        return "[Coffee] " + super.getDetail() + " | Bean: " + beanType;
    }
}

class Tea extends Beverage {
    private String teaType;
    public Tea(String name, double price, String teaType) {
        super(name, price);
        this.teaType = teaType;
    }
    @Override
    public String getDetail() {
        return "[Tea] " + super.getDetail() + " | Type: " + teaType;
    }
}

class Juice extends Beverage {
    private String fruit;
    public Juice(String name, double price, String fruit) {
        super(name, price);
        this.fruit = fruit;
    }
    @Override
    public String getDetail() {
        return "[Juice] " + super.getDetail() + " | Fruit: " + fruit;
    }
}

public class BeveragesShop {
    public static void main(String[] args) {
        ArrayList<Beverage> list = new ArrayList<>();
        list.add(new Coffee("Latte", 32000, "Arabica"));
        list.add(new Tea("Matcha Latte", 28000, "Green Tea"));
        list.add(new Juice("Fresh Mango", 25000, "Mango"));

        for (Beverage b : list) {
            System.out.println(b.getDetail());
        }
    }
}`
    },
    quiz: [
      {
        q: "Apakah sebuah class di Java boleh meng-extends dua class sekaligus (misal class C extends A, B)?",
        options: [
          "Boleh kapan saja",
          "Tidak boleh, Java hanya mendukung single inheritance untuk class",
          "Boleh jika kedua class bersifat public",
          "Boleh jika menggunakan keyword super"
        ],
        answer: 1,
        explanation: "Java tidak mendukung multiple inheritance pada class untuk menghindari ambiguitas (Diamond Problem). Multiple inheritance hanya bisa lewat Interface."
      },
      {
        q: "Jika Cat extends Animal dan kita membuat Cat c = new Cat(); maka hasil dari (c instanceof Animal) adalah...",
        options: ["true", "false", "Compile error", "NullPointerException"],
        answer: 0,
        explanation: "Objek dari subclass juga dianggap sebagai instance dari superclass-nya."
      }
    ]
  },

  /* ===================== SESSION 9 ===================== */
  {
    id: 9,
    module: "Modul 3: OOP Lanjutan & Generics",
    title: "Polymorphism",
    shortTitle: "Overriding, Overloading & Casting",
    readTime: "15 menit",
    summary: "Memahami Polymorphism ('banyak bentuk'): Static Binding (Overloading) vs Dynamic Binding (Overriding), serta Upcasting & Downcasting.",
    sections: [
      {
        id: "overloading-vs-overriding",
        title: "Overloading (Compile-Time) vs Overriding (Runtime)",
        html: `
          <p><strong>Polymorphism</strong> berarti <em>"many shapes"</em>—kemampuan variabel, method, atau objek untuk mengambil berbagai bentuk perilaku. Ada dua jenis utama:</p>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Aspek</th><th>Method Overloading (Static / Trivial)</th><th>Method Overriding (Dynamic / Pure)</th></tr></thead>
              <tbody>
                <tr><td><strong>Waktu Binding</strong></td><td>Compile-time (Static binding)</td><td>Runtime (Dynamic binding)</td></tr>
                <tr><td><strong>Lokasi</strong></td><td>Di dalam class yang sama (tidak wajib inheritance)</td><td>Antara Superclass dan Subclass (wajib inheritance)</td></tr>
                <tr><td><strong>Signature</strong></td><td>Nama method sama, <strong>parameter berbeda</strong></td><td>Nama, parameter, dan return type <strong>sama persis</strong></td></tr>
                <tr><td><strong>Anotasi</strong></td><td>Tidak perlu</td><td>Gunakan <code>@Override</code></td></tr>
              </tbody>
            </table>
          </div>
        `,
        code: {
          filename: "PolyDemo.java",
          content: `// 1. OVERLOADING: Nama sama, parameter berbeda
class DisplayData {
    public static void detail(Student s) {
        System.out.println("NIM: " + s.getNim() + " | Name: " + s.name);
    }
    public static void detail(Teacher t) {
        System.out.println("Teacher ID: " + t.getId() + " | Name: " + t.name);
    }
}

// 2. OVERRIDING: Subclass mengganti perilaku method parent
class TwoValueCalculation {
    public int funcA(int a, int b) { return a - b; }
}
class PlusCalculation extends TwoValueCalculation {
    @Override
    public int funcA(int a, int b) { return a * b; } // Implementasi baru
}`
        }
      },
      {
        id: "upcasting-downcasting",
        title: "Upcasting & Downcasting",
        html: `
          <p><strong>Upcasting</strong> adalah mengubah referensi objek subclass menjadi tipe superclass (misal <code>Vehicle v = new Car(...);</code>). Ini sangat berguna agar kita bisa menyimpan <code>Car</code> dan <code>Motorcycle</code> sekaligus dalam satu <code>ArrayList&lt;Vehicle&gt;</code>!</p>
          <p>Saat di-upcast, method yang di-override tetap menjalankan versi subclass-nya (<em>dynamic binding</em>). Namun, method khusus/overloaded milik subclass tidak langsung terlihat sampai kita melakukan <strong>Downcasting</strong>—dan selalu cek dengan <code>instanceof</code> terlebih dahulu agar aman dari <code>ClassCastException</code>.</p>
        `,
        code: {
          filename: "UpcastDowncastDemo.java",
          content: `import java.util.ArrayList;

public class UpcastDowncastDemo {
    public static void main(String[] args) {
        ArrayList<Vehicle> vehicles = new ArrayList<>();
        // Upcasting otomatis saat dimasukkan ke list Vehicle
        vehicles.add(new Motorcycle("Beat", "Honda", 4, true));
        vehicles.add(new Car("Alphard", "Toyota", 75, false));

        for (Vehicle v : vehicles) {
            if (v instanceof Car) {
                v.move(); // Memanggil Car.move() (Overriding)
            } else if (v instanceof Motorcycle) {
                // Downcasting untuk memanggil method overload khusus Motorcycle
                ((Motorcycle) v).move(4);
            }
        }
    }
}`
        }
      }
    ],
    exercise: {
      title: "Studi Kasus Sesi 9: Car Rental System (Polymorphism)",
      description: `Buat parent class <code>Car</code> (brand, year, name, status rented) dengan method <code>calculatePrice(int days)</code>. Buat 3 subclass dengan aturan tarif berbeda: <strong>Sedan</strong> (hari ke-1 = 50, hari berikutnya 30/hari), <strong>SUV</strong> (hari ke-1 = 80, berikutnya 75/hari), <strong>Truck</strong> (hari ke-1 = 120, berikutnya 115/hari). Simpan semua jenis mobil dalam satu <code>ArrayList&lt;Car&gt;</code> untuk menu Insert, Rent, Return, dan Remove.`,
      solutionFilename: "CarRentalPolymorphism.java",
      solutionCode: `import java.util.ArrayList;

class Car {
    String brand, name;
    int year;
    boolean isRented = false;

    public Car(String name, String brand, int year) {
        this.name = name;
        this.brand = brand;
        this.year = year;
    }

    public double calculatePrice(int days) { return 0; }
}

class Sedan extends Car {
    public Sedan(String name, String brand, int year) { super(name, brand, year); }
    @Override
    public double calculatePrice(int days) {
        return days <= 1 ? 50 : 50 + (days - 1) * 30;
    }
}

class SUV extends Car {
    public SUV(String name, String brand, int year) { super(name, brand, year); }
    @Override
    public double calculatePrice(int days) {
        return days <= 1 ? 80 : 80 + (days - 1) * 75;
    }
}

class Truck extends Car {
    public Truck(String name, String brand, int year) { super(name, brand, year); }
    @Override
    public double calculatePrice(int days) {
        return days <= 1 ? 120 : 120 + (days - 1) * 115;
    }
}

public class CarRentalPolymorphism {
    public static void main(String[] args) {
        ArrayList<Car> garage = new ArrayList<>();
        garage.add(new Sedan("Civic", "Honda", 2023));
        garage.add(new SUV("Fortuner", "Toyota", 2024));
        garage.add(new Truck("Fuso", "Mitsubishi", 2022));

        int days = 3;
        for (Car c : garage) {
            System.out.printf("%s (%s) untuk %d hari = $%.0f%n",
                    c.name, c.getClass().getSimpleName(), days, c.calculatePrice(days));
        }
    }
}`
    },
    quiz: [
      {
        q: "Manakah yang termasuk Dynamic Polymorphism (Runtime Binding)?",
        options: ["Method Overloading", "Method Overriding", "Constructor Overloading", "Variabel final"],
        answer: 1,
        explanation: "Overriding ditentukan saat runtime (Dynamic Binding) berdasarkan tipe objek aktual di memori."
      },
      {
        q: "Mengapa kita perlu mengecek instanceof sebelum melakukan Downcasting?",
        options: [
          "Agar kode lebih panjang",
          "Untuk mencegah ClassCastException saat runtime jika tipe objek aktual tidak cocok",
          "Karena Java tidak mengizinkan casting tanpa if",
          "Agar objek berubah menjadi static"
        ],
        answer: 1,
        explanation: "Downcasting ke tipe yang salah akan menyebabkan ClassCastException saat program berjalan."
      }
    ]
  },

  /* ===================== SESSION 10 ===================== */
  {
    id: 10,
    module: "Modul 3: OOP Lanjutan & Generics",
    title: "Interface and Abstract",
    shortTitle: "Abstract Class & Interface",
    readTime: "14 menit",
    summary: "Menerapkan pilar Abstraction: membuat Abstract Class & Abstract Method, mendefinisikan kontrak perilaku dengan Interface, serta perbedaan keduanya.",
    sections: [
      {
        id: "abstract-class",
        title: "Abstract Class & Abstract Method",
        html: `
          <p><strong>Abstract Class</strong> adalah class setengah jadi (dideklarasikan dengan keyword <code>abstract</code>) yang <strong>tidak bisa diinstansiasi langsung</strong> dengan <code>new</code>, tetapi dibuat untuk diwarisi (<code>extends</code>) oleh subclass.</p>
          <ul>
            <li>Boleh memiliki kombinasi method biasa (dengan isi) dan <strong>abstract method</strong> (tanpa body, langsung diakhiri titik koma <code>;</code>).</li>
            <li>Jika sebuah class memiliki minimal satu abstract method, class tersebut <strong>wajib</strong> dideklarasikan <code>abstract</code>.</li>
            <li>Subclass konkret wajib meng-override semua abstract method dari parent-nya.</li>
          </ul>
        `,
        code: {
          filename: "AbstractShapeDemo.java",
          content: `abstract class Shape {
    public String color;

    public Shape(String color) { this.color = color; }
    public String getColor() { return color; }

    // Abstract method: tanpa implementasi, wajib diisi subclass
    public abstract double area();
}

class Point extends Shape {
    int x, y;
    public Point(String color) {
        super(color);
        this.x = 0; this.y = 0;
    }

    @Override
    public double area() { return 0; }
}`
        }
      },
      {
        id: "interface",
        title: "Interface & Multiple Implementation",
        html: `
          <p><strong>Interface</strong> adalah kontrak murni untuk mendefinisikan perilaku bersama (<em>capability</em>) antar class yang bahkan tidak berada dalam satu garis keturunan. Class mengadopsi interface menggunakan keyword <code>implements</code>, dan <strong>satu class boleh meng-implements banyak interface sekaligus</strong>!</p>
        `,
        code: {
          filename: "TestEdible.java",
          content: `public interface Edible {
    String howToEat(); // Secara implisit public abstract
}

class Animal {}
class Tiger extends Animal {} // Tidak bisa dimakan

class Chicken extends Animal implements Edible {
    @Override
    public String howToEat() { return "Chicken: Fry it"; }
}

abstract class Fruit implements Edible {}
class Apple extends Fruit {
    @Override
    public String howToEat() { return "Apple: Make apple cider"; }
}

public class TestEdible {
    public static void main(String[] args) {
        Object[] objects = { new Tiger(), new Chicken(), new Apple() };
        for (Object obj : objects) {
            if (obj instanceof Edible) {
                System.out.println(((Edible) obj).howToEat());
            }
        }
    }
}`,
          output: `Chicken: Fry it
Apple: Make apple cider`
        }
      },
      {
        id: "perbandingan-abstract-interface",
        title: "Perbandingan: Abstract Class vs Interface",
        html: `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Fitur</th><th>Abstract Class</th><th>Interface</th></tr></thead>
              <tbody>
                <tr><td><strong>Keyword di Subclass</strong></td><td><code>extends</code> (hanya 1 class)</td><td><code>implements</code> (boleh banyak: <code>A, B, C</code>)</td></tr>
                <tr><td><strong>Variabel / Field</strong></td><td>Bebas (<code>private</code>, <code>protected</code>, non-final, dll.)</td><td>Otomatis <code>public static final</code> (konstanta)</td></tr>
                <tr><td><strong>Constructor</strong></td><td>Punya (dipanggil via <code>super()</code> oleh subclass)</td><td><strong>Tidak punya</strong> constructor</td></tr>
                <tr><td><strong>Method</strong></td><td>Bisa konkret maupun <code>abstract</code></td><td>Secara default <code>public abstract</code> (Java 8+ mendukung <code>default</code>/<code>static</code>)</td></tr>
                <tr><td><strong>Instansiasi</strong></td><td>Tidak bisa langsung pakai <code>new</code></td><td>Tidak bisa langsung pakai <code>new</code></td></tr>
              </tbody>
            </table>
          </div>
        `
      }
    ],
    quiz: [
      {
        q: "Manakah pernyataan yang BENAR mengenai Interface di Java?",
        options: [
          "Interface dapat memiliki constructor untuk menginisialisasi field",
          "Satu class hanya boleh meng-implements satu interface",
          "Semua variabel di dalam interface secara implisit bersifat public static final",
          "Interface bisa langsung dibuat objeknya dengan new MyInterface()"
        ],
        answer: 2,
        explanation: "Variabel di dalam interface selalu berupa konstanta (public static final), tidak ada constructor, dan satu class bisa implements banyak interface."
      },
      {
        q: "Kapan sebaiknya memilih Abstract Class dibanding Interface?",
        options: [
          "Saat class-class saling berkerabat erat (Is-A) dan ingin berbagi field serta kode method bersama",
          "Saat ingin mewarisi dari 3 parent class berbeda",
          "Saat tidak butuh field sama sekali",
          "Saat semua method harus static"
        ],
        answer: 0,
        explanation: "Abstract class cocok untuk hierarki pewarisan yang berbagi state (field) dan implementasi default bersama, sementara Interface cocok untuk kontrak kemampuan lintas hierarki."
      }
    ]
  },

  /* ===================== SESSION 11 ===================== */
  {
    id: 11,
    module: "Modul 3: OOP Lanjutan & Generics",
    title: "Generics",
    shortTitle: "Generic Class & Generic Method",
    readTime: "10 menit",
    summary: "Menulis class dan method yang reusable sekaligus aman secara tipe data (Type Safety) pada waktu kompilasi tanpa perlu manual type casting.",
    sections: [
      {
        id: "mengapa-generics",
        title: "Mengapa Menggunakan Generics?",
        html: `
          <p><strong>Generics</strong> memungkinkan kita menjadikan <strong>tipe data sebagai parameter</strong> (misal <code>&lt;E&gt;</code>, <code>&lt;T&gt;</code>, <code>&lt;K, V&gt;</code>) pada class, interface, atau method. Contoh paling akrab adalah <code>ArrayList&lt;String&gt;</code>.</p>
          <ul>
            <li><strong>Type Safety (Keamanan Tipe):</strong> Kesalahan tipe data terdeteksi saat <em>compile-time</em>, bukan meledak saat <em>runtime</em>. Jika list bertipe <code>ArrayList&lt;String&gt;</code>, memasukkan <code>Integer</code> langsung ditolak compiler.</li>
            <li><strong>Code Reuse:</strong> Tulis satu algoritma atau struktur data (misal <code>GenericStack&lt;E&gt;</code>) yang bisa dipakai untuk <code>String</code>, <code>Integer</code>, maupun class buatanmu sendiri.</li>
            <li><strong>Tanpa Manual Type Casting:</strong> Saat mengambil data dari collection generik, tidak perlu lagi menulis <code>(String) list.get(0)</code>.</li>
          </ul>
        `
      },
      {
        id: "generic-class-method",
        title: "Generic Class & Generic Method",
        html: `
          <p>Untuk membuat <strong>Generic Class</strong>, tambahkan <code>&lt;E&gt;</code> setelah nama class. Untuk <strong>Generic Method</strong>, letakkan <code>&lt;E&gt;</code> sebelum return type (tepat setelah <code>static</code> jika method-nya static).</p>
        `,
        code: {
          filename: "GenericsDemo.java",
          content: `import java.util.ArrayList;

// 1. Generic Class: Stack yang bisa menampung tipe objek apa pun
class GenericStack<E> {
    private ArrayList<E> list = new ArrayList<>();

    public int getSize() { return list.size(); }
    public E peek() { return list.get(getSize() - 1); }
    public void push(E item) { list.add(item); }
    public E pop() { return list.remove(getSize() - 1); }
    public boolean isEmpty() { return list.isEmpty(); }
}

public class GenericsDemo {
    // 2. Generic Method
    public static <E> void printArray(E[] list) {
        for (E item : list) {
            System.out.print(item + " ");
        }
        System.out.println();
    }

    public static void main(String[] args) {
        GenericStack<String> cities = new GenericStack<>();
        cities.push("London");
        cities.push("Paris");
        System.out.println("Top city: " + cities.peek());

        GenericStack<Integer> nums = new GenericStack<>();
        nums.push(1); // Autoboxing int -> Integer
        nums.push(2);

        Integer[] intArr = {1, 2, 3, 4, 5};
        String[] strArr = {"Java", "OOP", "Generics"};
        printArray(intArr);
        printArray(strArr);
    }
}`,
          output: `Top city: Paris
1 2 3 4 5 
Java OOP Generics `
        }
      }
    ],
    quiz: [
      {
        q: "Apa keuntungan utama Generics dibandingkan memakai tipe Object untuk menampung data?",
        options: [
          "Generics memungkinkan menyimpan tipe primitif int secara langsung tanpa wrapper",
          "Kesalahan tipe data terdeteksi saat compile-time dan tidak butuh manual casting",
          "Generics menghilangkan kebutuhan method main()",
          "Program tidak lagi membutuhkan JVM"
        ],
        answer: 1,
        explanation: "Generics memberikan compile-time type safety dan membebaskan developer dari casting manual yang rawan ClassCastException."
      }
    ]
  }
);
