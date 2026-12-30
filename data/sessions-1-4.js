window.JAVA_SESSIONS = window.JAVA_SESSIONS || [];

window.JAVA_SESSIONS.push(
  /* ===================== SESSION 1 ===================== */
  {
    id: 1,
    module: "Modul 1: Fundamental & Struktur Data",
    title: "Introduction to Java Algorithm",
    shortTitle: "Pengenalan Java & Sintaks Dasar",
    readTime: "15 menit",
    summary: "Sejarah Java, JDK/JRE/JVM, struktur program dasar, variabel, tipe data, input/output, percabangan, perulangan, Math class, dan Exception Handling.",
    sections: [
      {
        id: "pengenalan",
        title: "Pengenalan & Ekosistem Java",
        html: `
          <p>Java dikembangkan oleh tim yang dipimpin oleh <strong>James Gosling</strong> di Sun Microsystems. Awalnya dinamai <strong>Oak</strong> (1991) untuk chip embedded di perangkat elektronik, lalu diubah menjadi <strong>Java</strong> (1995) untuk pengembangan aplikasi modern. Java berfokus pada paradigma <strong>Object-Oriented Programming (OOP)</strong>, dengan sintaks dasar yang sangat mirip dengan bahasa C.</p>
          <ul>
            <li><strong>Java SE (Standard Edition):</strong> Untuk aplikasi sisi klien seperti aplikasi console atau desktop (JavaFX).</li>
            <li><strong>Java EE / Jakarta EE (Enterprise Edition):</strong> Untuk aplikasi server-side dan web skala besar (misal: Spring Boot).</li>
            <li><strong>Java ME (Micro Edition):</strong> Untuk perangkat mobile dan embedded system.</li>
          </ul>
          <p>Untuk membuat dan menjalankan program Java, pahami tiga komponen penting berikut:</p>
          <ul>
            <li><strong>JVM (Java Virtual Machine):</strong> Mesin virtual yang mengeksekusi <em>bytecode</em> Java di sistem operasi apa pun (<em>Write Once, Run Anywhere</em>).</li>
            <li><strong>JRE (Java Runtime Environment):</strong> Paket software yang berisi JVM dan library standar untuk menjalankan aplikasi Java.</li>
            <li><strong>JDK (Java Development Kit):</strong> Toolkit lengkap untuk developer (berisi compiler <code>javac</code>, JRE, debugger, dll.) yang disediakan vendor seperti Oracle, Azul Zulu, IBM, RedHat, atau Microsoft.</li>
          </ul>
          <div class="diagram-box">
            <div class="flow-row">
              <div class="flow-node">Source Code<small>Welcome.java</small></div>
              <span class="flow-arrow">&rarr;</span>
              <div class="flow-node highlight">Compiler (javac)<small>javac Welcome.java</small></div>
              <span class="flow-arrow">&rarr;</span>
              <div class="flow-node">Bytecode<small>Welcome.class</small></div>
              <span class="flow-arrow">&rarr;</span>
              <div class="flow-node highlight">JVM (java)<small>java Welcome</small></div>
              <span class="flow-arrow">&rarr;</span>
              <div class="flow-node">Output<small>Welcome to Java!</small></div>
            </div>
            <div class="diagram-caption">Alur kompilasi dan eksekusi program Java</div>
          </div>
        `
      },
      {
        id: "program-pertama",
        title: "Struktur Program & Identifier",
        html: `
          <p>Setiap program Java minimal memiliki satu <code>class</code> dan satu method <code>main</code> sebagai titik masuk eksekusi (<em>entry point</em>).</p>
        `,
        code: {
          filename: "Console1.java",
          content: `package com.mycompany.console1; // Nama package

public class Console1 { // Access modifier + nama class (harus sama dengan nama file)
    public static void main(String[] args) {
        System.out.println("Hello World!"); // Block statement
    }
}`,
          output: `Hello World!`
        },
        afterHtml: `
          <h3>Aturan Identifier (Penamaan Variabel, Class, Method)</h3>
          <ul>
            <li>Boleh terdiri dari huruf, angka, garis bawah (<code>_</code>), dan tanda dolar (<code>$</code>).</li>
            <li>Harus diawali huruf, <code>_</code>, atau <code>$</code> — <strong>tidak boleh diawali angka</strong>.</li>
            <li>Tidak boleh menggunakan <em>reserved words / keywords</em> Java (seperti <code>class</code>, <code>public</code>, <code>int</code>, <code>final</code>).</li>
            <li>Panjang bebas dan bersifat <em>case-sensitive</em> (<code>total</code> berbeda dengan <code>Total</code>).</li>
          </ul>
        `
      },
      {
        id: "variabel-tipe-data",
        title: "Variabel, Konstanta, dan Tipe Data",
        html: `
          <p><strong>Variabel</strong> digunakan untuk menyimpan nilai yang bisa berubah selama program berjalan. Jika nilai tidak boleh diubah lagi, tambahkan keyword <code>final</code> untuk menjadikannya <strong>konstanta (Constant)</strong>.</p>
        `,
        code: {
          filename: "VariablesDemo.java",
          content: `int age = 20;
String message = "Welcome to Java";
char letter = 'A';
boolean isAvailable = true;

// Konstanta dengan keyword final
final double TAX_RATE = 0.05;
// TAX_RATE = 0.10; // Error! Nilai final tidak bisa diubah

// Karakter bisa di-increment berdasarkan urutan Unicode
char ch = 'a';
System.out.println(++ch); // Output: b`
        },
        afterHtml: `
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Tipe Data</th><th>Ukuran</th><th>Rentang Nilai</th><th>Keterangan</th></tr>
              </thead>
              <tbody>
                <tr><td><code>byte</code></td><td>8-bit</td><td>-128 s.d. 127</td><td>Bilangan bulat sangat kecil</td></tr>
                <tr><td><code>short</code></td><td>16-bit</td><td>-32.768 s.d. 32.767</td><td>Bilangan bulat kecil</td></tr>
                <tr><td><code>int</code></td><td>32-bit</td><td>-2<sup>31</sup> s.d. 2<sup>31</sup> - 1</td><td>Default untuk bilangan bulat</td></tr>
                <tr><td><code>long</code></td><td>64-bit</td><td>-2<sup>63</sup> s.d. 2<sup>63</sup> - 1</td><td>Bilangan bulat besar (akhiri dengan <code>L</code>)</td></tr>
                <tr><td><code>float</code></td><td>32-bit</td><td>~6–9 digit signifikan</td><td>Desimal presisi tunggal (akhiri <code>f</code>)</td></tr>
                <tr><td><code>double</code></td><td>64-bit</td><td>~15–17 digit signifikan</td><td>Default untuk bilangan desimal</td></tr>
                <tr><td><code>char</code></td><td>16-bit</td><td>Karakter Unicode tunggal</td><td>Diapit tanda petik tunggal <code>'A'</code></td></tr>
                <tr><td><code>boolean</code></td><td>1-bit*</td><td><code>true</code> / <code>false</code></td><td>Operasi logika (<code>!</code>, <code>&&</code>, <code>||</code>, <code>^</code>)</td></tr>
              </tbody>
            </table>
          </div>
          <div class="callout">
            <div class="callout-title">String bukan Primitive Type</div>
            <p>Berbeda dengan 8 tipe di atas, <code>String</code> adalah <strong>Reference Type</strong> (sebuah class bawaan Java). Mulai Java 15+, kamu juga bisa membuat multiline string (Text Block) menggunakan tiga tanda kutip ganda <code>""" ... """</code>.</p>
          </div>
        `
      },
      {
        id: "input-output",
        title: "Input (Scanner) & Output Console",
        html: `
          <p>Untuk membaca input dari keyboard di console, gunakan class <code>Scanner</code> dari package <code>java.util</code>. Sementara untuk mencetak ke layar, tersedia <code>println()</code> (dengan baris baru), <code>print()</code> (tanpa baris baru), dan <code>printf()</code> (format seperti C).</p>
        `,
        code: {
          filename: "InputOutputDemo.java",
          content: `import java.util.Scanner;

public class InputOutputDemo {
    public static void main(String[] args) {
        Scanner input = new Scanner(System.in);

        System.out.print("Masukkan nama: ");
        String name = input.nextLine(); // Membaca 1 kalimat penuh

        System.out.print("Masukkan umur: ");
        int age = input.nextInt(); // Membaca integer
        input.nextLine(); // Penting: bersihkan sisa newline di buffer!

        System.out.printf("Halo %s, umur kamu %d tahun.%n", name, age);
    }
}`
        },
        afterHtml: `
          <div class="callout warn">
            <div class="callout-title">Jebakan Klasik Scanner</div>
            <p>Setelah memanggil <code>nextInt()</code>, <code>nextDouble()</code>, atau <code>next()</code>, karakter Enter (<code>\\n</code>) masih tertinggal di buffer. Panggil <code>input.nextLine()</code> tambahan sebelum membaca kalimat berikutnya dengan <code>nextLine()</code>.</p>
          </div>
        `
      },
      {
        id: "control-math-exception",
        title: "Control Structure, Math Class, dan Exception Handling",
        html: `
          <p>Java mendukung percabangan (<code>if-else</code>, <code>switch</code> klasik maupun <em>switch expression</em> modern dengan <code>-></code>) serta perulangan (<code>while</code>, <code>do-while</code>, <code>for</code>, plus <code>break</code> dan <code>continue</code>).</p>
        `,
        code: {
          filename: "ControlAndException.java",
          content: `// 1. Switch Expression modern (Java 14+)
String grade = "A";
int score = switch (grade) {
    case "A" -> 90;
    case "B" -> 80;
    case "C" -> 70;
    default -> {
        System.out.println("Unknown grade");
        yield 0;
    }
};

// 2. Math class & Random angka [a .. a + b - 1]
double root = Math.sqrt(25);              // 5.0
int random50to99 = 50 + (int)(Math.random() * 50);

// 3. Exception Handling (menangani Runtime Error seperti 1 / 0)
try {
    int result = 10 / 0;
    System.out.println(result);
} catch (ArithmeticException ex) {
    System.out.println("Error: Tidak bisa membagi dengan nol!");
} finally {
    System.out.println("Blok finally selalu dijalankan.");
}`
        }
      }
    ],
    exercise: {
      title: "Studi Kasus Sesi 1: BMI Calculator Program",
      description: `Buat program Java yang meminta input berat badan (kg) dan tinggi badan (cm). Gunakan <code>try-catch</code> agar jika user memasukkan input non-angka, program menampilkan pesan error dan meminta input ulang. Konversi tinggi ke meter, hitung <code>BMI = weight / (height_m * height_m)</code>, lalu tentukan kategorinya: Underweight (&lt;18.5), Normal (18.5–24.9), Overweight (25–29.9), atau Obese (&ge;30).`,
      solutionFilename: "BmiCalculator.java",
      solutionCode: `import java.util.InputMismatchException;
import java.util.Scanner;

public class BmiCalculator {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        double weight = 0, heightCm = 0;

        // Input berat badan dengan validasi try-catch
        while (true) {
            try {
                System.out.print("Weight (kg): ");
                weight = sc.nextDouble();
                if (weight > 0) break;
                System.out.println("Berat badan harus lebih dari 0.");
            } catch (InputMismatchException e) {
                System.out.println("Input tidak valid! Masukkan angka.");
                sc.nextLine(); // bersihkan input salah
            }
        }

        // Input tinggi badan dengan validasi try-catch
        while (true) {
            try {
                System.out.print("Height (cm): ");
                heightCm = sc.nextDouble();
                if (heightCm > 0) break;
                System.out.println("Tinggi badan harus lebih dari 0.");
            } catch (InputMismatchException e) {
                System.out.println("Input tidak valid! Masukkan angka.");
                sc.nextLine();
            }
        }

        double heightM = heightCm / 100.0;
        double bmi = weight / (heightM * heightM);

        String category;
        if (bmi < 18.5) category = "Underweight";
        else if (bmi < 25.0) category = "Normal";
        else if (bmi < 30.0) category = "Overweight";
        else category = "Obese";

        System.out.printf("BMI: %.2f (%s)%n", bmi, category);
    }
}`
    },
    quiz: [
      {
        q: "Komponen apa yang bertugas menerjemahkan bytecode (.class) agar bisa dijalankan di berbagai sistem operasi?",
        options: ["javac Compiler", "JVM (Java Virtual Machine)", "IDE NetBeans", "Scanner Class"],
        answer: 1,
        explanation: "JVM mengeksekusi bytecode (.class) pada platform masing-masing, sedangkan javac mengubah source code (.java) menjadi bytecode."
      },
      {
        q: "Manakah deklarasi konstanta yang benar di Java agar nilainya tidak dapat diubah?",
        options: ["const double PI = 3.14;", "static double PI = 3.14;", "final double PI = 3.14;", "immutable double PI = 3.14;"],
        answer: 2,
        explanation: "Java menggunakan keyword final untuk mendeklarasikan konstanta."
      }
    ]
  },

  /* ===================== SESSION 2 ===================== */
  {
    id: 2,
    module: "Modul 1: Fundamental & Struktur Data",
    title: "Wrapper Class, String, and Array",
    shortTitle: "Wrapper Class, String & Array",
    readTime: "12 menit",
    summary: "Membungkus tipe primitif menjadi objek (Wrapper Class), manipulasi teks dengan String methods, serta Array 1D, Multidimensional, dan cara menyalin Array.",
    sections: [
      {
        id: "wrapper-class",
        title: "Wrapper Class",
        html: `
          <p>Di Java, seluruh 8 tipe data primitif memiliki versi objeknya yang disebut <strong>Wrapper Class</strong> di package <code>java.lang</code> (<code>Byte</code>, <code>Short</code>, <code>Integer</code>, <code>Long</code>, <code>Float</code>, <code>Double</code>, <code>Character</code>, <code>Boolean</code>).</p>
          <ul>
            <li>Berguna saat struktur data (seperti <code>ArrayList</code>) hanya menerima objek, bukan primitif.</li>
            <li>Setiap numeric wrapper memiliki konstanta <code>MAX_VALUE</code> dan <code>MIN_VALUE</code> (contoh: <code>Integer.MAX_VALUE</code> = 2.147.483.647).</li>
            <li>Menyediakan method konversi dari <code>String</code> ke primitif lewat <code>parseX()</code> dan ke objek lewat <code>valueOf()</code>.</li>
          </ul>
        `,
        code: {
          filename: "WrapperDemo.java",
          content: `// 1. Inisialisasi langsung (Autoboxing)
Integer wrapperInt = 10;
Boolean wrapperBool = true;
Character wrapperChar = 'c';

// 2. Menggunakan valueOf() untuk konversi String -> Wrapper Object
Integer fromStr = Integer.valueOf("10");

// 3. Menggunakan parseX() untuk konversi String -> Primitive
int x = Integer.parseInt("10");
double d = Double.parseDouble("10.5");
boolean b = Boolean.parseBoolean("false");

System.out.println("Max Integer: " + Integer.MAX_VALUE);`
        }
      },
      {
        id: "string-methods",
        title: "String Class & Method Penting",
        html: `
          <p><code>String</code> merepresentasikan kumpulan karakter. Di Java, <code>String</code> bersifat <em>immutable</em> (setiap modifikasi menghasilkan objek String baru).</p>
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Method</th><th>Fungsi</th></tr>
              </thead>
              <tbody>
                <tr><td><code>length()</code> / <code>charAt(i)</code></td><td>Mengambil panjang string / karakter di indeks ke-<code>i</code></td></tr>
                <tr><td><code>toUpperCase()</code> / <code>toLowerCase()</code> / <code>trim()</code></td><td>Ubah huruf besar/kecil / hapus spasi di kiri & kanan</td></tr>
                <tr><td><code>equals(s)</code> / <code>equalsIgnoreCase(s)</code></td><td>Membandingkan isi teks (<strong>jangan pakai ==</strong> untuk String!)</td></tr>
                <tr><td><code>startsWith(p)</code> / <code>endsWith(s)</code> / <code>contains(s)</code></td><td>Mengecek awalan, akhiran, atau keberadaan substring</td></tr>
                <tr><td><code>substring(start, end)</code></td><td>Memotong string dari <code>start</code> sampai <code>end - 1</code></td></tr>
                <tr><td><code>indexOf(s)</code> / <code>lastIndexOf(s)</code></td><td>Mencari posisi indeks pertama/terakhir (mengembalikan <code>-1</code> jika tidak ada)</td></tr>
                <tr><td><code>split(regex)</code></td><td>Memecah string menjadi array (misal <code>"shania;shania@mail.com".split(";")</code>)</td></tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        id: "array-dan-copy",
        title: "Array 1D, Multidimensional, dan Copying Array",
        html: `
          <p><strong>Array</strong> menyimpan kumpulan elemen bertipe data sama dengan ukuran tetap (<em>fixed size</em>). Indeks array selalu dimulai dari <code>0</code> hingga <code>array.length - 1</code>.</p>
        `,
        code: {
          filename: "ArrayDemo.java",
          content: `// Deklarasi & inisialisasi array 1D
int[] arrInt = new int[10];
String[] words = {"first", "second", "third", "fourth", "fifth"};
System.out.println("Panjang array: " + words.length); // 5

// Array 2D (Matriks / Array of Arrays)
int[][] matrix = {
    {1, 2, 3},
    {4, 5, 6},
    {7, 8, 9}
};

// HATI-HATI saat menyalin array!
int[] numbers = {2, 3, 4, 5};
// int[] alias = numbers; -> SALAH! Ini hanya menyalin referensi memori

// Cara benar: gunakan clone() agar terpisah di memori
int[] numbersClone = numbers.clone();
numbersClone[0] = 10;

System.out.println(numbers[0]);      // Output: 2 (tetap aman)
System.out.println(numbersClone[0]); // Output: 10`,
          output: `Panjang array: 5
2
10`
        }
      }
    ],
    exercise: {
      title: "Studi Kasus Sesi 2: Employee Management Menu",
      description: `Buat aplikasi console dengan 3 menu: (1) Insert employee data, (2) View all employees, (3) Exit. Saat insert, user memasukkan format <code>name;email</code>. Pecah dengan <code>.split(";")</code>, pastikan tepat 2 bagian, dan validasi email mengandung <code>'@'</code>. Saat view, tampilkan daftar karyawan, total karyawan, dan nama terpanjang dalam huruf kapital.`,
      solutionFilename: "EmployeeMenu.java",
      solutionCode: `import java.util.Scanner;

public class EmployeeMenu {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String[] names = new String[100];
        String[] emails = new String[100];
        int count = 0;

        while (true) {
            System.out.println("\\n1. Insert employee data\\n2. View all employees\\n3. Exit");
            System.out.print("Choose: ");
            int choice = Integer.parseInt(sc.nextLine());

            if (choice == 1) {
                while (true) {
                    System.out.print("Enter employee (name;email): ");
                    String raw = sc.nextLine();
                    String[] parts = raw.split(";");
                    if (parts.length != 2) {
                        System.out.println("Invalid format! Use name;email");
                    } else if (!parts[1].contains("@")) {
                        System.out.println("Invalid email! Must contain '@'.");
                    } else {
                        names[count] = parts[0].trim();
                        emails[count] = parts[1].trim();
                        count++;
                        System.out.println("Data saved.");
                        break;
                    }
                }
            } else if (choice == 2) {
                if (count == 0) {
                    System.out.println("No employees yet.");
                    continue;
                }
                String longest = names[0];
                System.out.println("List of Employees:");
                for (int i = 0; i < count; i++) {
                    System.out.printf("%d. %s - %s%n", i + 1, names[i], emails[i]);
                    if (names[i].length() > longest.length()) longest = names[i];
                }
                System.out.println("\\nTotal employees: " + count);
                System.out.printf("Longest name: %s (%d characters)%n",
                        longest.toUpperCase(), longest.length());
            } else if (choice == 3) {
                break;
            }
        }
    }
}`
    },
    quiz: [
      {
        q: "Apa yang terjadi jika kita menulis list2 = list1; pada dua variabel array?",
        options: [
          "Semua isi elemen list1 diduplikasi ke memori baru untuk list2",
          "list2 hanya menunjuk ke alamat memori yang sama dengan list1",
          "Terjadi compile error karena array tidak bisa di-assign",
          "list1 otomatis dihapus dari memori"
        ],
        answer: 1,
        explanation: "Assignment array hanya menyalin referensi. Perubahan lewat list2 akan ikut mengubah list1. Gunakan clone() atau Arrays.copyOf() untuk menyalin isinya."
      },
      {
        q: "Method mana yang tepat untuk mengubah String \"42\" menjadi tipe primitif int?",
        options: ["Integer.toInt(\"42\")", "int.parse(\"42\")", "Integer.parseInt(\"42\")", "String.toInteger(\"42\")"],
        answer: 2,
        explanation: "Wrapper class Integer menyediakan static method parseInt(String) untuk konversi ke tipe primitif int."
      }
    ]
  },

  /* ===================== SESSION 3 ===================== */
  {
    id: 3,
    module: "Modul 1: Fundamental & Struktur Data",
    title: "Java Data Structure",
    shortTitle: "ArrayList, HashSet & HashMap",
    readTime: "12 menit",
    summary: "Mengenal struktur data dinamis di Java Collections Framework: ArrayList untuk list dinamis, HashSet untuk elemen unik, dan HashMap untuk pasangan key-value.",
    sections: [
      {
        id: "perbandingan",
        title: "Kapan Memakai ArrayList, HashSet, atau HashMap?",
        html: `
          <p>Array biasa memiliki ukuran tetap yang sulit diubah. Java menyediakan struktur data dinamis di package <code>java.util</code> yang masing-masing punya karakteristik khusus:</p>
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Struktur Data</th><th>Boleh Duplikat?</th><th>Akses Data</th><th>Kegunaan Utama</th></tr>
              </thead>
              <tbody>
                <tr><td><code>ArrayList&lt;E&gt;</code></td><td>Ya</td><td>Berdasarkan indeks integer (<code>get(0)</code>)</td><td>Daftar dinamis yang berurutan</td></tr>
                <tr><td><code>HashSet&lt;E&gt;</code></td><td><strong>Tidak</strong></td><td>Iterasi / cek <code>contains()</code></td><td>Menyimpan elemen unik tanpa duplikat</td></tr>
                <tr><td><code>HashMap&lt;K, V&gt;</code></td><td>Key unik, Value boleh sama</td><td>Berdasarkan Key (<code>get("Alice")</code>)</td><td>Pencarian cepat pasangan <em>key-value</em></td></tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        id: "arraylist",
        title: "ArrayList (Dynamic Array)",
        html: `
          <p>Method yang paling sering dipakai: <code>add()</code>, <code>get(index)</code>, <code>set(index, el)</code>, <code>remove(index)</code>, <code>size()</code>, <code>contains(el)</code>, <code>isEmpty()</code>, dan <code>clear()</code>.</p>
        `,
        code: {
          filename: "ArrayListDemo.java",
          content: `import java.util.ArrayList;

public class ArrayListDemo {
    public static void main(String[] args) {
        ArrayList<String> fruits = new ArrayList<>();
        fruits.add("Apple");
        fruits.add("Banana");
        fruits.add("Cherry");
        fruits.add("Date");

        fruits.set(3, "Dragonfruit"); // Ubah indeks ke-3
        fruits.remove(1);             // Hapus "Banana"

        System.out.println("Jumlah buah: " + fruits.size());
        for (String fruit : fruits) {
            System.out.println("- " + fruit);
        }
    }
}`,
          output: `Jumlah buah: 3
- Apple
- Cherry
- Dragonfruit`
        }
      },
      {
        id: "hashset-hashmap",
        title: "HashSet & HashMap",
        html: `
          <p><strong>HashSet</strong> otomatis menolak elemen yang sudah ada. Sementara <strong>HashMap</strong> memetakan <code>Key</code> unik ke <code>Value</code> tertentu—sangat cepat untuk lookup, update, dan hapus data.</p>
        `,
        code: {
          filename: "SetAndMapDemo.java",
          content: `import java.util.HashMap;
import java.util.HashSet;

public class SetAndMapDemo {
    public static void main(String[] args) {
        // HashSet: bebas duplikat
        HashSet<String> colors = new HashSet<>();
        colors.add("Red");
        colors.add("Blue");
        colors.add("Red"); // Diabaikan karena duplikat
        System.out.println("Colors: " + colors + " | Has Red? " + colors.contains("Red"));

        // HashMap: pasangan Key -> Value
        HashMap<String, Integer> scores = new HashMap<>();
        scores.put("Alice", 90);
        scores.put("Bob", 85);
        scores.put("Charlie", 95);

        scores.remove("Charlie");
        for (String name : scores.keySet()) {
            System.out.println(name + " : " + scores.get(name));
        }
    }
}`,
          output: `Colors: [Red, Blue] | Has Red? true
Alice : 90
Bob : 85`
        }
      }
    ],
    exercise: {
      title: "Studi Kasus Sesi 3: Groceries Management",
      description: `Buat program manajemen belanjaan menggunakan <code>ArrayList&lt;String&gt;</code> dengan 5 menu: 1. Add Item (trim spasi, tidak boleh kosong, tidak boleh duplikat), 2. Remove Item (cari pakai <code>equalsIgnoreCase</code>), 3. Search Item (cari substring <em>case-insensitive</em>), 4. View List, 5. Exit.`,
      solutionFilename: "GroceriesManagement.java",
      solutionCode: `import java.util.ArrayList;
import java.util.Scanner;

public class GroceriesManagement {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        ArrayList<String> items = new ArrayList<>();

        while (true) {
            System.out.println("\\n1. Add Item | 2. Remove Item | 3. Search Item | 4. View List | 5. Exit");
            System.out.print("Choose: ");
            int menu = Integer.parseInt(sc.nextLine());

            if (menu == 1) {
                System.out.print("Enter item name: ");
                String name = sc.nextLine().trim();
                boolean exists = items.stream().anyMatch(i -> i.equalsIgnoreCase(name));
                if (name.isEmpty()) System.out.println("Name cannot be empty!");
                else if (exists) System.out.println("Item already exists!");
                else {
                    items.add(name);
                    System.out.println("Item added!");
                }
            } else if (menu == 2) {
                System.out.print("Enter item to remove: ");
                String target = sc.nextLine().trim();
                boolean removed = items.removeIf(i -> i.equalsIgnoreCase(target));
                System.out.println(removed ? target + " removed!" : "Item not found!");
            } else if (menu == 3) {
                System.out.print("Enter search keyword: ");
                String kw = sc.nextLine().trim().toLowerCase();
                System.out.println("Search results:");
                boolean found = false;
                for (String item : items) {
                    if (item.toLowerCase().contains(kw)) {
                        System.out.println("- " + item);
                        found = true;
                    }
                }
                if (!found) System.out.println("No items match your search.");
            } else if (menu == 4) {
                System.out.println("Your Grocery List:");
                for (int i = 0; i < items.size(); i++) {
                    System.out.printf("%d. %s%n", i + 1, items.get(i));
                }
                System.out.println("Total items: " + items.size());
            } else if (menu == 5) break;
        }
    }
}`
    },
    quiz: [
      {
        q: "Struktur data mana yang paling tepat jika kamu ingin menyimpan daftar NIM mahasiswa yang tidak boleh ada duplikatnya?",
        options: ["ArrayList<String>", "HashSet<String>", "Array biasa String[]", "StringBuilder"],
        answer: 1,
        explanation: "HashSet secara otomatis menjamin seluruh elemen di dalamnya bersifat unik (duplicate-free)."
      },
      {
        q: "Pada HashMap<String, Integer>, apa yang terjadi jika kita memanggil put() dengan key yang sudah ada?",
        options: [
          "Melempar DuplicateKeyException",
          "Key baru diabaikan",
          "Value lama pada key tersebut diperbarui (di-overwrite) dengan value baru",
          "Membuat dua entry dengan key yang sama"
        ],
        answer: 2,
        explanation: "HashMap tidak mengizinkan duplikat key; memanggil put() dengan key yang sama akan memperbarui nilainya."
      }
    ]
  },

  /* ===================== SESSION 4 ===================== */
  {
    id: 4,
    module: "Modul 2: Konsep OOP & Relasi Class",
    title: "Object Oriented Concept",
    shortTitle: "Konsep OOP, Class, Object & Record",
    readTime: "15 menit",
    summary: "Memahami 4 pilar OOP, membuat Class & Object, Constructor, Method, Pass-by-Reference pada objek, Static Method, hingga Java Record modern.",
    sections: [
      {
        id: "empat-pilar",
        title: "Apa itu OOP & 4 Pilar Utamanya?",
        html: `
          <p><strong>Object-Oriented Programming (OOP)</strong> adalah paradigma pemrograman yang menyusun perangkat lunak di sekitar <strong>objek</strong> (representasi entitas dunia nyata seperti Mahasiswa, Mobil, atau Buku) yang memiliki <em>state</em> (atribut/data) dan <em>behavior</em> (method).</p>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Pilar OOP</th><th>Makna Singkat</th></tr></thead>
              <tbody>
                <tr><td><strong>Encapsulation</strong></td><td>Membungkus data & method dalam satu class serta membatasi akses langsung menggunakan access modifier.</td></tr>
                <tr><td><strong>Inheritance</strong></td><td>Pewarisan atribut & perilaku dari superclass ke subclass agar kode bisa digunakan kembali.</td></tr>
                <tr><td><strong>Polymorphism</strong></td><td>Satu objek atau method dapat memiliki banyak bentuk/perilaku tergantung konteksnya.</td></tr>
                <tr><td><strong>Abstraction</strong></td><td>Menyembunyikan kompleksitas implementasi dan hanya menampilkan antarmuka yang diperlukan.</td></tr>
              </tbody>
            </table>
          </div>
          <p><strong>Keuntungan OOP:</strong> pemodelan sesuai dunia nyata, <em>code reuse</em>, fleksibel untuk dimodifikasi, dan jauh lebih mudah dirawat (<em>maintainable</em>).</p>
        `
      },
      {
        id: "class-object-constructor",
        title: "Class, Object, Constructor, dan Method",
        html: `
          <p><strong>Class</strong> adalah <em>blueprint</em> (cetakan), sedangkan <strong>Object</strong> adalah hasil instansiasi nyata dari class tersebut menggunakan operator <code>new</code>.</p>
          <p><strong>Constructor</strong> adalah method khusus untuk menginisialisasi objek dengan 3 ciri khas: (1) namanya <strong>sama persis</strong> dengan nama class, (2) <strong>tidak punya return type</strong> (bahkan bukan <code>void</code>), dan (3) dipanggil otomatis saat menggunakan <code>new</code>.</p>
        `,
        code: {
          filename: "Vehicle.java",
          content: `public class Vehicle {
    // Attributes (State)
    public int numTire;
    public String brand;
    public String vType;
    protected boolean isStarted;

    // Constructor dengan 3 parameter
    public Vehicle(int numTire, String brand, String vType) {
        this.numTire = numTire;
        this.brand = brand;
        this.vType = vType;
        this.isStarted = false;
    }

    // Methods (Behavior)
    public void engineStart() {
        System.out.println("Engine started");
        this.isStarted = true;
    }

    public void move() {
        if (!this.isStarted) {
            engineStart();
        }
        System.out.println(vType + " moving");
    }
}`
        }
      },
      {
        id: "object-reference",
        title: "Mengirim & Mengembalikan Object pada Method",
        html: `
          <p>Karena class diperlakukan sebagai tipe data di Java, kita bisa mengirim objek sebagai parameter method maupun menjadikannya <em>return value</em>. Saat objek dikirim ke method, yang dikirim adalah <strong>referensi alamat memorinya</strong>—sehingga perubahan atribut di dalam method akan langsung mengubah objek aslinya!</p>
        `,
        code: {
          filename: "SquareDemo.java",
          content: `public class Square {
    double side, area, circumference;

    public Square(double side) {
        this.side = side;
    }
    public void calcArea() { this.area = side * side; }
    public void calcCircum() { this.circumference = 4 * side; }
}

// Di dalam Main class:
public static void changeSquare(Square s, double newSide) {
    s.side = newSide;   // Mengubah objek asli di memori
    s.calcArea();
    s.calcCircum();
}`
        }
      },
      {
        id: "static-dan-record",
        title: "Static Method & Java Record",
        html: `
          <p><strong>Static Method:</strong> Method dengan keyword <code>static</code> dimiliki oleh <strong>Class</strong>, bukan oleh objek. Kamu bisa memanggilnya langsung (misal <code>UtilsPrint.printHelloWorld()</code>) tanpa perlu <code>new</code>. Ingat: method <code>static</code> hanya bisa langsung memanggil member <code>static</code> lainnya.</p>
          <p><strong>Java Record (Java 16+):</strong> Cara ringkas membuat class khusus penyimpan data yang bersifat <strong>immutable</strong> (<code>private final</code>). Java otomatis membuatkan constructor, accessor method, <code>equals()</code>, <code>hashCode()</code>, dan <code>toString()</code>.</p>
        `,
        code: {
          filename: "CircleRecordDemo.java",
          content: `public record Circle(double radius) {
    public double getArea() {
        return Math.PI * radius * radius;
    }
    public double getPerimeter() {
        return 2 * Math.PI * radius;
    }
}

// Cara penggunaan:
Circle c1 = new Circle(5);
System.out.println("Radius: " + c1.radius());    // Accessor otomatis
System.out.println("Area: " + c1.getArea());
System.out.println(c1);                          // Circle[radius=5.0]`,
          output: `Radius: 5.0
Area: 78.53981633974483
Circle[radius=5.0]`
        }
      }
    ],
    exercise: {
      title: "Studi Kasus Sesi 4: Grocery Stores Management",
      description: `Rancang aplikasi manajemen toko kelontong. Setiap <code>Store</code> punya <code>id</code> (unik), <code>storeName</code>, <code>final int maxItems</code> (tidak bisa diubah), dan daftar <code>Item</code>. Setiap <code>Item</code> punya <code>id</code>, <code>name</code>, <code>brand</code>, <code>price</code>, dan <code>quantity</code>. Sediakan fitur tambah toko, tambah item, update nama toko, update item, serta hapus item/toko.`,
      solutionFilename: "GroceryStoreApp.java",
      solutionCode: `import java.util.ArrayList;

class Item {
    String id, name, brand;
    double price;
    int quantity;

    public Item(String id, String name, String brand, double price, int quantity) {
        this.id = id;
        this.name = name;
        this.brand = brand;
        this.price = price;
        this.quantity = quantity;
    }
}

class Store {
    String id;
    String name;
    final int maxItems; // Final: tidak bisa diubah setelah dibuat
    ArrayList<Item> items = new ArrayList<>();

    public Store(String id, String name, int maxItems) {
        this.id = id;
        this.name = name;
        this.maxItems = maxItems;
    }

    public boolean addItem(Item item) {
        if (items.size() >= maxItems) return false;
        items.add(item);
        return true;
    }
}

public class GroceryStoreApp {
    public static void main(String[] args) {
        Store s1 = new Store("ST01", "Mart Sejahtera", 50);
        s1.addItem(new Item("IT01", "Susu UHT", "Ultra", 7500, 20));
        s1.name = "Mart Sejahtera Baru"; // Boleh diubah
        // s1.maxItems = 100; // Error compile karena final
        System.out.println("Store: " + s1.name + " | Total item: " + s1.items.size());
    }
}`
    },
    quiz: [
      {
        q: "Manakah pernyataan yang SALAH tentang Constructor di Java?",
        options: [
          "Nama constructor harus sama dengan nama class",
          "Constructor tidak memiliki return type, termasuk void",
          "Constructor harus selalu diberi keyword static",
          "Constructor dipanggil saat objek dibuat dengan keyword new"
        ],
        answer: 2,
        explanation: "Constructor tidak boleh static karena tugasnya menginisialisasi instance (objek) baru."
      },
      {
        q: "Apa sifat utama dari Java Record?",
        options: [
          "Bisa di-extend oleh subclass lain",
          "Immutable (field otomatis private final) dan otomatis punya equals, hashCode, toString",
          "Tidak boleh memiliki method tambahan",
          "Hanya bisa menyimpan tipe data String"
        ],
        answer: 1,
        explanation: "Record bersifat final & immutable, dapat memiliki method tambahan dan mengimplementasi interface, tetapi tidak bisa di-subclass."
      }
    ]
  }
);
