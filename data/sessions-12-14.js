window.JAVA_SESSIONS = window.JAVA_SESSIONS || [];

window.JAVA_SESSIONS.push(
  /* ===================== SESSION 12 ===================== */
  {
    id: 12,
    module: "Modul 4: SOLID Principles & Proyek Akhir",
    title: "SOLID Principle I",
    shortTitle: "SOLID I: SRP, OCP & LSP",
    readTime: "14 menit",
    summary: "Mempelajari 3 prinsip pertama dari SOLID untuk kode OOP yang bersih dan mudah dikembangkan: Single Responsibility, Open/Closed, dan Liskov Substitution.",
    sections: [
      {
        id: "srp",
        title: "S — Single Responsibility Principle (SRP)",
        html: `
          <p><strong>SRP</strong> menyatakan bahwa <em>setiap class atau modul seharusnya hanya memiliki satu tanggung jawab dan satu alasan untuk berubah</em>. Jika satu class menangani penyimpanan data user sekaligus logika validasi email dan pengiriman email, mengubah aturan validasi berisiko merusak bagian lain.</p>
        `,
        code: {
          filename: "SRPExample.java",
          content: `// ❌ MELANGGAR SRP: User menyimpan data SEKALIGUS mengurus validasi
class BadUser {
    private String email, password;
    public boolean isValidEmail() { return email.contains("@"); }
    public boolean isValidPassword() { return password.length() >= 8; }
}

// ✅ MEMATUHI SRP: Pisahkan tanggung jawab ke class masing-masing
class User {
    private String name, email, password;
    public User(String name, String email, String password) {
        this.name = name; this.email = email; this.password = password;
    }
    public String getEmail() { return email; }
    public String getPassword() { return password; }
}

class UserValidator {
    public boolean isValidEmail(String email) {
        return email != null && email.contains("@");
    }
    public boolean isValidPassword(String password) {
        return password != null && password.length() >= 8;
    }
}`
        }
      },
      {
        id: "ocp",
        title: "O — Open/Closed Principle (OCP)",
        html: `
          <p><strong>OCP</strong> menyatakan bahwa entitas perangkat lunak harus <strong>Open for Extension</strong> (terbuka untuk penambahan fitur baru), tetapi <strong>Closed for Modification</strong> (tertutup untuk perubahan kode lama yang sudah stabil).</p>
          <p>Cara terbaik menerapkannya di Java adalah menggunakan <strong>Interface</strong> atau <strong>Abstract Class</strong> + Polymorphism agar kita tidak perlu terus-terusan menambah blok <code>else if (shape instanceof ...)</code> setiap kali ada bentuk baru.</p>
        `,
        code: {
          filename: "OCPExample.java",
          content: `import java.util.List;

// Kontrak Shape: jika ada Triangle baru, cukup buat class baru implements Shape!
public interface Shape {
    double calculateArea();
}

class Rectangle implements Shape {
    private double length, width;
    public Rectangle(double l, double w) { this.length = l; this.width = w; }
    @Override
    public double calculateArea() { return length * width; }
}

class Circle implements Shape {
    private double radius;
    public Circle(double r) { this.radius = r; }
    @Override
    public double calculateArea() { return Math.PI * radius * radius; }
}

// AreaCalculator TIDAK PERLU DIUBAH lagi saat ada shape baru!
class AreaCalculator {
    public double calculateTotalArea(List<Shape> shapes) {
        double total = 0;
        for (Shape s : shapes) {
            total += s.calculateArea();
        }
        return total;
    }
}`
        }
      },
      {
        id: "lsp",
        title: "L — Liskov Substitution Principle (LSP)",
        html: `
          <p><strong>LSP</strong> menyatakan bahwa <em>jika class S adalah subclass dari class T, maka objek bertipe T harus dapat digantikan oleh objek bertipe S tanpa merusak perilaku program</em>.</p>
          <p>Artinya, subclass harus tetap menghormati kontrak superclass-nya dan tidak memunculkan perilaku tak terduga (seperti melempar exception yang tidak diharapkan atau mengubah logika dasar parent). Contoh <code>AreaCalculator</code> di atas juga sudah mematuhi LSP karena setiap implementasi <code>Shape</code> (<code>Circle</code>, <code>Rectangle</code>) bisa saling menggantikan tanpa merusak perhitungan total luas.</p>
        `
      }
    ],
    quiz: [
      {
        q: "Jika setiap kali menambah metode pembayaran baru kamu harus mengedit if-else di class PaymentProcessor, prinsip SOLID mana yang dilanggar?",
        options: [
          "Single Responsibility Principle",
          "Open/Closed Principle",
          "Encapsulation",
          "Dependency Injection"
        ],
        answer: 1,
        explanation: "Kode tersebut melanggar Open/Closed Principle karena harus memodifikasi kode lama untuk menambah fitur baru, padahal seharusnya cukup menambah implementasi interface baru."
      }
    ]
  },

  /* ===================== SESSION 13 ===================== */
  {
    id: 13,
    module: "Modul 4: SOLID Principles & Proyek Akhir",
    title: "SOLID Principle II",
    shortTitle: "SOLID II: ISP & Dependency Inversion",
    readTime: "14 menit",
    summary: "Melengkapi prinsip SOLID dengan Interface Segregation Principle (ISP) dan Dependency Inversion / Dependency Injection (DIP/DI) untuk arsitektur loosely coupled.",
    sections: [
      {
        id: "isp",
        title: "I — Interface Segregation Principle (ISP)",
        html: `
          <p><strong>ISP</strong> menyatakan bahwa <em>tidak ada class yang boleh dipaksa mengimplementasikan method yang tidak digunakannya</em>. Interface yang terlalu gemuk (<em>fat interface</em>) sebaiknya dipecah menjadi beberapa interface kecil yang spesifik.</p>
        `,
        code: {
          filename: "ISPExample.java",
          content: `import java.util.List;

// ❌ Terlalu besar: BankPayment terpaksa melempar UnsupportedOperationException
//    untuk intiateLoanSettlement() dan initiateRePayment()

// ✅ Pecah menjadi interface kecil dan spesifik:
interface InitiablePayment { void initiatePayments(); }
interface StatusPayment { Object status(); }
interface ListPayment { List<Object> getPayments(); }
interface SettleablePayment { void initiateLoanSettlement(); }
interface RepayablePayment { void initiateRePayment(); }

// BankPayment hanya mengimplementasikan yang relevan
class BankPayment implements InitiablePayment, StatusPayment, ListPayment {
    @Override public void initiatePayments() { /* ... */ }
    @Override public Object status() { return "OK"; }
    @Override public List<Object> getPayments() { return List.of(); }
}

// LoanPayment hanya mengimplementasikan yang relevan
class LoanPayment implements StatusPayment, ListPayment, SettleablePayment, RepayablePayment {
    @Override public Object status() { return "ACTIVE"; }
    @Override public List<Object> getPayments() { return List.of(); }
    @Override public void initiateLoanSettlement() { /* ... */ }
    @Override public void initiateRePayment() { /* ... */ }
}`
        }
      },
      {
        id: "dip-di",
        title: "D — Dependency Inversion & Dependency Injection (DI)",
        html: `
          <p>Jika <code>MyApplication</code> langsung menulis <code>private EmailService email = new EmailService();</code> di dalamnya, terjadi <strong>hard-coded dependency</strong>: sulit diganti ke SMS/WhatsApp dan sangat sulit di-unit-test.</p>
          <p>Solusinya adalah <strong>Dependency Inversion & Dependency Injection</strong>:</p>
          <ol>
            <li>Definisikan kontrak layanan melalui interface (<code>MessageService</code>).</li>
            <li>Class konsumen (<code>MyDIApplication</code>) bergantung pada interface dan menerima service lewat constructor (<em>Constructor Injection</em>), bukan membuat sendiri dengan <code>new</code>.</li>
            <li>Gunakan <strong>Injector</strong> (<code>EmailServiceInjector</code>, <code>SMSServiceInjector</code>) untuk menyuntikkan implementasi konkretnya.</li>
          </ol>
        `,
        code: {
          filename: "DependencyInjectionDemo.java",
          content: `// 1. Service Contract & Implementations
interface MessageService {
    void sendMessage(String msg, String rec);
}

class EmailServiceImpl implements MessageService {
    @Override
    public void sendMessage(String msg, String rec) {
        System.out.println("Email sent to " + rec + " with Message=" + msg);
    }
}

class SMSServiceImpl implements MessageService {
    @Override
    public void sendMessage(String msg, String rec) {
        System.out.println("SMS sent to " + rec + " with Message=" + msg);
    }
}

// 2. Consumer bergantung pada abstraksi MessageService
interface Consumer { void processMessages(String msg, String rec); }

class MyDIApplication implements Consumer {
    private final MessageService service;

    public MyDIApplication(MessageService svc) { // Dependency Injection
        this.service = svc;
    }

    @Override
    public void processMessages(String msg, String rec) {
        this.service.sendMessage(msg, rec);
    }
}

// 3. Injector
interface MessageServiceInjector { Consumer getConsumer(); }

class EmailServiceInjector implements MessageServiceInjector {
    @Override
    public Consumer getConsumer() {
        return new MyDIApplication(new EmailServiceImpl());
    }
}

class SMSServiceInjector implements MessageServiceInjector {
    @Override
    public Consumer getConsumer() {
        return new MyDIApplication(new SMSServiceImpl());
    }
}`,
          output: `Email sent to pankaj@abc.com with Message=Hi Pankaj
SMS sent to 4088888888 with Message=Hi Pankaj`
        }
      }
    ],
    quiz: [
      {
        q: "Apa tanda utama sebuah kode melanggar Interface Segregation Principle (ISP)?",
        options: [
          "Class memiliki banyak getter dan setter",
          "Class terpaksa menulis implementasi kosong atau UnsupportedOperationException pada method dari interface yang diimplementasikannya",
          "Program menggunakan lebih dari 2 package",
          "Method menggunakan Generics"
        ],
        answer: 1,
        explanation: "Jika sebuah class terpaksa membuang/melempar exception pada method interface karena tidak relevan, berarti interface tersebut terlalu gemuk dan perlu dipecah."
      },
      {
        q: "Keuntungan utama Dependency Injection (DI) adalah...",
        options: [
          "Menghilangkan semua interface dari proyek",
          "Menghapus hard-coded dependency sehingga aplikasi loosely coupled, mudah diperluas, dan mudah diuji (mocking)",
          "Membuat semua variabel menjadi public",
          "Menjalankan kode tanpa kompilasi"
        ],
        answer: 1,
        explanation: "Dengan menyuntikkan dependensi melalui abstraksi (interface), kita bisa mengganti implementasi (misal Email -> SMS -> Mock untuk testing) tanpa mengubah class konsumen."
      }
    ]
  },

  /* ===================== SESSION 14 ===================== */
  {
    id: 14,
    module: "Modul 4: SOLID Principles & Proyek Akhir",
    title: "Review II — YouTube Simulator",
    shortTitle: "Review II: Proyek YouTube Simulator",
    readTime: "12 menit",
    summary: "Proyek akhir yang menyatukan Inheritance, Polymorphism, Abstract Class, Interface (ISP), Generics, dan Validasi dalam aplikasi YouTube Simulator.",
    sections: [
      {
        id: "arsitektur-youtube",
        title: "Desain OOP: Abstract Class + Interface",
        html: `
          <p>Dalam studi kasus <strong>YouTube Simulator</strong>, ada 3 jenis media: <code>AudioFile</code>, <code>VideoFile</code>, dan <code>LiveStream</code>.</p>
          <ul>
            <li>Ketiganya berbagi atribut <code>title</code>, <code>description</code>, serta method <code>showInfo()</code> dan <code>play()</code> &rarr; cocok dijadikan <strong>Abstract Class <code>Media</code></strong>.</li>
            <li>Hanya <code>AudioFile</code> dan <code>VideoFile</code> yang punya <code>duration</code> serta bisa <code>skipForward()</code> dan <code>skipBackward()</code> (<code>LiveStream</code> tidak bisa di-skip!) &rarr; sesuai <strong>ISP</strong>, pisahkan kemampuan skip ke <strong>Interface <code>Skippable</code></strong>!</li>
          </ul>
          <div class="diagram-box">
            <div class="uml-grid">
              <div class="uml-box">
                <div class="uml-head">&laquo;abstract&raquo; Media</div>
                <div class="uml-body"># title: String<br># description: String</div>
                <div class="uml-body">+ play(): void<br>+ showInfo(): String</div>
              </div>
              <div class="uml-box">
                <div class="uml-head">&laquo;interface&raquo; Skippable</div>
                <div class="uml-body">+ skipForward(): void<br>+ skipBackward(): void</div>
              </div>
              <div class="uml-box">
                <div class="uml-head">Implementasi</div>
                <div class="uml-body"><code>AudioFile</code> extends Media implements Skippable</div>
                <div class="uml-body"><code>VideoFile</code> extends Media implements Skippable</div>
                <div class="uml-body"><code>LiveStream</code> extends Media</div>
              </div>
            </div>
          </div>
        `
      },
      {
        id: "fitur-youtube",
        title: "Spesifikasi Menu YouTube Simulator",
        html: `
          <ol>
            <li><strong>Add Media:</strong> Submenu pilih AudioFile / VideoFile / LiveStream. Validasi Title (3–30 karakter), Description (5–50 karakter), dan Duration (10–999 detik khusus Audio/Video).</li>
            <li><strong>Play Media:</strong> Pilih media dari daftar. Untuk Audio/Video, setiap diputar waktu bermain naik +10 detik, dan tampilkan opsi <code>1: skip forward (+5s)</code>, <code>2: skip backward (-5s)</code>, <code>0: back</code>. Untuk LiveStream hanya tampilkan judul, deskripsi, dan <code>0: back</code>. Catat ke Watch History.</li>
            <li><strong>Watch History:</strong> Tampilkan riwayat tontonan dan izinkan user menghapus riwayat berdasarkan indeks (1-based).</li>
            <li><strong>Exit:</strong> Keluar program.</li>
          </ol>
        `
      }
    ],
    exercise: {
      title: "Implementasi Lengkap: YouTube Simulator",
      description: `Berikut adalah arsitektur lengkap berbasis Abstract Class, Interface, Polymorphism, dan <code>instanceof</code> untuk YouTube Simulator.`,
      solutionFilename: "YouTubeSimulator.java",
      solutionCode: `import java.util.ArrayList;
import java.util.Scanner;

interface Skippable {
    void skipForward();
    void skipBackward();
}

abstract class Media {
    protected String title;
    protected String description;

    public Media(String title, String description) {
        this.title = title;
        this.description = description;
    }

    public abstract String getTypeLabel();
    public abstract void play();
    public abstract String showInfo();
    public abstract String historyLabel();

    protected static String formatTime(int seconds) {
        return String.format("%02d:%02d", seconds / 60, seconds % 60);
    }
}

abstract class RecordedMedia extends Media implements Skippable {
    protected int duration;
    protected int currentTime = 0;

    public RecordedMedia(String title, String description, int duration) {
        super(title, description);
        this.duration = duration;
    }

    @Override
    public void play() {
        currentTime = Math.min(duration, currentTime + 10);
    }

    @Override
    public void skipForward() {
        currentTime = Math.min(duration, currentTime + 5);
    }

    @Override
    public void skipBackward() {
        currentTime = Math.max(0, currentTime - 5);
    }

    @Override
    public String showInfo() {
        return getTypeLabel() + ": " + title + " (" + formatTime(duration) + ")";
    }

    @Override
    public String historyLabel() {
        return getTypeLabel() + ": " + title + " (played at " + formatTime(currentTime) + ")";
    }
}

class AudioFile extends RecordedMedia {
    public AudioFile(String t, String d, int dur) { super(t, d, dur); }
    @Override public String getTypeLabel() { return "Audio"; }
}

class VideoFile extends RecordedMedia {
    public VideoFile(String t, String d, int dur) { super(t, d, dur); }
    @Override public String getTypeLabel() { return "Video"; }
}

class LiveStream extends Media {
    public LiveStream(String t, String d) { super(t, d); }
    @Override public String getTypeLabel() { return "LiveStream"; }
    @Override public void play() { /* Live stream tidak punya progress waktu */ }
    @Override public String showInfo() { return "LiveStream: " + title; }
    @Override public String historyLabel() { return "LiveStream: " + title; }
}

public class YouTubeSimulator {
    static Scanner sc = new Scanner(System.in);
    static ArrayList<Media> library = new ArrayList<>();
    static ArrayList<String> history = new ArrayList<>();

    public static void main(String[] args) {
        // Sample data awal agar langsung bisa dicoba
        library.add(new AudioFile("All I Want for Christmas", "Christmas song by Mariah Carey", 120));
        library.add(new LiveStream("The Eras Tour Live", "Taylor Swift's Eras Tour in Singapore"));

        while (true) {
            System.out.println("\\nYoutube\\n-----------------");
            System.out.println("1. Add Media\\n2. Play Media\\n3. Watch History\\n4. Exit");
            System.out.print("Choose: ");
            int ch = Integer.parseInt(sc.nextLine().trim());
            if (ch == 1) addMedia();
            else if (ch == 2) playMedia();
            else if (ch == 3) watchHistory();
            else if (ch == 4) break;
        }
    }

    static void addMedia() {
        System.out.println("1. Add Audio File | 2. Add Video File | 3. Add Live Stream | 4. Back");
        int type = Integer.parseInt(sc.nextLine().trim());
        if (type < 1 || type > 3) return;

        System.out.print("Title (3-30 chars): ");
        String title = sc.nextLine().trim();
        System.out.print("Description (5-50 chars): ");
        String desc = sc.nextLine().trim();

        if (type == 3) {
            library.add(new LiveStream(title, desc));
        } else {
            System.out.print("Duration (10-999s): ");
            int dur = Integer.parseInt(sc.nextLine().trim());
            library.add(type == 1 ? new AudioFile(title, desc, dur) : new VideoFile(title, desc, dur));
        }
        System.out.println("Media added!");
    }

    static void playMedia() {
        if (library.isEmpty()) { System.out.println("No media!"); return; }
        for (int i = 0; i < library.size(); i++) {
            System.out.printf("[%d] %s%n", i + 1, library.get(i).showInfo());
        }
        System.out.print("Choose index: ");
        int idx = Integer.parseInt(sc.nextLine().trim()) - 1;
        if (idx < 0 || idx >= library.size()) return;

        Media m = library.get(idx);
        m.play();
        history.add(m.historyLabel());

        while (true) {
            System.out.println("\\nNow Playing: " + m.title);
            System.out.println(m.description);
            if (m instanceof RecordedMedia rm) {
                System.out.println("Current play at " + Media.formatTime(rm.currentTime)
                        + "/" + Media.formatTime(rm.duration));
                System.out.print("Choose (0: back | 1: skip forward | 2: skip backward): ");
                int act = Integer.parseInt(sc.nextLine().trim());
                if (act == 1) rm.skipForward();
                else if (act == 2) rm.skipBackward();
                else break;
            } else {
                System.out.print("Choose (0: back): ");
                sc.nextLine();
                break;
            }
        }
    }

    static void watchHistory() {
        if (history.isEmpty()) { System.out.println("No watch history!"); return; }
        for (int i = 0; i < history.size(); i++) {
            System.out.printf("[%d] %s%n", i + 1, history.get(i));
        }
        System.out.print("Index to delete (0: back): ");
        int idx = Integer.parseInt(sc.nextLine().trim());
        if (idx >= 1 && idx <= history.size()) {
            history.remove(idx - 1);
            System.out.println("History deleted!");
        }
    }
}`
    },
    quiz: [
      {
        q: "Mengapa pada YouTube Simulator method skipForward() dan skipBackward() diletakkan di interface Skippable dan bukan di abstract class Media?",
        options: [
          "Karena abstract class tidak boleh punya method",
          "Karena LiveStream tidak bisa di-skip, sehingga memisahkan ke interface mematuhi Interface Segregation Principle (ISP)",
          "Karena hanya interface yang bisa dipanggil dari main()",
          "Supaya VideoFile tidak perlu mewarisi Media"
        ],
        answer: 1,
        explanation: "Dengan memisahkan kemampuan skip ke interface Skippable, LiveStream tidak dipaksa mengimplementasikan method yang tidak relevan dengannya."
      }
    ]
  }
);
