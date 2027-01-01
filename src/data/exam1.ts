import type { Exam } from '../types/quiz'

export const EXAM_1: Exam = {
  id: 'de-1',
  title: 'Đề 1 — Bộ câu hỏi song ngữ',
  subtitle: 'Phần 1 · 50 câu',
  badge: 'ĐỀ 01',
  description:
    'Tổng hợp kiến thức Mạng máy tính, Java OOP, Web/jQuery, AWS, Flutter, Quản lý dự án (PM) và Kỹ năng giao tiếp.',
  questions: [
    {
      id: 1,
      originalNumber: 1,
      questionEn:
        'In the same computer with many applications running at the same time, which of the following parameters is often used to distinguish applications from each other?',
      questionVi:
        'Trong cùng một máy tính có nhiều ứng dụng chạy đồng thời, tham số nào sau đây thường được sử dụng để phân biệt các ứng dụng với nhau?',
      options: [
        { id: 'a', textEn: 'IP address', textVi: 'Địa chỉ IP' },
        { id: 'b', textEn: 'Domain name', textVi: 'Tên miền' },
        { id: 'c', textEn: 'Port', textVi: 'Cổng (Port)' },
        { id: 'd', textEn: 'None of above', textVi: 'Không có đáp án nào ở trên' },
      ],
      correctIds: ['c'],
    },
    {
      id: 2,
      originalNumber: 2,
      questionEn: 'Enter your email address in the Bcc - Blind Carbon Copy field?',
      questionVi:
        'Nhập địa chỉ email của người nhận vào trường Bcc (Blind Carbon Copy - Bản sao ẩn) có tác dụng gì?',
      options: [
        {
          id: 'a',
          textEn:
            'Send a copy of the email to the recipient, preventing other recipients from seeing this email address',
          textVi:
            'Gửi một bản sao email đến người nhận, đồng thời ẩn địa chỉ email này đối với những người nhận khác',
        },
        {
          id: 'b',
          textEn: 'Copy the email into a confidential copy for archiving',
          textVi: 'Sao chép email thành một bản mật để lưu trữ',
        },
        {
          id: 'c',
          textEn:
            'Send a copy of the email to the recipient, allowing all other recipients to see this email address',
          textVi:
            'Gửi một bản sao email đến người nhận, cho phép tất cả những người nhận khác nhìn thấy địa chỉ email này',
        },
      ],
      correctIds: ['a'],
    },
    {
      id: 3,
      originalNumber: 3,
      questionEn: 'Which statement is true?',
      questionVi: 'Phát biểu nào sau đây là đúng?',
      options: [
        {
          id: 'a',
          textEn:
            'To use jQuery, you do not have to do anything. Most browser (Internet Explorer, Chrome, Firefox and Opera) have the jQuery library built in the browser.',
          textVi:
            'Để sử dụng jQuery, bạn không cần làm gì cả. Hầu hết các trình duyệt (Internet Explorer, Chrome, Firefox và Opera) đều tích hợp sẵn thư viện jQuery.',
        },
        {
          id: 'b',
          textEn: 'To use jQuery, you can refer to a hosted jQuery at any website',
          textVi: 'Để sử dụng jQuery, bạn có thể tham chiếu tới một jQuery được lưu trữ ở bất kỳ trang web nào.',
        },
        {
          id: 'c',
          textEn: 'To use jQuery, you can include jQuery from a CDN, like Google',
          textVi: 'Để sử dụng jQuery, bạn có thể nhúng jQuery từ một CDN, chẳng hạn như Google.',
        },
        {
          id: 'd',
          textEn: 'To use jQuery, you must buy the jQuery library at www.jquery.com',
          textVi: 'Để sử dụng jQuery, bạn phải mua thư viện jQuery tại www.jquery.com.',
        },
      ],
      correctIds: ['c'],
    },
    {
      id: 4,
      originalNumber: 4,
      questionEn: 'Given the following code:',
      questionVi: 'Cho đoạn mã sau đây:',
      code: `public static void main (String [] args) throws Exception {
    Scanner sc = new Scanner(System.in);
    int x, y;
    System.out.println("Enter a number:");
    x = sc.nextInt();
    if ( x < 10 && x > 50)
        y = 100;
    else
        y = 50;
}`,
      options: [
        { id: 'A', textEn: 'Will always assign 100 to y', textVi: 'Sẽ luôn gán giá trị 100 cho y' },
        { id: 'B', textEn: 'Will always assign 50 to y', textVi: 'Sẽ luôn gán giá trị 50 cho y' },
        {
          id: 'C',
          textEn: 'Will assign either 100 or 50 to y, based on the value of x',
          textVi: 'Sẽ gán 100 hoặc 50 cho y, tùy thuộc vào giá trị của x',
        },
        { id: 'D', textEn: 'No conclusions can be drawn', textVi: 'Không thể rút ra kết luận nào' },
      ],
      correctIds: ['B'],
      note: 'Một số x không thể đồng thời vừa nhỏ hơn 10 vừa lớn hơn 50, nên điều kiện if luôn sai và chương trình luôn chạy nhánh else (y = 50).',
    },
    {
      id: 5,
      originalNumber: 5,
      questionEn: 'How do you declare a JavaScript variable?',
      questionVi: 'Làm thế nào để khai báo một biến trong JavaScript?',
      options: [
        { id: 'a', textEn: 'v stdName;', textVi: 'v stdName; (sai cú pháp)' },
        { id: 'b', textEn: 'variable stdName;', textVi: 'variable stdName; (sai cú pháp)' },
        { id: 'c', textEn: 'string stdName;', textVi: 'string stdName; (sai cú pháp)' },
        { id: 'd', textEn: 'var stdName;', textVi: 'var stdName; (đúng cú pháp khai báo biến)' },
      ],
      correctIds: ['d'],
    },
    {
      id: 6,
      originalNumber: 6,
      questionEn: 'What language does Flutter framework use?',
      questionVi: 'Framework Flutter sử dụng ngôn ngữ lập trình nào?',
      options: [
        { id: 'a', textEn: 'Flutter', textVi: 'Flutter' },
        { id: 'b', textEn: 'Java', textVi: 'Java' },
        { id: 'c', textEn: 'Groove', textVi: 'Groove' },
        { id: 'd', textEn: 'Dart', textVi: 'Dart' },
      ],
      correctIds: ['d'],
    },
    {
      id: 7,
      originalNumber: 7,
      questionEn: 'Which of the items listed below is not one of the software engineering layers?',
      questionVi: 'Mục nào dưới đây không phải là một trong các tầng (layers) của kỹ nghệ phần mềm?',
      options: [
        { id: 'a', textEn: 'Methods', textVi: 'Phương pháp (Methods)' },
        { id: 'b', textEn: 'Process', textVi: 'Quy trình (Process)' },
        { id: 'c', textEn: 'Manufacturing', textVi: 'Sản xuất chế tạo (Manufacturing)' },
        { id: 'd', textEn: 'Tools', textVi: 'Công cụ (Tools)' },
      ],
      correctIds: ['c'],
    },
    {
      id: 8,
      originalNumber: 8,
      questionEn:
        'If a project is halfway completed, its schedule performance index is 110 percent, and its cost performance index is 95 percent, how is it progressing?',
      questionVi:
        'Nếu một dự án đã hoàn thành được một nửa, chỉ số hiệu suất tiến độ (SPI) là 110% và chỉ số hiệu suất chi phí (CPI) là 95%, thì dự án đang tiến triển như thế nào?',
      options: [
        {
          id: 'a',
          textEn: 'It is ahead of schedule and under budget.',
          textVi: 'Dự án đang vượt tiến độ và dưới ngân sách.',
        },
        {
          id: 'b',
          textEn: 'It is behind schedule and under budget.',
          textVi: 'Dự án đang chậm tiến độ và dưới ngân sách.',
        },
        {
          id: 'c',
          textEn: 'It is behind schedule and over budget',
          textVi: 'Dự án đang chậm tiến độ và vượt ngân sách.',
        },
        {
          id: 'd',
          textEn: 'It is ahead of schedule and over budget.',
          textVi: 'Dự án đang vượt tiến độ và vượt ngân sách.',
        },
      ],
      correctIds: ['d'],
    },
    {
      id: 9,
      originalNumber: 9,
      questionEn: 'Which HTML attribute is used to define inline styles?',
      questionVi: 'Thuộc tính HTML nào được dùng để định nghĩa kiểu dáng nội tuyến (inline styles)?',
      options: [
        { id: 'a', textEn: 'styles', textVi: 'Thuộc tính styles' },
        { id: 'b', textEn: 'style', textVi: 'Thuộc tính style' },
        { id: 'c', textEn: 'id', textVi: 'Thuộc tính id' },
        { id: 'd', textEn: 'class', textVi: 'Thuộc tính class' },
      ],
      correctIds: ['b'],
    },
    {
      id: 10,
      originalNumber: 10,
      questionEn: 'What does Cross-platform mobile development mean?',
      questionVi: 'Phát triển ứng dụng di động đa nền tảng (Cross-platform mobile development) có nghĩa là gì?',
      options: [
        { id: 'a', textEn: 'Progressive web apps', textVi: 'Ứng dụng web tiến bộ (PWA)' },
        { id: 'b', textEn: 'Rapid mobile app development', textVi: 'Phát triển ứng dụng di động nhanh' },
        { id: 'c', textEn: 'Hybrid mobile app development', textVi: 'Phát triển ứng dụng di động lai (Hybrid)' },
        {
          id: 'd',
          textEn: 'The creation of software applications that are compatible with multiple mobile operating systems',
          textVi: 'Việc tạo ra các ứng dụng phần mềm tương thích với nhiều hệ điều hành di động khác nhau',
        },
      ],
      correctIds: ['d'],
    },
    {
      id: 11,
      originalNumber: 11,
      questionEn:
        'If you are the leader of the group, which of the following can resolve conflicts in the group?',
      questionVi: 'Nếu bạn là trưởng nhóm, cách nào sau đây có thể giúp giải quyết xung đột trong nhóm?',
      options: [
        {
          id: 'a',
          textEn: 'Meet the members directly to ask for the reason',
          textVi: 'Gặp trực tiếp các thành viên để hỏi rõ lý do',
        },
        { id: 'b', textEn: 'All is correct', textVi: 'Tất cả đều đúng' },
        {
          id: 'c',
          textEn: 'Ask a more reputable person to find out the cause and find a solution',
          textVi: 'Nhờ một người có uy tín hơn tìm hiểu nguyên nhân và đưa ra giải pháp',
        },
        {
          id: 'd',
          textEn: 'Be willing to admit fault, if you are the one at fault.',
          textVi: 'Sẵn sàng nhận lỗi nếu bạn là người có lỗi.',
        },
      ],
      correctIds: ['b'],
    },
    {
      id: 12,
      originalNumber: 12,
      questionEn: 'RDS is a service provided by...',
      questionVi: 'RDS là một dịch vụ được cung cấp bởi...',
      options: [
        { id: 'a', textEn: 'Google', textVi: 'Google' },
        { id: 'b', textEn: 'IBM', textVi: 'IBM' },
        {
          id: 'c',
          textEn: 'AWS (Amazon web service) -> RDS (relationship database service)',
          textVi: 'AWS (Amazon Web Services) → RDS (Dịch vụ cơ sở dữ liệu quan hệ)',
        },
        { id: 'd', textEn: 'Microsoft', textVi: 'Microsoft' },
      ],
      correctIds: ['c'],
    },
    {
      id: 13,
      originalNumber: 13,
      questionEn: 'A ____ is a deliverable-oriented grouping of the work involved in a project that defines its total scope.',
      questionVi: '____ là một cách phân nhóm công việc theo sản phẩm bàn giao trong dự án nhằm xác định tổng phạm vi của dự án.',
      options: [
        { id: 'a', textEn: 'WBS dictionary', textVi: 'Từ điển WBS' },
        {
          id: 'b',
          textEn: 'WBS (Work breakdown struct)',
          textVi: 'WBS (Cấu trúc phân chia công việc - Work Breakdown Structure)',
        },
        { id: 'c', textEn: 'work package', textVi: 'Gói công việc (work package)' },
        { id: 'd', textEn: 'scope statement', textVi: 'Tuyên bố phạm vi (scope statement)' },
      ],
      correctIds: ['b'],
    },
    {
      id: 14,
      originalNumber: 14,
      questionEn: 'In object-oriented programming, what does abstraction focus on?',
      questionVi: 'Trong lập trình hướng đối tượng, tính trừu tượng (abstraction) tập trung vào điều gì?',
      options: [
        {
          id: 'A',
          textEn: 'Provides only the necessary characteristics of an object, hiding its complex details.',
          textVi: 'Chỉ cung cấp những đặc điểm cần thiết của một đối tượng và ẩn đi các chi tiết phức tạp bên trong.',
        },
        {
          id: 'B',
          textEn: 'How subclasses inherit properties and methods from another class.',
          textVi: 'Cách các lớp con kế thừa thuộc tính và phương thức từ một lớp khác.',
        },
        {
          id: 'C',
          textEn: 'How to create an abstract class.',
          textVi: 'Cách tạo một lớp trừu tượng.',
        },
        {
          id: 'D',
          textEn: 'How to implement methods of a class.',
          textVi: 'Cách triển khai các phương thức của một lớp.',
        },
      ],
      correctIds: ['A'],
    },
    {
      id: 15,
      originalNumber: 15,
      questionEn: 'A servlet is a Java class that extends the:',
      questionVi: 'Một Servlet là một lớp Java kế thừa từ:',
      options: [
        { id: 'a', textEn: 'Servlet class', textVi: 'Lớp Servlet' },
        { id: 'b', textEn: 'HttpGenericServlet class', textVi: 'Lớp HttpGenericServlet' },
        { id: 'c', textEn: 'HttpServletRequest class', textVi: 'Lớp HttpServletRequest' },
        { id: 'd', textEn: 'HttpServlet class', textVi: 'Lớp HttpServlet' },
      ],
      correctIds: ['d'],
    },
    {
      id: 16,
      originalNumber: 16,
      questionEn: 'Inside which HTML element do we put the JavaScript?',
      questionVi: 'Chúng ta đặt mã JavaScript bên trong phần tử HTML nào?',
      options: [
        { id: 'a', textEn: '<javascript>', textVi: 'Thẻ <javascript>' },
        { id: 'b', textEn: '<scripting>', textVi: 'Thẻ <scripting>' },
        { id: 'c', textEn: '<script>', textVi: 'Thẻ <script>' },
        { id: 'd', textEn: '<js>', textVi: 'Thẻ <js>' },
      ],
      correctIds: ['c'],
    },
    {
      id: 17,
      originalNumber: 17,
      questionEn: 'When you implement a method that is defined in a superclass, you ______ the original method.',
      questionVi: 'Khi bạn triển khai lại một phương thức đã được định nghĩa trong lớp cha, bạn đang ______ phương thức gốc.',
      options: [
        { id: 'a', textEn: 'overload', textVi: 'nạp chồng (overload)' },
        { id: 'b', textEn: 'call', textVi: 'gọi (call)' },
        { id: 'c', textEn: 'override', textVi: 'ghi đè (override)' },
        { id: 'd', textEn: 'copy', textVi: 'sao chép (copy)' },
      ],
      correctIds: ['c'],
    },
    {
      id: 18,
      originalNumber: 18,
      questionEn: 'DynamoDB is a service provided by...',
      questionVi: 'DynamoDB là một dịch vụ được cung cấp bởi...',
      options: [
        { id: 'a', textEn: 'Microsoft', textVi: 'Microsoft' },
        { id: 'b', textEn: 'AWS', textVi: 'AWS (Amazon Web Services)' },
        { id: 'c', textEn: 'Oracle', textVi: 'Oracle' },
        { id: 'd', textEn: 'IBM', textVi: 'IBM' },
      ],
      correctIds: ['b'],
    },
    {
      id: 19,
      originalNumber: 19,
      questionEn: 'Which of the following are valid identifiers?',
      questionVi: 'Đâu là định danh (tên biến/hàm) hợp lệ trong các lựa chọn sau?',
      options: [
        { id: 'a', textEn: '#id', textVi: '#id (không hợp lệ vì chứa ký tự #)' },
        { id: 'b', textEn: 'id.', textVi: 'id. (không hợp lệ vì chứa dấu chấm .)' },
        { id: 'c', textEn: '-id', textVi: '-id (không hợp lệ vì bắt đầu bằng dấu trừ -)' },
        { id: 'd', textEn: '_id', textVi: '_id (hợp lệ vì được phép bắt đầu bằng dấu gạch dưới _)' },
      ],
      correctIds: ['d'],
    },
    {
      id: 20,
      originalNumber: 20,
      questionEn: 'What is the prefix when forwarding emails?',
      questionVi: 'Tiền tố (prefix) trong tiêu đề khi chuyển tiếp email là gì?',
      options: [
        {
          id: 'a',
          textEn: 'CC - Abbreviation for the word Carbon Copy',
          textVi: 'CC - Viết tắt của từ Carbon Copy (Bản sao đồng kính gửi)',
        },
        {
          id: 'b',
          textEn: 'FW or FWD - Abbreviation for the word Forward',
          textVi: 'FW hoặc FWD - Viết tắt của từ Forward (Chuyển tiếp)',
        },
        {
          id: 'c',
          textEn: 'The title has not changed',
          textVi: 'Tiêu đề không thay đổi',
        },
      ],
      correctIds: ['b'],
    },
    {
      id: 21,
      originalNumber: 21,
      questionEn: "A 'is a' relationship is the best description for:",
      questionVi: "Mối quan hệ 'is a' (là một) là mô tả phù hợp nhất cho khái niệm nào?",
      options: [
        { id: 'a', textEn: 'Composition', textVi: 'Quan hệ hợp thành (Composition)' },
        { id: 'b', textEn: 'Encapsulation', textVi: 'Tính đóng gói (Encapsulation)' },
        { id: 'c', textEn: 'Inheritance', textVi: 'Tính kế thừa (Inheritance)' },
        { id: 'd', textEn: 'Aggregation', textVi: 'Quan hệ tập hợp (Aggregation)' },
      ],
      correctIds: ['c'],
    },
    {
      id: 22,
      originalNumber: 22,
      questionEn: 'Data encapsulation mean?',
      questionVi: 'Đóng gói dữ liệu (Data encapsulation) có nghĩa là gì?',
      options: [
        {
          id: 'A',
          textEn: 'Store data in a file so it can be read later',
          textVi: 'Lưu dữ liệu vào tệp để có thể đọc lại sau',
        },
        {
          id: 'B',
          textEn: "Store an object's data in the object's variables, and provide methods to access those object variables",
          textVi: 'Lưu trữ dữ liệu của đối tượng trong các biến của đối tượng đó và cung cấp các phương thức để truy cập những biến này',
        },
        {
          id: 'C',
          textEn: "Place all data in the program's code",
          textVi: 'Đặt tất cả dữ liệu trực tiếp trong mã nguồn của chương trình',
        },
        {
          id: 'D',
          textEn: "Put some of the object's information into a repository so it can be accessed later",
          textVi: 'Đưa một số thông tin của đối tượng vào kho lưu trữ để truy cập sau',
        },
      ],
      correctIds: ['B'],
    },
    {
      id: 23,
      originalNumber: 23,
      questionEn: 'To organize elements into groups we use',
      questionVi: 'Để tổ chức các phần tử thành các nhóm, chúng ta sử dụng:',
      options: [
        { id: 'a', textEn: 'Component', textVi: 'Thành phần (Component)' },
        { id: 'b', textEn: 'Class và interface', textVi: 'Lớp và giao diện (Class và interface)' },
        { id: 'c', textEn: 'Package', textVi: 'Gói (Package)' },
        { id: 'd', textEn: 'Class', textVi: 'Lớp (Class)' },
      ],
      correctIds: ['c'],
    },
    {
      id: 24,
      originalNumber: 24,
      questionEn: 'Consider the following classes. What is the output of the following application?',
      questionVi: 'Xét các lớp sau đây. Kết quả đầu ra của ứng dụng là gì?',
      code: `class MyShape{
    public int ratio = 8;
    public String accelerate () {
        return "Item : Shape";
    }
}
public class Main extends MyShape{
    public int ratio = 9;
    public String accelerate () {
        return "Item : Main";
    }
    public static void main (String [] args){
        MyShape c = new Main ();
        System .out.println ( c.ratio+" "+c.accelerate() );
    }
}`,
      options: [
        { id: 'A', textEn: 'None of the above', textVi: 'Không có đáp án nào ở trên' },
        { id: 'B', textEn: '9 Item : Main', textVi: 'In ra: 9 Item : Main' },
        { id: 'C', textEn: '8 Item : Main', textVi: 'In ra: 8 Item : Main' },
        { id: 'D', textEn: '8 Item : Shape', textVi: 'In ra: 8 Item : Shape' },
        { id: 'E', textEn: '9 Item : Shape', textVi: 'In ra: 9 Item : Shape' },
      ],
      correctIds: ['C'],
      note: 'Bản gốc ghi nhầm ký hiệu thành "B. 8 item:Main", nhưng theo danh sách đáp án trong đề thì "8 Item : Main" là câu C. (Biến ratio lấy theo kiểu tham chiếu MyShape là 8, còn phương thức accelerate() ghi đè nên gọi theo đối tượng thực tế Main.)',
    },
    {
      id: 25,
      originalNumber: 25,
      questionEn: 'What does Mobile First mean?',
      questionVi: 'Mobile First (Ưu tiên di động) có nghĩa là gì?',
      options: [
        { id: 'a', textEn: 'Hybrid mobile app development', textVi: 'Phát triển ứng dụng di động lai' },
        { id: 'b', textEn: 'Programming Language', textVi: 'Ngôn ngữ lập trình' },
        { id: 'c', textEn: 'Make web apps after mobile apps', textVi: 'Xây dựng ứng dụng web sau ứng dụng di động' },
        {
          id: 'd',
          textEn: 'Mobile first shifts the paradigm of a Web-site user experience',
          textVi: 'Mobile First làm thay đổi mô hình/tư duy thiết kế trải nghiệm người dùng của website',
        },
      ],
      correctIds: ['d'],
    },
    {
      id: 26,
      originalNumber: 26,
      questionEn: 'Which of the following is not part of the triple constraint of project management?',
      questionVi: 'Yếu tố nào sau đây KHÔNG nằm trong bộ ba ràng buộc (triple constraint) của quản lý dự án?',
      options: [
        { id: 'a', textEn: 'Meeting scope goals', textVi: 'Đáp ứng mục tiêu về phạm vi (scope)' },
        { id: 'b', textEn: 'Meeting time goals', textVi: 'Đáp ứng mục tiêu về thời gian (time)' },
        { id: 'c', textEn: 'Meeting communications goals', textVi: 'Đáp ứng mục tiêu về giao tiếp (communications)' },
        { id: 'd', textEn: 'Meeting cost goals', textVi: 'Đáp ứng mục tiêu về chi phí (cost)' },
      ],
      correctIds: ['c'],
    },
    {
      id: 27,
      originalNumber: 27,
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
        {
          id: 'B',
          textEn: 'It will print one, two and super',
          textVi: 'Chương trình sẽ in ra "one", "two" và "super"',
        },
        {
          id: 'C',
          textEn: 'It will print one, super and two',
          textVi: 'Chương trình sẽ in ra "one", "super" và "two"',
        },
        { id: 'D', textEn: 'It will print two and super', textVi: 'Chương trình sẽ in ra "two" và "super"' },
        { id: 'E', textEn: 'None of the above', textVi: 'Không có đáp án nào ở trên' },
      ],
      correctIds: ['A'],
      note: 'Khai báo Class1 cls1 = null; không khởi tạo/nạp lớp Class1 nên khối static của Class1 không chạy. Khi tạo new Class2(), JVM nạp lớp cha BaseClass trước (in "super ") rồi mới đến lớp con Class2 (in "two ").',
    },
    {
      id: 28,
      originalNumber: 28,
      questionEn: 'When everyone criticizes you, what is your reaction?',
      questionVi: 'Khi mọi người đều chỉ trích bạn, phản ứng của bạn là gì?',
      options: [
        { id: 'a', textEn: 'all are correct', textVi: 'Tất cả đều đúng' },
        {
          id: 'b',
          textEn: 'Feeling very angry, because you hate being looked down on the most',
          textVi: 'Cảm thấy rất tức giận vì bạn ghét nhất là bị coi thường',
        },
        {
          id: 'c',
          textEn: "Unmoved, you know what's right, no one can change your mind",
          textVi: 'Không lay chuyển, bạn biết điều gì đúng và không ai có thể thay đổi suy nghĩ của bạn',
        },
        {
          id: 'd',
          textEn: 'The expression on your face is very happy because thanks to them you know what your flaws are',
          textVi: 'Gương mặt bạn rất vui vẻ vì nhờ có họ mà bạn biết được khuyết điểm của mình',
        },
      ],
      correctIds: ['a'],
    },
    {
      id: 29,
      originalNumber: 29,
      questionEn:
        'In Java, what is an anonymous class? When should we use anonymous class? (Choose all correct answers)',
      questionVi: 'Trong Java, lớp ẩn danh (anonymous class) là gì? Khi nào nên sử dụng lớp ẩn danh? (Chọn tất cả đáp án đúng)',
      multiSelect: true,
      requiredCount: 2,
      options: [
        {
          id: 'A',
          textEn: 'An anonymous class is a class without a name, declared and instantiated at the same time, so it should be used when it is used only once.',
          textVi: 'Lớp ẩn danh là lớp không có tên, được khai báo và khởi tạo cùng một lúc, do đó nên dùng khi chỉ cần sử dụng một lần.',
        },
        {
          id: 'B',
          textEn: 'The anonymous class will be compiled with a name of the form "EnclosingClass$n.class", where "n" is a counter for anonymous classes in enclosing class',
          textVi: 'Lớp ẩn danh sẽ được biên dịch thành tệp có tên dạng "EnclosingClass$n.class", trong đó "n" là số thứ tự đếm các lớp ẩn danh trong lớp bao ngoài.',
        },
        {
          id: 'C',
          textEn: 'An anonymous class is a class without a name, declared and instantiated at the same time, so it should be used when it is used many times.',
          textVi: 'Lớp ẩn danh là lớp không có tên, được khai báo và khởi tạo cùng lúc, do đó nên dùng khi cần sử dụng nhiều lần.',
        },
        {
          id: 'D',
          textEn: 'An anonymous class is a class without a name, declared inside another class, and used as a normal class.',
          textVi: 'Lớp ẩn danh là lớp không có tên, được khai báo bên trong một lớp khác và được dùng như một lớp bình thường.',
        },
      ],
      correctIds: ['A', 'B'],
    },
    {
      id: 30,
      originalNumber: 30,
      questionEn: 'S3 in AWS is...',
      questionVi: 'S3 trong AWS là viết tắt của...',
      options: [
        { id: 'a', textEn: 'Shortly Storage Service', textVi: 'Shortly Storage Service' },
        { id: 'b', textEn: 'Super Storage Service', textVi: 'Super Storage Service' },
        { id: 'c', textEn: 'Simple Storage Service', textVi: 'Simple Storage Service (Dịch vụ lưu trữ đơn giản)' },
        { id: 'd', textEn: 'Serialization Storage Service', textVi: 'Serialization Storage Service' },
      ],
      correctIds: ['c'],
    },
    {
      id: 31,
      originalNumber: 31,
      questionEn:
        'In your opinion, which of the following factors will determine your success in the communication process? (Please choose 3 answers.)',
      questionVi:
        'Theo bạn, những yếu tố nào sau đây quyết định sự thành công của bạn trong quá trình giao tiếp? (Vui lòng chọn 3 đáp án.)',
      multiSelect: true,
      requiredCount: 3,
      options: [
        {
          id: 'a',
          textEn: 'Dexterity in handling communication situations',
          textVi: 'Sự khéo léo trong việc xử lý các tình huống giao tiếp',
        },
        { id: 'b', textEn: 'Degrees and qualifications', textVi: 'Bằng cấp và trình độ chuyên môn' },
        { id: 'c', textEn: 'The message conveyed clearly', textVi: 'Thông điệp được truyền tải một cách rõ ràng' },
        { id: 'd', textEn: 'Effective listening skills', textVi: 'Kỹ năng lắng nghe hiệu quả' },
        { id: 'e', textEn: 'Social status', textVi: 'Địa vị xã hội' },
      ],
      correctIds: ['a', 'c', 'd'],
    },
    {
      id: 32,
      originalNumber: 32,
      questionEn: 'What Language is Used to Develop Android Apps?',
      questionVi: 'Ngôn ngữ nào được sử dụng để phát triển ứng dụng Android?',
      options: [
        { id: 'a', textEn: 'Object C or Swift', textVi: 'Objective-C hoặc Swift' },
        { id: 'b', textEn: 'JavaKotlin', textVi: 'Java / Kotlin' },
        { id: 'c', textEn: 'Java or Dart', textVi: 'Java hoặc Dart' },
        { id: 'd', textEn: 'Groove-Python', textVi: 'Groove-Python' },
      ],
      correctIds: ['b'],
    },
    {
      id: 33,
      originalNumber: 33,
      questionEn:
        '[Câu bị mất đề trong bản gốc] Consider class A and class B in different packages, where class B attempts to extend non-public class A. What happens?',
      questionVi:
        '[Bản gốc mất câu hỏi — tái tạo từ phần Giải thích] Đoạn mã gồm class A và class B ở hai package khác nhau, class B kế thừa class A không khai báo public sẽ xảy ra điều gì?',
      options: [
        { id: 'A', textEn: 'Error at run time', textVi: 'Lỗi tại thời điểm chạy (run time)' },
        { id: 'B', textEn: 'Prints Class B', textVi: 'In ra "Class B"' },
        { id: 'C', textEn: 'Error at compile time', textVi: 'Lỗi tại thời điểm biên dịch (compile time)' },
        { id: 'D', textEn: 'Throws an exception', textVi: 'Ném ra một ngoại lệ (exception)' },
      ],
      correctIds: ['C'],
      note: 'Đoạn mã sẽ lỗi biên dịch vì class A và class B nằm ở hai package khác nhau, và class B cố gắng kế thừa class A. Để hoạt động được, class A phải được khai báo là public. Nếu không khai báo là public, nó chỉ có thể truy cập bên trong cùng package (p) của nó.',
    },
    {
      id: 34,
      originalNumber: 34,
      questionEn: 'Where in an HTML document is the correct place to refer to an external style sheet?',
      questionVi: 'Đâu là vị trí đúng trong tài liệu HTML để tham chiếu đến một tệp CSS bên ngoài (external style sheet)?',
      options: [
        { id: 'a', textEn: 'At the end of the document', textVi: 'Ở cuối tài liệu' },
        { id: 'b', textEn: 'In the <body> section', textVi: 'Trong phần <body>' },
        { id: 'c', textEn: 'Any where', textVi: 'Bất cứ đâu' },
        { id: 'd', textEn: 'In the <head> section', textVi: 'Trong phần <head>' },
      ],
      correctIds: ['d'],
    },
    {
      id: 35,
      originalNumber: 35,
      questionEn: 'In Java, a class can inherit from how many other classes?',
      questionVi: 'Trong Java, một lớp có thể kế thừa từ bao nhiêu lớp khác?',
      options: [
        { id: 'A', textEn: 'A class can inherit from many other classes', textVi: 'Một lớp có thể kế thừa từ nhiều lớp khác' },
        { id: 'B', textEn: 'A class can inherit only from one another class', textVi: 'Một lớp chỉ có thể kế thừa từ một lớp khác' },
        {
          id: 'C',
          textEn: 'A class can inherit from many other classes but it has to be in the same package',
          textVi: 'Một lớp có thể kế thừa từ nhiều lớp khác nhưng phải cùng một package',
        },
        { id: 'D', textEn: 'A class cannot inherit from another class', textVi: 'Một lớp không thể kế thừa từ lớp khác' },
      ],
      correctIds: ['B'],
    },
    {
      id: 36,
      originalNumber: 36,
      questionEn: 'The cyclomatic complexity metric provides the designer with information regarding the number of',
      questionVi: 'Chỉ số độ phức tạp Cyclomatic (cyclomatic complexity) cung cấp cho người thiết kế thông tin về số lượng:',
      options: [
        { id: 'a', textEn: 'errors in the program', textVi: 'số lỗi trong chương trình' },
        { id: 'b', textEn: 'independent logic paths in the program', textVi: 'số đường dẫn logic độc lập trong chương trình' },
        { id: 'c', textEn: 'statements in the program', textVi: 'số câu lệnh trong chương trình' },
        { id: 'd', textEn: 'cycles in the program', textVi: 'số vòng lặp trong chương trình' },
      ],
      correctIds: ['b'],
    },
    {
      id: 37,
      originalNumber: 37,
      questionEn: 'Which of the following is not a UML diagram?',
      questionVi: 'Biểu đồ nào sau đây KHÔNG phải là biểu đồ UML?',
      options: [
        { id: 'a', textEn: 'Deployment diagram', textVi: 'Biểu đồ triển khai (Deployment diagram)' },
        { id: 'b', textEn: 'Component diagram', textVi: 'Biểu đồ thành phần (Component diagram)' },
        { id: 'c', textEn: 'State-chart diagram', textVi: 'Biểu đồ trạng thái (State-chart diagram)' },
        { id: 'd', textEn: 'Relationship diagram', textVi: 'Biểu đồ quan hệ (Relationship diagram)' },
      ],
      correctIds: ['d'],
    },
    {
      id: 38,
      originalNumber: 38,
      questionEn:
        'In Java, a subclass of an abstract class may not implement the abstract methods of the parent class. So what is that subclass?',
      questionVi:
        'Trong Java, một lớp con của lớp trừu tượng (abstract class) có thể không triển khai các phương thức trừu tượng của lớp cha. Vậy lớp con đó phải là gì?',
      options: [
        { id: 'A', textEn: 'That subclass is a concrete class (not an abstract class)', textVi: 'Lớp con đó là một lớp cụ thể (không phải lớp trừu tượng)' },
        { id: 'B', textEn: 'That subclass is a final class', textVi: 'Lớp con đó là một lớp final' },
        { id: 'C', textEn: 'That subclass is an interface', textVi: 'Lớp con đó là một interface' },
        { id: 'D', textEn: 'That subclass is an abstract class.', textVi: 'Lớp con đó là một lớp trừu tượng (abstract class).' },
      ],
      correctIds: ['D'],
    },
    {
      id: 39,
      originalNumber: 39,
      questionEn:
        'Which of the following processes in Time Management that outputs include an activity list, activity attributes, a milestone list, and project management plan updates.',
      questionVi:
        'Quy trình nào sau đây trong Quản lý Thời gian (Time Management) có đầu ra bao gồm: danh sách hoạt động, thuộc tính hoạt động, danh sách cột mốc (milestone list) và cập nhật kế hoạch quản lý dự án?',
      options: [
        { id: 'a', textEn: 'activity sequencing', textVi: 'Sắp xếp thứ tự hoạt động (activity sequencing)' },
        { id: 'b', textEn: 'planning schedule management', textVi: 'Lập kế hoạch quản lý tiến độ (planning schedule management)' },
        { id: 'c', textEn: 'estimating activity resources', textVi: 'Ước tính nguồn lực cho hoạt động (estimating activity resources)' },
        { id: 'd', textEn: 'defining activities', textVi: 'Xác định các hoạt động (defining activities)' },
      ],
      correctIds: ['d'],
    },
    {
      id: 40,
      originalNumber: 40,
      questionEn: '[Câu bị mất đề trong bản gốc] What is the value of sum after executing this loop?',
      questionVi:
        '[Bản gốc mất câu hỏi — tái tạo từ phần Giải thích] Giá trị của biến sum sau khi thực thi vòng lặp sau là bao nhiêu?',
      code: `for (int i = 0, sum = 0; i < 10; i += 3)
    sum += i;`,
      options: [
        { id: 'A', textEn: '9', textVi: '9' },
        { id: 'B', textEn: '12', textVi: '12' },
        { id: 'C', textEn: '18', textVi: '18' },
        { id: 'D', textEn: '20', textVi: '20' },
      ],
      correctIds: ['C'],
      note: 'Vòng lặp tăng i thêm 3 đơn vị sau mỗi lần lặp và cộng vào biến sum: Lần lặp 1: i = 0, sum = 0; Lần lặp 2: i = 3, sum = 3; Lần lặp 3: i = 6, sum = 9; Lần lặp 4: i = 9, sum = 18. Dừng lại khi i đạt 12. Do đó giá trị của sum là 18.',
    },
    {
      id: 41,
      originalNumber: 41,
      questionEn:
        'Which of the following guidelines should you follow to ensure successful communication? (Please choose 2 answers.)',
      questionVi:
        'Bạn nên tuân theo những nguyên tắc nào sau đây để đảm bảo giao tiếp thành công? (Vui lòng chọn 2 đáp án.)',
      multiSelect: true,
      requiredCount: 2,
      options: [
        { id: 'a', textEn: 'Presented in a friendly manner.', textVi: 'Trình bày một cách thân thiện.' },
        {
          id: 'b',
          textEn: 'Just thank your listeners when they ask questions.',
          textVi: 'Chỉ cần cảm ơn người nghe khi họ đặt câu hỏi.',
        },
        { id: 'c', textEn: 'Presented in a dignified manner.', textVi: 'Trình bày một cách trang trọng, oai nghiêm.' },
        {
          id: 'd',
          textEn: 'Observe and listen to see if people are paying attention to the information you present.',
          textVi: 'Quan sát và lắng nghe để xem mọi người có đang chú ý đến thông tin bạn trình bày hay không.',
        },
      ],
      correctIds: ['a', 'd'],
    },
    {
      id: 42,
      originalNumber: 42,
      questionEn:
        'Which of the following is not one of the requirement classifications used in Quality Function Deployment (QFD)?',
      questionVi:
        'Mục nào sau đây KHÔNG phải là một trong các cách phân loại yêu cầu được sử dụng trong Triển khai Chức năng Chất lượng (QFD)?',
      options: [
        { id: 'a', textEn: 'normal', textVi: 'Yêu cầu thông thường (normal)' },
        { id: 'b', textEn: 'exciting', textVi: 'Yêu cầu gây hứng thú/vượt mong đợi (exciting)' },
        { id: 'c', textEn: 'Expected', textVi: 'Yêu cầu mong đợi (expected)' },
        { id: 'd', textEn: 'mandatory', textVi: 'Yêu cầu bắt buộc (mandatory)' },
      ],
      correctIds: ['d'],
    },
    {
      id: 43,
      originalNumber: 43,
      questionEn: 'What is Amazon S3?',
      questionVi: 'Amazon S3 là gì?',
      options: [
        {
          id: 'a',
          textEn: 'Is an object storage service that offers industry-leading scalability, data availability, security, and performance.',
          textVi: 'Là dịch vụ lưu trữ đối tượng (object storage) mang lại khả năng mở rộng, tính sẵn sàng dữ liệu, bảo mật và hiệu năng hàng đầu trong ngành.',
        },
        {
          id: 'b',
          textEn: 'Is storage hard drive that offers industry-leading scalability, data availability, security, and performance.',
          textVi: 'Là ổ cứng lưu trữ mang lại khả năng mở rộng, tính sẵn sàng dữ liệu, bảo mật và hiệu năng hàng đầu trong ngành.',
        },
        {
          id: 'c',
          textEn: 'Is an object storage service that does not allow to industry-leading scalability, data availability, security, and performance.',
          textVi: 'Là dịch vụ lưu trữ đối tượng không cho phép khả năng mở rộng, tính sẵn sàng dữ liệu, bảo mật và hiệu năng hàng đầu.',
        },
        { id: 'd', textEn: 'Is a storage hard drive provided by AWS.', textVi: 'Là một ổ cứng lưu trữ do AWS cung cấp.' },
      ],
      correctIds: ['a'],
    },
    {
      id: 44,
      originalNumber: 44,
      questionEn: 'To achieve consensus on decisions in a group, the group leader needs? (Select one or more)',
      questionVi: 'Để đạt được sự đồng thuận trong các quyết định của nhóm, trưởng nhóm cần làm gì? (Chọn một hoặc nhiều đáp án)',
      multiSelect: true,
      requiredCount: 2,
      options: [
        {
          id: 'a',
          textEn: 'Decide for yourself in the direction you think is right',
          textVi: 'Tự mình quyết định theo hướng mà bạn cho là đúng',
        },
        {
          id: 'b',
          textEn: 'Everyone should be involved in the decision-making process',
          textVi: 'Mọi người đều nên được tham gia vào quá trình ra quyết định',
        },
        {
          id: 'c',
          textEn: 'Each person gives an opinion or the pros and cons of a goal-based decision needing to reach a certain consensus.',
          textVi: 'Mỗi người đưa ra ý kiến hoặc nêu ưu, nhược điểm của một quyết định dựa trên mục tiêu để đi đến sự đồng thuận nhất định.',
        },
      ],
      correctIds: ['b', 'c'],
    },
    {
      id: 45,
      originalNumber: 45,
      questionEn: 'What conditions does the Client - Server model satisfy?',
      questionVi: 'Mô hình Client - Server (Khách - Chủ) thỏa mãn những điều kiện nào?',
      options: [
        { id: 'a', textEn: 'A server only serves the request of a client.', textVi: 'Một máy chủ chỉ phục vụ yêu cầu của một máy khách duy nhất.' },
        {
          id: 'b',
          textEn: 'A client can serve multiple Servers. The connection to each server is handled by one thread',
          textVi: 'Một máy khách có thể phục vụ nhiều máy chủ. Kết nối đến mỗi máy chủ được xử lý bởi một luồng (thread).',
        },
        { id: 'c', textEn: 'A client only serves the request of a server.', textVi: 'Một máy khách chỉ phục vụ yêu cầu của một máy chủ.' },
        {
          id: 'd',
          textEn: 'A server can serve multiple clients. The connection to each client is handled by one thread',
          textVi: 'Một máy chủ có thể phục vụ nhiều máy khách. Kết nối đến mỗi máy khách được xử lý bởi một luồng (thread).',
        },
      ],
      correctIds: ['d'],
    },
    {
      id: 46,
      originalNumber: 46,
      questionEn: 'To create an effective message, which of the following guidelines would you follow?',
      questionVi: 'Để tạo ra một thông điệp hiệu quả, bạn sẽ tuân theo nguyên tắc nào sau đây?',
      options: [
        { id: 'a', textEn: 'Use slang', textVi: 'Sử dụng tiếng lóng' },
        { id: 'b', textEn: 'Use confusing language', textVi: 'Sử dụng ngôn ngữ gây khó hiểu' },
        { id: 'c', textEn: 'Use jargon and local words', textVi: 'Sử dụng biệt ngữ chuyên ngành và từ ngữ địa phương' },
        { id: 'd', textEn: 'Choose suitable words that are easy to understand', textVi: 'Lựa chọn từ ngữ phù hợp và dễ hiểu' },
      ],
      correctIds: ['d'],
    },
    {
      id: 47,
      originalNumber: 47,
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
        { id: 'A', textEn: 'Number of students with math scores.', textVi: 'Số lượng sinh viên có điểm toán.' },
        { id: 'B', textEn: 'Number of students returned is 4.', textVi: 'Số lượng sinh viên trả về là 4.' },
        {
          id: 'C',
          textEn: 'The method is error, because of casting from long (8 bytes) to int (4 bytes)',
          textVi: 'Phương thức bị lỗi vì ép kiểu từ long (8 byte) sang int (4 byte).',
        },
        {
          id: 'D',
          textEn: 'Number of students with math scores greater than or equal to the average math score of all students.',
          textVi: 'Số lượng sinh viên có điểm toán lớn hơn hoặc bằng điểm toán trung bình của tất cả sinh viên.',
        },
      ],
      correctIds: ['B'],
      note: 'Điểm toán trung bình = (8.0 + 7.5 + 3.0 + 9.0 + 4.0 + 3.0 + 8.0) / 7 = 42.5 / 7 ≈ 6.07. Có 4 sinh viên đạt >= 6.07 là John (8.0), Peter (7.5), Jane (9.0), Adam (8.0).',
    },
    {
      id: 48,
      originalNumber: 48,
      questionEn: 'In Java (from jdk 1.8+), what is a static method in an interface? (Choose all correct answers)',
      questionVi: 'Trong Java (từ JDK 1.8 trở lên), phương thức tĩnh (static method) trong interface là gì? (Chọn tất cả đáp án đúng)',
      multiSelect: true,
      requiredCount: 3,
      options: [
        {
          id: 'A',
          textEn: 'A static method in an interface is a method that has been implemented explicitly.',
          textVi: 'Phương thức static trong interface là một phương thức đã được cài đặt (viết thân hàm) rõ ràng.',
        },
        {
          id: 'B',
          textEn: 'A static method in an interface has the static keyword.',
          textVi: 'Phương thức static trong interface có từ khóa static.',
        },
        {
          id: 'C',
          textEn: 'Subclasses cannot override a static method in an interface.',
          textVi: 'Các lớp con không thể ghi đè (override) phương thức static trong interface.',
        },
        {
          id: 'D',
          textEn: 'Subclasses can override a static method in an interface.',
          textVi: 'Các lớp con có thể ghi đè (override) phương thức static trong interface.',
        },
      ],
      correctIds: ['A', 'B', 'C'],
    },
    {
      id: 49,
      originalNumber: 49,
      questionEn: 'Which of the following mindsets will always help you be more successful in your communication?',
      questionVi: 'Tư duy nào sau đây sẽ luôn giúp bạn thành công hơn trong giao tiếp?',
      options: [
        {
          id: 'a',
          textEn: 'See what other people do wrong so that I can avoid',
          textVi: 'Nhìn xem người khác làm sai điều gì để mình tránh',
        },
        { id: 'b', textEn: 'Always look at others with a positive eye', textVi: 'Luôn nhìn nhận người khác với ánh mắt tích cực' },
        {
          id: 'c',
          textEn: 'Always see what I can learn from others and how I will communicate to be better',
          textVi: 'Luôn xem mình có thể học hỏi được gì từ người khác và cách mình giao tiếp sao cho tốt hơn',
        },
        { id: 'd', textEn: "Let's simplify the problem", textVi: 'Hãy đơn giản hóa vấn đề' },
      ],
      correctIds: ['c'],
    },
    {
      id: 50,
      originalNumber: 50,
      questionEn: 'How many ways to access Amazon EC2?',
      questionVi: 'Có bao nhiêu cách để truy cập Amazon EC2?',
      options: [
        { id: 'a', textEn: '2', textVi: '2 cách' },
        { id: 'b', textEn: '4', textVi: '4 cách' },
        { id: 'c', textEn: '3', textVi: '3 cách' },
        { id: 'd', textEn: '1', textVi: '1 cách' },
      ],
      correctIds: ['c'],
      note: 'Ba cách để truy cập Amazon EC2 là: 1. AWS Management Console (Bảng điều khiển quản lý AWS), 2. AWS Command Line Interface (CLI - Giao diện dòng lệnh), 3. AWS SDKs (Bộ công cụ phát triển phần mềm AWS).',
    },
  ],
}
