import type { Exam } from '../types/quiz'

export const EXAM_2: Exam = {
  id: 'de-2',
  title: 'Đề 2 — Bộ câu hỏi song ngữ',
  subtitle: 'Phần 2 · 52 câu',
  badge: 'ĐỀ 02',
  description:
    'Tập trung vào Socket TCP, Java Exceptions & Thread, Interface/Inheritance, React Native, AWS DynamoDB/EC2/GCP và PMBOK.',
  questions: [
    {
      id: 1,
      originalNumber: 1,
      questionEn: 'Which of the following is not part of the triple constraint of project management?',
      questionVi: 'Yếu tố nào sau đây KHÔNG nằm trong bộ ba ràng buộc (triple constraint) của quản lý dự án?',
      options: [
        {
          id: 'a',
          textEn: 'Meeting cost goals (triple constraint project management)',
          textVi: 'Đáp ứng mục tiêu về chi phí (thuộc bộ ba ràng buộc quản lý dự án)',
        },
        {
          id: 'b',
          textEn: 'Meeting scope goals (triple constraint project management)',
          textVi: 'Đáp ứng mục tiêu về phạm vi (thuộc bộ ba ràng buộc quản lý dự án)',
        },
        { id: 'c', textEn: 'Meeting communications goals', textVi: 'Đáp ứng mục tiêu về giao tiếp' },
        {
          id: 'd',
          textEn: 'Meeting time goals (triple constraint project management)',
          textVi: 'Đáp ứng mục tiêu về thời gian (thuộc bộ ba ràng buộc quản lý dự án)',
        },
      ],
      correctIds: ['c'],
    },
    {
      id: 2,
      originalNumber: 2,
      questionEn:
        'Question: In Socket TCP programming, when you want to receive data from the Client sent to the Server through the input stream (InputStream), which method to use?',
      questionVi:
        'Trong lập trình Socket TCP, khi bạn muốn nhận dữ liệu từ Client gửi đến Server thông qua luồng đầu vào (InputStream), bạn dùng phương thức nào?',
      options: [
        { id: 'a', textEn: 'send()', textVi: 'Phương thức send() (gửi dữ liệu)' },
        { id: 'b', textEn: 'receive()', textVi: 'Phương thức receive()' },
        { id: 'c', textEn: 'write()', textVi: 'Phương thức write() (ghi dữ liệu ra luồng đầu ra)' },
        { id: 'd', textEn: 'read()', textVi: 'Phương thức read() (đọc dữ liệu từ InputStream)' },
      ],
      correctIds: ['d'],
    },
    {
      id: 3,
      originalNumber: 3,
      questionEn: 'Question: Enter your email address in the Bcc - Blind Carbon Copy field?',
      questionVi: 'Nhập địa chỉ email vào trường Bcc (Blind Carbon Copy - Bản sao ẩn) có tác dụng gì?',
      options: [
        {
          id: 'a',
          textEn: 'Send a copy of the email to the recipient, allowing all other recipients to see this email address',
          textVi: 'Gửi một bản sao email đến người nhận, cho phép tất cả những người nhận khác thấy địa chỉ email này',
        },
        {
          id: 'b',
          textEn: 'Send a copy of the email to the recipient, preventing other recipients from seeing this email address',
          textVi: 'Gửi một bản sao email đến người nhận, đồng thời ẩn địa chỉ email này đối với những người nhận khác',
        },
        {
          id: 'c',
          textEn: 'Copy the email into a confidential copy for archiving',
          textVi: 'Sao chép email thành một bản mật để lưu trữ',
        },
      ],
      correctIds: ['b'],
    },
    {
      id: 4,
      originalNumber: 4,
      questionEn: '____ is the application of knowledge, skills, tools, and techniques to project activities to meet project requirements.',
      questionVi: '____ là việc áp dụng kiến thức, kỹ năng, công cụ và kỹ thuật vào các hoạt động của dự án nhằm đáp ứng các yêu cầu dự án.',
      options: [
        { id: 'a', textEn: 'Project portfolio management', textVi: 'Quản lý danh mục dự án' },
        { id: 'b', textEn: 'Project management', textVi: 'Quản lý dự án' },
        { id: 'c', textEn: 'Program management', textVi: 'Quản lý chương trình' },
        { id: 'd', textEn: 'Requirements management', textVi: 'Quản lý yêu cầu' },
      ],
      correctIds: ['b'],
    },
    {
      id: 5,
      originalNumber: 5,
      questionEn: 'What is the resulting value of b?',
      questionVi: 'Giá trị kết quả của biến b là bao nhiêu?',
      code: `int a = 10, b = 20, c;
b *= a + 5;`,
      options: [
        { id: 'A', textEn: '180', textVi: '180' },
        { id: 'B', textEn: '330', textVi: '330' },
        { id: 'C', textEn: '300', textVi: '300' },
        { id: 'D', textEn: '130', textVi: '130' },
      ],
      correctIds: ['C'],
      note: 'b *= a + 5 tương đương b = b * (a + 5) = 20 * (10 + 5) = 20 * 15 = 300.',
    },
    {
      id: 6,
      originalNumber: 6,
      questionEn: 'In Java, what is the output of the following program?',
      questionVi: 'Trong Java, kết quả đầu ra của chương trình sau đây là gì?',
      code: `package p;
public class A {
}

package p.sub;
public class B extends A{
    public static void main(String[] args) {
        System.out.println("Class B");
    }
}`,
      options: [
        { id: 'A', textEn: 'Error at run time', textVi: 'Lỗi khi chạy chương trình (run time)' },
        { id: 'B', textEn: 'Throws an exception', textVi: 'Ném ra một ngoại lệ (exception)' },
        { id: 'C', textEn: 'Class B', textVi: 'In ra "Class B"' },
        { id: 'D', textEn: 'Error at compile time', textVi: 'Lỗi khi biên dịch (compile time)' },
      ],
      correctIds: ['D'],
      note: 'Một file Java không thể khai báo 2 lệnh package, đồng thời class B ở package p.sub muốn kế thừa class A ở package p thì cần import p.A.',
    },
    {
      id: 7,
      originalNumber: 7,
      questionEn: 'Consider the following code:',
      questionVi: 'Xét đoạn mã sau đây:',
      code: `class BaseClass{
    static {
        System .out.print ("super ");
    }
}
class Class1{
    static {
        System .out.print ("one ");
    }
}
class Class2 extends BaseClass{
    static {
        System .out.print ("two ");
    }
}
public class Main{
    public static void main (String [] args){
        Class1 cls1 = null;
        Class2 cls2 = new Class2 ();
    }
}`,
      options: [
        { id: 'A', textEn: 'It will print super and two', textVi: 'Chương trình sẽ in ra "super" và "two"' },
        { id: 'B', textEn: 'It will print two and super', textVi: 'Chương trình sẽ in ra "two" và "super"' },
        { id: 'C', textEn: 'It will print one, two and super', textVi: 'Chương trình sẽ in ra "one", "two" và "super"' },
        { id: 'D', textEn: 'None of the above', textVi: 'Không có đáp án nào ở trên' },
        { id: 'E', textEn: 'It will print one, super and two', textVi: 'Chương trình sẽ in ra "one", "super" và "two"' },
      ],
      correctIds: ['A'],
      note: 'Khai báo Class1 cls1 = null; không nạp lớp Class1 nên khối static của Class1 không chạy. Khi gọi new Class2(), JVM nạp BaseClass trước ("super ") rồi mới nạp Class2 ("two ").',
    },
    {
      id: 8,
      originalNumber: 8,
      questionEn: 'What is the value of sum after executing this loop?',
      questionVi: 'Giá trị của biến sum sau khi thực thi vòng lặp sau là bao nhiêu?',
      code: `for (int i = 0, sum = 0; i < 10; i += 3)
    sum += i;`,
      options: [
        { id: 'A', textEn: '17', textVi: '17' },
        { id: 'B', textEn: '9', textVi: '9' },
        { id: 'C', textEn: '20', textVi: '20' },
        { id: 'D', textEn: '18', textVi: '18' },
      ],
      correctIds: ['D'],
      note: 'Trong bản gốc, đáp án B. 9 bị in đậm nhầm, còn đáp án D. 18 được tô vàng. Tính toán đúng: i = 0, 3, 6, 9 → sum = 0 + 3 + 6 + 9 = 18 (đáp án D đúng).',
    },
    {
      id: 9,
      originalNumber: 9,
      questionEn: 'What will the following code print when compiled and run?',
      questionVi: 'Đoạn mã sau sẽ in ra gì khi được biên dịch và chạy?',
      code: `import java.util.ArrayList;
public class Main {
    public static void main (String [] args) throws Exception {
        ArrayList<String> arr = new ArrayList<>();
        arr.add("aaa");
        arr.add("bbb");
        System .out.println (arr.get(arr.size()));
    }
}`,
      options: [
        { id: 'A', textEn: 'It will throw an IndexOutOfBoundsException at run time.', textVi: 'Sẽ ném ra ngoại lệ IndexOutOfBoundsException tại thời điểm chạy.' },
        { id: 'B', textEn: 'bbb', textVi: 'In ra "bbb"' },
        { id: 'C', textEn: 'It will not compile.', textVi: 'Sẽ không biên dịch được.' },
        { id: 'D', textEn: 'null', textVi: 'In ra null' },
        { id: 'E', textEn: 'It will throw a NullPointerException at run time.', textVi: 'Sẽ ném ra ngoại lệ NullPointerException tại thời điểm chạy.' },
      ],
      correctIds: ['A'],
      note: 'arr có 2 phần tử ở chỉ số 0 và 1; arr.size() trả về 2 nên arr.get(2) bị vượt ngoài chỉ số hợp lệ.',
    },
    {
      id: 10,
      originalNumber: 10,
      questionEn: 'Giving the following a collection of students. Each student has attributes: student id, name, math score, physics score, chemistry score.',
      questionVi: 'Cho tập hợp các sinh viên sau đây. Mỗi sinh viên có các thuộc tính: mã sinh viên, tên, điểm toán, điểm lý, điểm hóa.',
      code: `class Student {
    private String id;
    private String name;
    private double math;
    private double physics;
    private double chemistry;
    public Student(String id, String name, double math, double physics, double chemistry) {
        // Assign values to attributes
    }
    // Other constructors, setters and getters
}

Set<Student> students = new HashSet<>();
students.add(new Student("001", "John", 8.0, 7.0, 6.0));
students.add(new Student("002", "Peter", 7.5, 6.0, 5.0));
students.add(new Student("003", "Mary", 3.0, 4.0, 4.0));
students.add(new Student("004", "Jane", 9.0, 7.0, 6.0));
students.add(new Student("005", "Henry", 4.0, 3.0, 2.0));
students.add(new Student("006", "Paul", 3.0, 3.5, 4.0));
students.add(new Student("007", "Adam", 8.0, 5.5, 6.5));`,
      questionEnAfterCode: 'What is the return of the result of the following method? (Choose the best answer)',
      questionViAfterCode: 'Kết quả trả về của phương thức sau đây là gì? (Chọn đáp án đúng nhất)',
      code2: `public int getNoOfStudents() {
    double temp = students.stream()
        .mapToDouble(sv -> sv.getMath())
        .average()
        .getAsDouble();

    return (int)students.stream()
        .filter(st -> st.getMath() >= temp)
        .count();
}`,
      options: [
        {
          id: 'A',
          textEn: 'The method is error, because of casting from long (8 bytes) to int (4 bytes)',
          textVi: 'Phương thức bị lỗi vì ép kiểu từ long (8 byte) sang int (4 byte).',
        },
        { id: 'B', textEn: 'Number of students returned is 4.', textVi: 'Số lượng sinh viên trả về là 4.' },
        {
          id: 'C',
          textEn: 'Number of students with math scores greater than or equal to the average math score of all students.',
          textVi: 'Số lượng sinh viên có điểm toán lớn hơn hoặc bằng điểm toán trung bình của tất cả sinh viên.',
        },
        { id: 'D', textEn: 'Number of students with math scores.', textVi: 'Số lượng sinh viên có điểm toán.' },
      ],
      correctIds: ['C'],
      note: 'Câu này trong đề gốc chọn C (mô tả ý nghĩa phương thức), khác với Phần 1 (câu 47) vốn tô đáp án B (giá trị số 4).',
    },
    {
      id: 11,
      originalNumber: 11,
      questionEn: 'In Java, what is the result after compiling and running the following program?',
      questionVi: 'Trong Java, kết quả sau khi biên dịch và chạy chương trình sau là gì?',
      code: `//MyException1.java
class MyException1 extends Exception{}

//MyException2.java
class MyException2 extends MyException1 {}

//MyApp.java
public class MyApp{
    public static void main (String [] args){
        try{
            throw new MyException2 ();
        }catch (MyException1 e) {
            System.out.println ("Exception1");
        }catch (Exception e) {
            System.out.println("Exception");
        }finally{
            System .out.println ("Finally");
        }
    }
}`,
      options: [
        { id: 'A', textEn: 'Exception1 / Finally', textVi: 'In ra "Exception1" rồi xuống dòng in "Finally"' },
        { id: 'B', textEn: 'Exception / Finally', textVi: 'In ra "Exception" rồi xuống dòng in "Finally"' },
        { id: 'C', textEn: 'Exception1 / Exception / Finally', textVi: 'In ra "Exception1", "Exception" và "Finally"' },
        { id: 'D', textEn: 'Finally', textVi: 'Chỉ in ra "Finally"' },
      ],
      correctIds: ['A'],
      note: 'MyException2 kế thừa MyException1 nên khối catch (MyException1 e) sẽ bắt được ngoại lệ này (bỏ qua catch Exception), sau đó khối finally luôn được thực thi.',
    },
    {
      id: 12,
      originalNumber: 12,
      questionEn: 'A statement for a constructor that invokes the no-args, default constructor in its superclass is:',
      questionVi: 'Câu lệnh trong hàm khởi tạo (constructor) dùng để gọi constructor mặc định không tham số của lớp cha là:',
      options: [
        { id: 'a', textEn: 'super();', textVi: 'super();' },
        { id: 'b', textEn: 'this', textVi: 'Từ khóa this' },
        { id: 'c', textEn: 'descendent classes can not call constructors of their superclass.', textVi: 'Các lớp con không thể gọi constructor của lớp cha.' },
        { id: 'd', textEn: 'this.constructor();', textVi: 'this.constructor();' },
      ],
      correctIds: ['a'],
    },
    {
      id: 13,
      originalNumber: 13,
      questionEn: 'What language does Flutter framework use?',
      questionVi: 'Framework Flutter sử dụng ngôn ngữ lập trình nào?',
      options: [
        { id: 'a', textEn: 'Java', textVi: 'Java' },
        { id: 'b', textEn: 'Dart', textVi: 'Dart' },
        { id: 'c', textEn: 'Flutter', textVi: 'Flutter' },
        { id: 'd', textEn: 'Groove', textVi: 'Groove' },
      ],
      correctIds: ['b'],
    },
    {
      id: 14,
      originalNumber: 14,
      questionEn: 'What will the following code print when compiled and run?',
      questionVi: 'Đoạn mã sau sẽ in ra gì khi được biên dịch và chạy?',
      code: `import java.util.ArrayList;
public class Main {
    public static void main (String [] args) throws Exception {
        ArrayList<String> arr = new ArrayList<>();
        arr.add("aaa");
        arr.add("bbb");
        System .out.println (arr.get(arr.size()));
    }
}`,
      options: [
        { id: 'A', textEn: 'null', textVi: 'In ra null' },
        { id: 'B', textEn: 'It will throw an IndexOutOfBoundsException at run time.', textVi: 'Sẽ ném ra ngoại lệ IndexOutOfBoundsException tại thời điểm chạy.' },
        { id: 'C', textEn: 'It will not compile.', textVi: 'Sẽ không biên dịch được.' },
        { id: 'D', textEn: 'It will throw a NullPointerException at run time.', textVi: 'Sẽ ném ra ngoại lệ NullPointerException tại thời điểm chạy.' },
        { id: 'E', textEn: 'bbb', textVi: 'In ra "bbb"' },
      ],
      correctIds: ['B'],
    },
    {
      id: 15,
      originalNumber: 15,
      questionEn: 'How to suspend the current thread for the specified amount of time?',
      questionVi: 'Làm thế nào để tạm dừng luồng (thread) hiện tại trong một khoảng thời gian xác định?',
      options: [
        { id: 'a', textEn: 'Use stop(long millis) method', textVi: 'Dùng phương thức stop(long millis)' },
        { id: 'b', textEn: 'Use yield(long millis) method', textVi: 'Dùng phương thức yield(long millis)' },
        { id: 'c', textEn: 'Use join(long millis) method', textVi: 'Dùng phương thức join(long millis)' },
        { id: 'd', textEn: 'Use the sleep(long millis) method', textVi: 'Dùng phương thức sleep(long millis)' },
      ],
      correctIds: ['d'],
    },
    {
      id: 16,
      originalNumber: 16,
      questionEn: 'In Java, what is the default method in an interface? (Choose all correct answers)',
      questionVi: 'Trong Java, phương thức mặc định (default method) trong interface là gì? (Chọn tất cả đáp án đúng)',
      multiSelect: true,
      requiredCount: 3,
      options: [
        {
          id: 'A',
          textEn: 'A default method in an interface is a method that has been implemented explicitly(rõ ràng).',
          textVi: 'Phương thức default trong interface là một phương thức đã được cài đặt (viết thân hàm) rõ ràng.',
        },
        {
          id: 'B',
          textEn: 'Subclasses can override a default method in an interface.',
          textVi: 'Các lớp con có thể ghi đè (override) phương thức default trong interface.',
        },
        {
          id: 'C',
          textEn: 'A default method in an interface has the default keyword.',
          textVi: 'Phương thức default trong interface có từ khóa default.',
        },
        {
          id: 'D',
          textEn: 'Subclasses cannot override a static method in an interface.',
          textVi: 'Các lớp con không thể ghi đè phương thức static trong interface. (Không liên quan trực tiếp đến default method nên không được chọn trong đề gốc)',
        },
      ],
      correctIds: ['A', 'B', 'C'],
    },
    {
      id: 17,
      originalNumber: 17,
      questionEn: 'How many ways to access Amazon EC2(Elastic Compute Cloud)?',
      questionVi: 'Có bao nhiêu cách để truy cập Amazon EC2 (Elastic Compute Cloud)?',
      options: [
        { id: 'a', textEn: '1', textVi: '1 cách' },
        { id: 'b', textEn: '3', textVi: '3 cách (Management Console, CLI, SDKs)' },
        { id: 'c', textEn: '2', textVi: '2 cách' },
        { id: 'd', textEn: '4', textVi: '4 cách' },
      ],
      correctIds: ['b'],
    },
    {
      id: 18,
      originalNumber: 18,
      questionEn:
        'Which of the following procedures describes the most effective method of communicating conflict resolution when two of your colleagues are in conflict?',
      questionVi:
        'Quy trình nào sau đây mô tả phương pháp hiệu quả nhất để giao tiếp giải quyết xung đột khi hai đồng nghiệp của bạn đang mâu thuẫn?',
      options: [
        { id: 'a', textEn: 'Listen – Ask questions to gather information – Offer solutions', textVi: 'Lắng nghe – Đặt câu hỏi để thu thập thông tin – Đưa ra giải pháp' },
        { id: 'b', textEn: 'Ask a question – Give a solution – Thanks', textVi: 'Đặt câu hỏi – Đưa ra giải pháp – Cảm ơn' },
        { id: 'c', textEn: 'Ask questions – Listen – Provide solutions', textVi: 'Đặt câu hỏi – Lắng nghe – Cung cấp giải pháp' },
        { id: 'd', textEn: 'Invite to sit – Listen – Offer solutions', textVi: 'Mời ngồi – Lắng nghe – Đưa ra giải pháp' },
        {
          id: 'e',
          textEn: 'Split – Drink water – Listen – Ask questions – Offer solutions',
          textVi: 'Tách ra – Uống nước – Lắng nghe – Đặt câu hỏi – Đưa ra giải pháp',
        },
      ],
      correctIds: ['a'],
    },
    {
      id: 19,
      originalNumber: 19,
      questionEn: 'Which HTML attribute is used to define inline styles?',
      questionVi: 'Thuộc tính HTML nào được dùng để định nghĩa kiểu dáng nội tuyến (inline styles)?',
      options: [
        { id: 'a', textEn: 'class', textVi: 'Thuộc tính class' },
        { id: 'b', textEn: 'style', textVi: 'Thuộc tính style' },
        { id: 'c', textEn: 'id', textVi: 'Thuộc tính id' },
        { id: 'd', textEn: 'styles', textVi: 'Thuộc tính styles' },
      ],
      correctIds: ['b'],
    },
    {
      id: 20,
      originalNumber: 20,
      questionEn: 'What is Flutter framework?',
      questionVi: 'Framework Flutter là gì?',
      options: [
        { id: 'a', textEn: 'Web Framework', textVi: 'Framework phát triển Web' },
        { id: 'b', textEn: 'Programming Language', textVi: 'Ngôn ngữ lập trình' },
        { id: 'c', textEn: 'Javascript Framework', textVi: 'Framework JavaScript' },
        { id: 'd', textEn: 'Mobile UI Framework', textVi: 'Framework giao diện di động (Mobile UI Framework)' },
      ],
      correctIds: ['d'],
    },
    {
      id: 21,
      originalNumber: 21,
      questionEn: 'DynamoDB is a service provided by...',
      questionVi: 'DynamoDB là dịch vụ được cung cấp bởi...',
      options: [
        { id: 'a', textEn: 'IBM', textVi: 'IBM' },
        { id: 'b', textEn: 'Microsoft', textVi: 'Microsoft' },
        { id: 'c', textEn: 'Oracle', textVi: 'Oracle' },
        { id: 'd', textEn: 'AWS (Amazone Web Services)', textVi: 'AWS (Amazon Web Services)' },
      ],
      correctIds: ['d'],
    },
    {
      id: 22,
      originalNumber: 22,
      questionEn: 'What does Mobile First mean?',
      questionVi: 'Mobile First (Ưu tiên di động) có nghĩa là gì?',
      options: [
        { id: 'a', textEn: 'Make web apps after mobile apps', textVi: 'Xây dựng ứng dụng web sau ứng dụng di động' },
        { id: 'b', textEn: 'Programming Language', textVi: 'Ngôn ngữ lập trình' },
        { id: 'c', textEn: 'Hybrid mobile app development', textVi: 'Phát triển ứng dụng di động lai' },
        {
          id: 'd',
          textEn: 'Mobile first shifts the paradigm of a Web-site user experience',
          textVi: 'Mobile First làm thay đổi mô hình/tư duy thiết kế trải nghiệm người dùng của website',
        },
      ],
      correctIds: ['d'],
    },
    {
      id: 23,
      originalNumber: 23,
      questionEn: '______ refer(s) to all the work involved in creating the products of the project and the processes used to create them.',
      questionVi: '______ đề cập đến toàn bộ công việc liên quan đến việc tạo ra các sản phẩm của dự án và các quy trình được dùng để tạo ra chúng.',
      options: [
        { id: 'a', textEn: 'Milestones', textVi: 'Các cột mốc (Milestones)' },
        { id: 'b', textEn: 'Scope', textVi: 'Phạm vi dự án (Scope)' },
        { id: 'c', textEn: 'Product development', textVi: 'Phát triển sản phẩm' },
        { id: 'd', textEn: 'Deliverables', textVi: 'Các sản phẩm bàn giao (Deliverables)' },
      ],
      correctIds: ['b'],
    },
    {
      id: 24,
      originalNumber: 24,
      questionEn: 'Which framework to develop Hybrid App?',
      questionVi: 'Framework nào dùng để phát triển ứng dụng lai (Hybrid App)?',
      options: [
        { id: 'a', textEn: 'Flutter', textVi: 'Flutter' },
        { id: 'b', textEn: 'React Native', textVi: 'React Native' },
        { id: 'c', textEn: 'All of above', textVi: 'Tất cả các đáp án trên' },
        { id: 'd', textEn: 'NativeScript', textVi: 'NativeScript' },
      ],
      correctIds: ['c'],
    },
    {
      id: 25,
      originalNumber: 25,
      questionEn: 'What is wrong with this code?',
      questionVi: 'Đoạn mã sau đây bị lỗi ở đâu?',
      code: `int i, j, sum;
i = 100;
sum = i + j;`,
      options: [
        {
          id: 'A',
          textEn: "You can't declare and initialize a variable in the same line of code",
          textVi: 'Bạn không thể khai báo và khởi tạo biến trên cùng một dòng lệnh',
        },
        { id: 'B', textEn: 'The value of j is not initialized', textVi: 'Giá trị của biến j chưa được khởi tạo' },
        { id: 'C', textEn: "You can't initialize the variable i to 100", textVi: 'Bạn không thể khởi tạo biến i bằng 100' },
        { id: 'D', textEn: 'Nothing is wrong', textVi: 'Không có gì sai' },
      ],
      correctIds: ['B'],
    },
    {
      id: 26,
      originalNumber: 26,
      questionEn: 'What are the print methods in the following code called? And what is the result printed on the screen?',
      questionVi: 'Các phương thức print trong đoạn mã sau được gọi là gì? Và kết quả in ra màn hình là gì?',
      code: `public class Main {
    public static void main ( String args [ ] ){
        Main m = new Main();
        m.print();
        m.print('a');
    }
    void print( ) {
        System.out.println("print");
    }
    void print(char a) {
        System.out.println("print " + a);
    }
}`,
      options: [
        {
          id: 'A',
          textEn: 'Method overloading / print / print a',
          textVi: 'Nạp chồng phương thức (Method overloading) — In ra: "print" và "print a"',
        },
        {
          id: 'B',
          textEn: 'Method overriding ... (bị cắt mất phần còn lại trong ảnh chụp gốc)',
          textVi: 'Ghi đè phương thức (Method overriding ... — ảnh gốc bị cắt ngang dòng)',
        },
      ],
      correctIds: ['A'],
    },
    {
      id: 27,
      originalNumber: 27,
      questionEn: 'Amazon EC2 provides the following feature:',
      questionVi: 'Amazon EC2 cung cấp tính năng nào sau đây:',
      options: [
        { id: 'a', textEn: 'Provide only one type of database management system for the server', textVi: 'Chỉ cung cấp một loại hệ quản trị cơ sở dữ liệu cho máy chủ' },
        { id: 'b', textEn: 'Provide only one type of operating system for the server', textVi: 'Chỉ cung cấp một loại hệ điều hành cho máy chủ' },
        { id: 'c', textEn: 'Virtual computing environments, known as instances', textVi: 'Các môi trường điện toán ảo, được gọi là các phiên bản (instances)' },
        { id: 'd', textEn: 'Provide only one physical hard drive per instance', textVi: 'Chỉ cung cấp một ổ cứng vật lý cho mỗi instance' },
      ],
      correctIds: ['c'],
    },
    {
      id: 28,
      originalNumber: 28,
      questionEn: 'What is DynamoDB?',
      questionVi: 'DynamoDB là gì?',
      options: [
        { id: 'A', textEn: 'Is a relational database.', textVi: 'Là cơ sở dữ liệu quan hệ.' },
        { id: 'B', textEn: 'Is a hosted NoSQL database.', textVi: 'Là cơ sở dữ liệu NoSQL được quản lý trên đám mây.' },
        {
          id: 'C',
          textEn: 'Is an API that connects data between a programming language and database.',
          textVi: 'Là một API kết nối dữ liệu giữa ngôn ngữ lập trình và cơ sở dữ liệu.',
        },
        { id: 'D', textEn: 'Is a storage service provided by AWS.', textVi: 'Là một dịch vụ lưu trữ do AWS cung cấp.' },
      ],
      correctIds: ['B'],
    },
    {
      id: 29,
      originalNumber: 29,
      questionEn:
        'In Java, a subclass of an abstract class may not implement the abstract methods of the parent class. So what is that subclass?',
      questionVi:
        'Trong Java, một lớp con của lớp trừu tượng (abstract class) có thể không triển khai các phương thức trừu tượng của lớp cha. Vậy lớp con đó phải là gì?',
      options: [
        { id: 'A', textEn: 'That subclass is a final class.', textVi: 'Lớp con đó là một lớp final.' },
        { id: 'B', textEn: 'That subclass is an interface.', textVi: 'Lớp con đó là một interface.' },
        { id: 'C', textEn: 'That subclass is an abstract class.', textVi: 'Lớp con đó là một lớp trừu tượng (abstract class).' },
        { id: 'D', textEn: 'That subclass is a concrete class (not an abstract class).', textVi: 'Lớp con đó là một lớp cụ thể (không phải lớp trừu tượng).' },
      ],
      correctIds: ['C'],
    },
    {
      id: 30,
      originalNumber: 30,
      questionEn: 'In Java, can an interface inherit from another interface?',
      questionVi: 'Trong Java, một interface có thể kế thừa từ interface khác không?',
      options: [
        { id: 'A', textEn: 'An interface can inherit only from one another interface.', textVi: 'Một interface chỉ có thể kế thừa từ một interface khác.' },
        { id: 'B', textEn: 'An interface cannot inherit from another interface.', textVi: 'Một interface không thể kế thừa từ interface khác.' },
        { id: 'C', textEn: 'An interface can inherit from more than one interface.', textVi: 'Một interface có thể kế thừa từ nhiều interface khác.' },
        {
          id: 'D',
          textEn: 'An interface can inherit from more than one interface but it has to be in the same package.',
          textVi: 'Một interface có thể kế thừa từ nhiều interface nhưng phải nằm trong cùng một package.',
        },
      ],
      correctIds: ['C'],
    },
    {
      id: 31,
      originalNumber: 31,
      questionEn: 'A is a relationship is the best description for:',
      questionVi: 'Mối quan hệ "is a" (là một) là mô tả phù hợp nhất cho khái niệm nào?',
      options: [
        { id: 'A', textEn: 'Composition.', textVi: 'Quan hệ hợp thành (Composition).' },
        { id: 'B', textEn: 'Inheritance.', textVi: 'Tính kế thừa (Inheritance).' },
        { id: 'C', textEn: 'Aggregation.', textVi: 'Quan hệ tập hợp (Aggregation).' },
        { id: 'D', textEn: 'Encapsulation.', textVi: 'Tính đóng gói (Encapsulation).' },
      ],
      correctIds: ['B'],
    },
    {
      id: 32,
      originalNumber: 32,
      questionEn: 'Given the following code. What is the resulting value of b?',
      questionVi: 'Cho đoạn mã sau. Giá trị kết quả của biến b là bao nhiêu?',
      code: `int a = 10, b = 20, c;
b *= a + 5;`,
      options: [
        { id: 'A', textEn: '300.', textVi: '300.' },
        { id: 'B', textEn: '130.', textVi: '130.' },
        { id: 'C', textEn: '180.', textVi: '180.' },
        { id: 'D', textEn: '330.', textVi: '330.' },
      ],
      correctIds: ['A'],
    },
    {
      id: 33,
      originalNumber: 33,
      questionEn: 'What Language is Used to Develop Android Apps?',
      questionVi: 'Ngôn ngữ nào được sử dụng để phát triển ứng dụng Android?',
      options: [
        { id: 'A', textEn: 'Java or Dart.', textVi: 'Java hoặc Dart.' },
        { id: 'B', textEn: 'Object C or Swift.', textVi: 'Objective-C hoặc Swift.' },
        { id: 'C', textEn: 'Java-Kotlin.', textVi: 'Java / Kotlin.' },
        { id: 'D', textEn: 'Groove-Python.', textVi: 'Groove-Python.' },
      ],
      correctIds: ['C'],
    },
    {
      id: 34,
      originalNumber: 34,
      questionEn: 'To organize elements into groups we use',
      questionVi: 'Để tổ chức các phần tử thành các nhóm, chúng ta sử dụng:',
      options: [
        { id: 'a', textEn: 'Package', textVi: 'Gói (Package)' },
        { id: 'b', textEn: 'Class va interface', textVi: 'Lớp và giao diện (Class và interface)' },
        { id: 'c', textEn: 'Class', textVi: 'Lớp (Class)' },
        { id: 'd', textEn: 'Component', textVi: 'Thành phần (Component)' },
      ],
      correctIds: ['a'],
    },
    {
      id: 35,
      originalNumber: 35,
      questionEn: 'When you implement a method that is defined in a superclass, you ______ the original method.',
      questionVi: 'Khi bạn triển khai lại một phương thức đã được định nghĩa trong lớp cha, bạn đang ______ phương thức gốc.',
      options: [
        { id: 'a', textEn: 'override', textVi: 'ghi đè (override)' },
        { id: 'b', textEn: 'call', textVi: 'gọi (call)' },
        { id: 'c', textEn: 'overload', textVi: 'nạp chồng (overload)' },
        { id: 'd', textEn: 'copy', textVi: 'sao chép (copy)' },
      ],
      correctIds: ['a'],
    },
    {
      id: 36,
      originalNumber: 36,
      questionEn: 'What is the difference between thread and Task?',
      questionVi: 'Sự khác biệt giữa luồng (thread) và tác vụ (Task) là gì?',
      options: [
        { id: 'a', textEn: 'At a time, a thread can execute many tasks.', textVi: 'Tại một thời điểm, một thread có thể thực thi nhiều task.' },
        {
          id: 'b',
          textEn: 'Thread is not allowed to access the shared data of other threads in the same process.',
          textVi: 'Thread không được phép truy cập dữ liệu dùng chung của các thread khác trong cùng tiến trình.',
        },
        {
          id: 'c',
          textEn: 'A thread is the flow of execution, from beginning to end, of a task. Task is an object that represents some work that needs to be done.',
          textVi: 'Thread là luồng thực thi từ đầu đến cuối của một task. Task là một đối tượng đại diện cho công việc cần phải thực hiện.',
        },
        {
          id: 'd',
          textEn: 'In a program there must be at least one task, but there may be no threads (in the classical programming model).',
          textVi: 'Trong một chương trình phải có ít nhất một task, nhưng có thể không có thread nào (trong mô hình lập trình cổ điển).',
        },
      ],
      correctIds: ['c'],
    },
    {
      id: 37,
      originalNumber: 37,
      questionEn: 'In general, you should use the Post method instead of the Get method when',
      questionVi: 'Nói chung, bạn nên sử dụng phương thức POST thay vì phương thức GET khi:',
      options: [
        { id: 'a', textEn: 'The request writes data to the server', textVi: 'Yêu cầu ghi dữ liệu lên máy chủ (server)' },
        { id: 'b', textEn: 'The request reads data from the server', textVi: 'Yêu cầu đọc dữ liệu từ máy chủ' },
        { id: 'c', textEn: "When you're transferring 4 KB or less of data", textVi: 'Khi bạn truyền dữ liệu từ 4 KB trở xuống' },
        {
          id: 'd',
          textEn: 'You want users to be able to include parameters in their bookmarks',
          textVi: 'Bạn muốn người dùng có thể lưu kèm tham số vào dấu trang (bookmark)',
        },
      ],
      correctIds: ['a'],
    },
    {
      id: 38,
      originalNumber: 38,
      questionEn: 'When writing an email, you should ... Choose 2 answers.',
      questionVi: 'Khi viết email, bạn nên... (Chọn 2 đáp án)',
      multiSelect: true,
      requiredCount: 2,
      options: [
        { id: 'a', textEn: 'State your requirements (if any) in the letter.', textVi: 'Nêu rõ các yêu cầu của bạn (nếu có) trong thư.' },
        {
          id: 'b',
          textEn: 'Always specify the purpose of the message in the "Subject" field.',
          textVi: 'Luôn ghi rõ mục đích của thông điệp trong mục "Tiêu đề" (Subject).',
        },
        {
          id: 'c',
          textEn: 'Present it comfortably as e-mail is not a formal form of business correspondence.',
          textVi: 'Trình bày tùy ý vì email không phải là hình thức thư tín kinh doanh trang trọng.',
        },
        {
          id: 'd',
          textEn: 'Use a different style and tone of voice than the recipient, never imitate their style',
          textVi: 'Sử dụng phong cách và giọng điệu khác hẳn với người nhận, không bao giờ bắt chước phong cách của họ.',
        },
      ],
      correctIds: ['a', 'b'],
    },
    {
      id: 39,
      originalNumber: 39,
      questionEn:
        'In the same computer with many applications running at the same time, which of the following parameters is often used to distinguish applications from each other?',
      questionVi:
        'Trong cùng một máy tính có nhiều ứng dụng chạy đồng thời, tham số nào sau đây thường được sử dụng để phân biệt các ứng dụng với nhau?',
      options: [
        { id: 'a', textEn: 'Domain name', textVi: 'Tên miền (Domain name)' },
        { id: 'b', textEn: 'Port', textVi: 'Cổng (Port)' },
        { id: 'c', textEn: 'IP address', textVi: 'Địa chỉ IP' },
        { id: 'd', textEn: 'None of above', textVi: 'Không có đáp án nào ở trên' },
      ],
      correctIds: ['b'],
    },
    {
      id: 40,
      originalNumber: 40,
      questionEn:
        'In your opinion, which of the following factors will determine your success in the communication process? Please choose 3 answers.',
      questionVi:
        'Theo bạn, những yếu tố nào sau đây sẽ quyết định sự thành công của bạn trong quá trình giao tiếp? Vui lòng chọn 3 đáp án.',
      multiSelect: true,
      requiredCount: 3,
      options: [
        { id: 'a', textEn: 'The message conveyed(Truyền đạt) clearly', textVi: 'Thông điệp được truyền đạt rõ ràng' },
        { id: 'b', textEn: 'Dexterity(Khéo léo) in handling communication situations', textVi: 'Sự khéo léo trong việc xử lý các tình huống giao tiếp' },
        { id: 'c', textEn: 'Effective listening skills', textVi: 'Kỹ năng lắng nghe hiệu quả' },
        { id: 'd', textEn: 'Degrees and qualifications', textVi: 'Bằng cấp và trình độ chuyên môn' },
        { id: 'e', textEn: 'Social status', textVi: 'Địa vị xã hội' },
      ],
      correctIds: ['a', 'b', 'c'],
    },
    {
      id: 41,
      originalNumber: 41,
      questionEn: 'Cloud Platform (GCP) is a cloud computing service provided by...',
      questionVi: 'Cloud Platform (GCP) là dịch vụ điện toán đám mây được cung cấp bởi...',
      options: [
        { id: 'a', textEn: 'Microsoft', textVi: 'Microsoft' },
        { id: 'b', textEn: 'IBM', textVi: 'IBM' },
        { id: 'c', textEn: 'AWS', textVi: 'AWS' },
        { id: 'd', textEn: 'Google', textVi: 'Google' },
      ],
      correctIds: ['d'],
    },
    {
      id: 42,
      originalNumber: 42,
      questionEn: "It's likely that the process model of preference for most software teams as we move into the 21st century will be",
      questionVi: 'Rất có thể mô hình quy trình được hầu hết các đội phát triển phần mềm ưa chuộng khi bước vào thế kỷ 21 sẽ là:',
      options: [
        { id: 'a', textEn: 'Formal models', textVi: 'Mô hình hình thức (Formal models)' },
        { id: 'b', textEn: 'Spiral models', textVi: 'Mô hình xoắn ốc (Spiral models)' },
        { id: 'c', textEn: 'Agile, incremental models', textVi: 'Mô hình linh hoạt, gia tăng (Agile, incremental models)' },
        { id: 'd', textEn: 'Linear sequential models', textVi: 'Mô hình tuần tự tuyến tính (Linear sequential models)' },
      ],
      correctIds: ['c'],
    },
    {
      id: 43,
      originalNumber: 43,
      questionEn:
        'Which of the following processes in Time Management that outputs include an activity list, activity attributes, a milestone list, and project management plan updates?',
      questionVi:
        'Quy trình nào sau đây trong Quản lý Thời gian có đầu ra bao gồm: danh sách hoạt động, thuộc tính hoạt động, danh sách cột mốc và cập nhật kế hoạch quản lý dự án?',
      options: [
        { id: 'a', textEn: 'activity sequencing', textVi: 'Sắp xếp thứ tự hoạt động (activity sequencing)' },
        { id: 'b', textEn: 'defining activities', textVi: 'Xác định các hoạt động (defining activities)' },
        { id: 'c', textEn: 'planning schedule management', textVi: 'Lập kế hoạch quản lý tiến độ (planning schedule management)' },
        { id: 'd', textEn: 'estimating activity resources', textVi: 'Ước tính nguồn lực cho hoạt động (estimating activity resources)' },
      ],
      correctIds: ['b'],
    },
    {
      id: 44,
      originalNumber: 44,
      questionEn: 'Enter your email address in the Cc - Carbon Copy section for what?',
      questionVi: 'Nhập địa chỉ email vào mục Cc (Carbon Copy - Đồng kính gửi) dùng để làm gì?',
      options: [
        { id: 'a', textEn: 'Copy email into carbon paper for archiving', textVi: 'Sao chép email ra giấy than để lưu trữ' },
        {
          id: 'b',
          textEn: "Send a copy of the email to the recipient, allowing all other recipients to see this recipient's email address",
          textVi: 'Gửi một bản sao email đến người nhận, cho phép tất cả người nhận khác nhìn thấy địa chỉ email của người này',
        },
        {
          id: 'c',
          textEn: "Send a copy of the email to the recipient, not allowing other recipients to see this recipient's email address",
          textVi: 'Gửi một bản sao email đến người nhận, không cho phép người nhận khác thấy địa chỉ email của người này',
        },
      ],
      correctIds: ['b'],
    },
    {
      id: 45,
      originalNumber: 45,
      questionEn: 'In Java, what is the output of the following program?',
      questionVi: 'Trong Java, kết quả đầu ra của chương trình sau đây là gì?',
      code: `package p;
public class A {
}

package p.sub;
public class B extends A{
    public static void main(String[] args) {
        System.out.println("Class B");
    }
}`,
      options: [
        { id: 'a', textEn: 'Error at run time', textVi: 'Lỗi khi chạy chương trình (run time)' },
        { id: 'b', textEn: 'Throws an exception', textVi: 'Ném ra ngoại lệ (exception)' },
        { id: 'c', textEn: 'Class B', textVi: 'In ra "Class B"' },
        { id: 'd', textEn: 'Error at compile time', textVi: 'Lỗi khi biên dịch (compile time)' },
      ],
      correctIds: ['d'],
    },
    {
      id: 46,
      originalNumber: 46,
      questionEn: 'What is React Native?',
      questionVi: 'React Native là gì?',
      options: [
        { id: 'a', textEn: 'Programming Language', textVi: 'Ngôn ngữ lập trình' },
        { id: 'b', textEn: 'Javascript Framework', textVi: 'Framework JavaScript' },
        { id: 'c', textEn: 'Web Framework', textVi: 'Framework Web' },
        { id: 'd', textEn: 'Database name', textVi: 'Tên một cơ sở dữ liệu' },
      ],
      correctIds: ['b'],
    },
    {
      id: 47,
      originalNumber: 47,
      questionEn: 'Consider the following code:',
      questionVi: 'Xét đoạn mã sau đây:',
      code: `class BaseClass{
    static {
        System .out.print ("super ");
    }
}
class Class1{
    static {
        System .out.print ("one ");
    }
}
class Class2 extends BaseClass{
    static {
        System .out.print ("two ");
    }
}
public class Main{
    public static void main (String [] args){
        Class1 cls1 = null;
        Class2 cls2 = new Class2 ();
    }
}`,
      options: [
        { id: 'a', textEn: 'It will print super and two', textVi: 'Chương trình sẽ in ra "super" và "two"' },
        { id: 'b', textEn: 'It will print two and super', textVi: 'Chương trình sẽ in ra "two" và "super"' },
        { id: 'c', textEn: 'It will print one, two and super', textVi: 'Chương trình sẽ in ra "one", "two" và "super"' },
        { id: 'd', textEn: 'None of the above', textVi: 'Không có đáp án nào ở trên' },
        { id: 'e', textEn: 'It will print one, super and two', textVi: 'Chương trình sẽ in ra "one", "super" và "two"' },
      ],
      correctIds: ['a'],
    },
    {
      id: 48,
      originalNumber: 48,
      questionEn: 'In Java, what is an anonymous class? When should we use anonymous class? (Choose all correct answers)',
      questionVi: 'Trong Java, lớp ẩn danh (anonymous class) là gì? Khi nào nên sử dụng lớp ẩn danh? (Chọn tất cả đáp án đúng)',
      multiSelect: true,
      requiredCount: 2,
      options: [
        {
          id: 'a',
          textEn: 'The anonymous class will be compiled with a name of the form "EnclosingClass$n.class", where "n" is a counter for anonymous classes in enclosing class',
          textVi: 'Lớp ẩn danh sẽ được biên dịch thành tệp có tên dạng "EnclosingClass$n.class", trong đó "n" là số thứ tự đếm các lớp ẩn danh trong lớp bao ngoài.',
        },
        {
          id: 'b',
          textEn: 'An anonymous class is a class without a name, declared and instantiated(khởi tạo) at the same time, so it should be used when it is used only once',
          textVi: 'Lớp ẩn danh là lớp không có tên, được khai báo và khởi tạo cùng một lúc, do đó nên dùng khi chỉ sử dụng một lần.',
        },
        {
          id: 'c',
          textEn: 'An anonymous class is a class without a name, declared and instantiated at the same time, so it should be used when it is used many times',
          textVi: 'Lớp ẩn danh là lớp không có tên, được khai báo và khởi tạo cùng lúc, do đó nên dùng khi sử dụng nhiều lần.',
        },
        {
          id: 'd',
          textEn: 'An anonymous class is a class without a name, declared inside another class, and used as a normal class',
          textVi: 'Lớp ẩn danh là lớp không có tên, được khai báo bên trong một lớp khác và được dùng như một lớp bình thường.',
        },
      ],
      correctIds: ['a', 'b'],
    },
    {
      id: 49,
      originalNumber: 49,
      questionEn: 'Which language to develop Native Mobile App?',
      questionVi: 'Ngôn ngữ nào dùng để phát triển ứng dụng di động gốc (Native Mobile App)?',
      options: [
        { id: 'a', textEn: 'Python', textVi: 'Python' },
        { id: 'b', textEn: 'Java, Object-C, Swift', textVi: 'Java, Objective-C, Swift' },
        { id: 'c', textEn: 'Javascript', textVi: 'JavaScript' },
        { id: 'd', textEn: 'Typescript', textVi: 'TypeScript' },
      ],
      correctIds: ['b'],
    },
    {
      id: 50,
      originalNumber: 50,
      questionEn: 'What is the value of sum after executing this loop:',
      questionVi: 'Giá trị của biến sum sau khi thực thi vòng lặp sau là bao nhiêu:',
      code: `for (int i = 0, sum = 0; i < 10; i += 3)
    sum += i;`,
      options: [
        { id: 'a', textEn: '17', textVi: '17' },
        { id: 'b', textEn: '9', textVi: '9' },
        { id: 'c', textEn: '20', textVi: '20' },
        { id: 'd', textEn: '18', textVi: '18' },
      ],
      correctIds: ['d'],
      note: 'Trong bản gốc, cả b. 9 và d. 18 đều được in đậm; kết quả tính đúng là 0 + 3 + 6 + 9 = 18 (đáp án d).',
    },
    {
      id: 51,
      originalNumber: 51,
      questionEn: 'To create an effective message, which of the following guidelines would you follow?',
      questionVi: 'Để tạo ra một thông điệp hiệu quả, bạn sẽ tuân theo nguyên tắc nào sau đây?',
      options: [
        { id: 'a', textEn: 'Choose suitable words that are easy to understand', textVi: 'Lựa chọn từ ngữ phù hợp và dễ hiểu' },
        { id: 'b', textEn: 'Use jargon(biệt ngữ) and local words', textVi: 'Sử dụng biệt ngữ chuyên ngành và từ ngữ địa phương' },
        { id: 'c', textEn: 'Use confusing language', textVi: 'Sử dụng ngôn ngữ gây khó hiểu' },
        { id: 'd', textEn: 'Use slang(lóng)', textVi: 'Sử dụng tiếng lóng' },
      ],
      correctIds: ['a'],
    },
    {
      id: 52,
      originalNumber: 52,
      questionEn: 'Scope ______ is often achieved by a customer inspection and then sign-off on key deliverables.',
      questionVi: '______ phạm vi thường đạt được thông qua việc khách hàng kiểm tra và sau đó ký duyệt các sản phẩm bàn giao chính.',
      options: [
        { id: 'a', textEn: 'Validation', textVi: 'Xác thực / Thẩm định phạm vi (Validation)' },
        { id: 'b', textEn: 'close-out', textVi: 'Kết thúc dự án (close-out)' },
        { id: 'c', textEn: 'Completion', textVi: 'Hoàn thành (Completion)' },
        { id: 'd', textEn: 'Acceptance', textVi: 'Chấp nhận / Nghiệm thu (Acceptance)' },
      ],
      correctIds: ['a'],
      note: 'Bản gốc tô vàng đáp án a. Validation (đồng thời in đậm cả d. Acceptance). Theo chuẩn PMBOK, quy trình chính thức là Validate Scope (a. Validation).',
    },
  ],
}
