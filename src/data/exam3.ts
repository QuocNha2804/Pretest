import type { Exam } from '../types/quiz'

export const EXAM_3: Exam = {
  id: 'de-3',
  title: 'Đề 3 — Bộ câu hỏi song ngữ',
  subtitle: 'Phần 3 · 47 câu',
  badge: 'ĐỀ 03',
  description:
    'Giữ nguyên đánh số gốc (1–3, 5–48). Bao gồm Usability, UML, Critical Path Method, LOC, UDP/TCP Socket và ghi chú đối chiếu.',
  questions: [
    {
      id: 1,
      originalNumber: 1,
      questionEn: 'Which of the items listed below is not one of the software engineering layers?',
      questionVi: 'Mục nào dưới đây KHÔNG phải là một trong các tầng (layers) của kỹ nghệ phần mềm?',
      code: `+---------------+
|    Process    |
+---------------+
|    Methods    |
+---------------+
|     Tools     |
+---------------+
| Quality Focus |
+---------------+`,
      options: [
        { id: 'a', textEn: 'Manufacturing', textVi: 'Sản xuất chế tạo (Manufacturing)' },
        { id: 'b', textEn: 'Tools', textVi: 'Công cụ (Tools)' },
        { id: 'c', textEn: 'Methods', textVi: 'Phương pháp (Methods)' },
        { id: 'd', textEn: 'Process', textVi: 'Quy trình (Process)' },
      ],
      correctIds: ['a'],
    },
    {
      id: 2,
      originalNumber: 2,
      questionEn: 'A servlet is a Java class that extends the:',
      questionVi: 'Một Servlet là một lớp Java kế thừa từ:',
      options: [
        { id: 'a', textEn: 'HttpGenericServlet class', textVi: 'Lớp HttpGenericServlet' },
        { id: 'b', textEn: 'HttpServletRequest class', textVi: 'Lớp HttpServletRequest' },
        { id: 'c', textEn: 'Servlet class', textVi: 'Lớp Servlet' },
        { id: 'd', textEn: 'HttpServlet class', textVi: 'Lớp HttpServlet' },
      ],
      correctIds: ['d'],
    },
    {
      id: 3,
      originalNumber: 3,
      questionEn: 'Usability questionnaires are most meaningful to the interface designers when completed by.',
      questionVi: 'Các bảng câu hỏi đánh giá tính khả dụng (usability questionnaires) có ý nghĩa nhất đối với người thiết kế giao diện khi được hoàn thành bởi:',
      options: [
        { id: 'a', textEn: 'customers', textVi: 'Khách hàng (người mua sản phẩm)' },
        { id: 'b', textEn: 'experienced programmers', textVi: 'Các lập trình viên có kinh nghiệm' },
        { id: 'c', textEn: 'product users', textVi: 'Người dùng sản phẩm (product users)' },
        { id: 'd', textEn: 'project managers', textVi: 'Quản lý dự án (project managers)' },
      ],
      correctIds: ['c'],
    },
    {
      id: 4,
      originalNumber: 5,
      questionEn: 'Enter your email address in the Cc - Carbon Copy section for what?',
      questionVi: 'Nhập địa chỉ email vào mục Cc (Carbon Copy - Đồng kính gửi) dùng để làm gì?',
      options: [
        {
          id: 'a',
          textEn: "Send a copy of the email to the recipient, not allowing other recipients to see this recipient's email address",
          textVi: 'Gửi một bản sao email đến người nhận, không cho phép người nhận khác thấy địa chỉ email này',
        },
        {
          id: 'b',
          textEn: "Send a copy of the email to the recipient, allowing all other recipients to see this recipient's email address",
          textVi: 'Gửi một bản sao email đến người nhận, cho phép tất cả người nhận khác nhìn thấy địa chỉ email này',
        },
        { id: 'c', textEn: 'Copy email into carbon paper for archiving', textVi: 'Sao chép email ra giấy than để lưu trữ' },
      ],
      correctIds: ['b'],
    },
    {
      id: 5,
      originalNumber: 6,
      questionEn: 'To achieve consensus on decisions in a group, the group leader needs? (Select one or more)',
      questionVi: 'Để đạt được sự đồng thuận trong các quyết định của nhóm, trưởng nhóm cần làm gì? (Chọn một hoặc nhiều đáp án)',
      multiSelect: true,
      requiredCount: 2,
      options: [
        {
          id: 'a',
          textEn: 'Everyone should be involved in the decision-making process',
          textVi: 'Mọi người đều nên được tham gia vào quá trình ra quyết định',
        },
        {
          id: 'b',
          textEn: 'Each person gives an opinion or the pros and cons of a goal-based decision needing to reach a certain consensus.',
          textVi: 'Mỗi người đưa ra ý kiến hoặc ưu, nhược điểm của một quyết định dựa trên mục tiêu để đi đến sự đồng thuận nhất định.',
        },
        {
          id: 'c',
          textEn: 'Decide for yourself in the direction you think is right',
          textVi: 'Tự mình quyết định theo hướng mà bạn cho là đúng',
        },
      ],
      correctIds: ['a', 'b'],
    },
    {
      id: 6,
      originalNumber: 7,
      questionEn: 'What is Flutter framework?',
      questionVi: 'Framework Flutter là gì?',
      options: [
        { id: 'a', textEn: 'Web Framework', textVi: 'Framework phát triển Web' },
        { id: 'b', textEn: 'Javascript Framework', textVi: 'Framework JavaScript' },
        { id: 'c', textEn: 'Programming Language', textVi: 'Ngôn ngữ lập trình' },
        { id: 'd', textEn: 'Mobile UI Framework', textVi: 'Framework giao diện di động (Mobile UI Framework)' },
      ],
      correctIds: ['d'],
    },
    {
      id: 7,
      originalNumber: 8,
      questionEn: 'To organize elements into groups we use',
      questionVi: 'Để tổ chức các phần tử thành các nhóm, chúng ta sử dụng:',
      options: [
        { id: 'a', textEn: 'Component', textVi: 'Thành phần (Component)' },
        { id: 'b', textEn: 'Class and interface', textVi: 'Lớp và giao diện (Class and interface)' },
        { id: 'c', textEn: 'Package', textVi: 'Gói (Package)' },
        { id: 'd', textEn: 'Class', textVi: 'Lớp (Class)' },
      ],
      correctIds: ['c'],
      note: 'Bản gốc chỉ ghi đáp án đúng: Package (Gói). Các lựa chọn gây nhiễu được bổ sung theo đúng câu tương ứng ở Đề 1 & Đề 2.',
    },
    {
      id: 8,
      originalNumber: 9,
      questionEn: 'What is wrong with this sequence of code?',
      questionVi: 'Đoạn mã sau đây bị lỗi ở đâu?',
      code: `total = 100;
int total;`,
      options: [
        { id: 'a', textEn: 'Nothing is wrong', textVi: 'Không có gì sai' },
        { id: 'b', textEn: 'A variable must be declared before it can be used', textVi: 'Một biến phải được khai báo trước khi có thể sử dụng' },
        { id: 'c', textEn: '"total" is a reserved word', textVi: '"total" là một từ khóa dành riêng' },
        { id: 'd', textEn: 'Runtime error', textVi: 'Lỗi tại thời điểm chạy (runtime error)' },
      ],
      correctIds: ['b'],
    },
    {
      id: 9,
      originalNumber: 10,
      questionEn: 'Choose the correct HTML element to define important(strong, bold) text?',
      questionVi: 'Chọn phần tử HTML đúng để định nghĩa văn bản quan trọng (in đậm)?',
      options: [
        { id: 'a', textEn: '<a>', textVi: 'Thẻ <a> (tạo liên kết)' },
        { id: 'b', textEn: '<i>', textVi: 'Thẻ <i> (in nghiêng)' },
        { id: 'c', textEn: '<b>', textVi: 'Thẻ <b> (in đậm)' },
        { id: 'd', textEn: '<h1>', textVi: 'Thẻ <h1> (tiêu đề cấp 1)' },
      ],
      correctIds: ['c'],
    },
    {
      id: 10,
      originalNumber: 11,
      questionEn: 'Which of the following mindsets will always help you be more successful in your communication?',
      questionVi: 'Tư duy nào sau đây sẽ luôn giúp bạn thành công hơn trong giao tiếp?',
      options: [
        {
          id: 'a',
          textEn: 'Always see what I can learn from others and how I will communicate to be better',
          textVi: 'Luôn xem mình có thể học hỏi được gì từ người khác và cách mình giao tiếp sao cho tốt hơn',
        },
        { id: 'b', textEn: "Let's simplify the problem", textVi: 'Hãy đơn giản hóa vấn đề' },
        { id: 'c', textEn: 'Always look at others with a positive eye', textVi: 'Luôn nhìn nhận người khác với ánh mắt tích cực' },
        {
          id: 'd',
          textEn: 'See what other people do wrong so that I can avoid',
          textVi: 'Nhìn xem người khác làm sai điều gì để mình tránh',
        },
      ],
      correctIds: ['a'],
    },
    {
      id: 11,
      originalNumber: 12,
      questionEn: 'S3 in AWS is...',
      questionVi: 'S3 trong AWS là viết tắt của...',
      options: [
        { id: 'a', textEn: 'Serialization Storage Service', textVi: 'Serialization Storage Service' },
        { id: 'b', textEn: 'Simple Storage Service', textVi: 'Simple Storage Service (Dịch vụ lưu trữ đơn giản)' },
        { id: 'c', textEn: 'Shortly Storage Service', textVi: 'Shortly Storage Service' },
        { id: 'd', textEn: 'Super Storage Service', textVi: 'Super Storage Service' },
      ],
      correctIds: ['b'],
    },
    {
      id: 12,
      originalNumber: 13,
      questionEn: 'Inheritance is also known as:',
      questionVi: 'Tính kế thừa (Inheritance) còn được gọi là:',
      options: [
        { id: 'a', textEn: 'Stereotyping', textVi: 'Định khuôn (Stereotyping)' },
        { id: 'b', textEn: 'Association', textVi: 'Mối quan hệ liên kết (Association)' },
        { id: 'c', textEn: 'Polymorphism', textVi: 'Tính đa hình (Polymorphism)' },
        { id: 'd', textEn: 'Generalization', textVi: 'Tổng quát hóa (Generalization)' },
      ],
      correctIds: ['d'],
    },
    {
      id: 13,
      originalNumber: 14,
      questionEn: 'Where in an HTML document is the correct place to refer to an external style sheet?',
      questionVi: 'Đâu là vị trí đúng trong tài liệu HTML để tham chiếu đến một tệp CSS bên ngoài (external style sheet)?',
      options: [
        { id: 'a', textEn: 'In the <head> section', textVi: 'Trong phần <head>' },
        { id: 'b', textEn: 'In the <body> section', textVi: 'Trong phần <body>' },
        { id: 'c', textEn: 'Any where', textVi: 'Bất cứ đâu' },
        { id: 'd', textEn: 'At the end of the document', textVi: 'Ở cuối tài liệu' },
      ],
      correctIds: ['a'],
    },
    {
      id: 14,
      originalNumber: 15,
      questionEn: 'If you are the leader of the group, which of the following can resolve conflicts in the group?',
      questionVi: 'Nếu bạn là trưởng nhóm, cách nào sau đây có thể giúp giải quyết xung đột trong nhóm?',
      options: [
        {
          id: 'a',
          textEn: 'Ask a more reputable person to find out the cause and find a solution',
          textVi: 'Nhờ một người có uy tín hơn tìm hiểu nguyên nhân và đưa ra giải pháp',
        },
        { id: 'b', textEn: 'All is correct', textVi: 'Tất cả đều đúng' },
        {
          id: 'c',
          textEn: 'Be willing to admit fault, if you are the one at fault.',
          textVi: 'Sẵn sàng nhận lỗi nếu bạn là người có lỗi.',
        },
        {
          id: 'd',
          textEn: 'Meet the members directly to ask for the reason',
          textVi: 'Gặp trực tiếp các thành viên để hỏi rõ lý do',
        },
      ],
      correctIds: ['c'],
      note: 'Bản gốc đánh dấu c, khác với Phần 1 (câu 11) vốn đánh dấu "All is correct".',
    },
    {
      id: 15,
      originalNumber: 16,
      questionEn: 'Which of following are advantages of using LOC (lines of code) as a size-oriented metric?',
      questionVi: 'Điều nào sau đây là ưu điểm của việc sử dụng LOC (số dòng mã) làm độ đo theo kích thước?',
      options: [
        { id: 'a', textEn: 'LOC is easily computed.', textVi: 'LOC rất dễ tính toán.' },
        {
          id: 'b',
          textEn: 'LOC can be computed before a design is completed.',
          textVi: 'LOC có thể được tính toán trước khi hoàn thành thiết kế.',
        },
        { id: 'c', textEn: 'LOC is a language dependent measure.', textVi: 'LOC là độ đo phụ thuộc vào ngôn ngữ lập trình.' },
        { id: 'd', textEn: 'LOC is a language independent measure.', textVi: 'LOC là độ đo độc lập với ngôn ngữ lập trình.' },
      ],
      correctIds: ['a'],
    },
    {
      id: 16,
      originalNumber: 17,
      questionEn: '______ is a network diagramming technique used to predict total project duration.',
      questionVi: '______ là một kỹ thuật vẽ sơ đồ mạng được dùng để dự đoán tổng thời gian thực hiện dự án.',
      options: [
        { id: 'a', textEn: 'Critical path method', textVi: 'Phương pháp đường găng (Critical Path Method - CPM)' },
        { id: 'b', textEn: 'A Gantt chart', textVi: 'Biểu đồ Gantt' },
        { id: 'c', textEn: 'PERT', textVi: 'Kỹ thuật đánh giá và rà soát chương trình (PERT)' },
        { id: 'd', textEn: 'Crashing', textVi: 'Kỹ thuật rút ngắn tiến độ (Crashing)' },
      ],
      correctIds: ['a'],
    },
    {
      id: 17,
      originalNumber: 18,
      questionEn:
        'Which of the following processes in Time Management that outputs include an activity list, activity attributes, a milestone list, and project management plan updates?',
      questionVi:
        'Quy trình nào sau đây trong Quản lý Thời gian có đầu ra bao gồm: danh sách hoạt động, thuộc tính hoạt động, danh sách cột mốc và cập nhật kế hoạch quản lý dự án?',
      options: [
        { id: 'a', textEn: 'planning schedule management', textVi: 'Lập kế hoạch quản lý tiến độ' },
        { id: 'b', textEn: 'activity sequencing', textVi: 'Sắp xếp thứ tự hoạt động' },
        { id: 'c', textEn: 'estimating activity resources', textVi: 'Ước tính nguồn lực cho hoạt động' },
        { id: 'd', textEn: 'defining activities', textVi: 'Xác định các hoạt động (defining activities)' },
      ],
      correctIds: ['d'],
    },
    {
      id: 18,
      originalNumber: 19,
      questionEn:
        'Which of the following guidelines should you follow to ensure successful communication? Please choose 2 answers.',
      questionVi:
        'Bạn nên tuân theo những nguyên tắc nào sau đây để đảm bảo giao tiếp thành công? Vui lòng chọn 2 đáp án.',
      multiSelect: true,
      requiredCount: 2,
      options: [
        {
          id: 'a',
          textEn: 'Just thank your listeners when they ask questions.',
          textVi: 'Chỉ cần cảm ơn người nghe khi họ đặt câu hỏi.',
        },
        {
          id: 'b',
          textEn: 'Observe and listen to see if people are paying attention to the information you present.',
          textVi: 'Quan sát và lắng nghe để xem mọi người có đang chú ý đến thông tin bạn trình bày hay không.',
        },
        { id: 'c', textEn: 'Presented in a dignified(trang trọng) manner.', textVi: 'Trình bày một cách trang trọng, đĩnh đạc.' },
        { id: 'd', textEn: 'Presented in a friendly manner.', textVi: 'Trình bày một cách thân thiện.' },
      ],
      correctIds: ['b', 'c'],
    },
    {
      id: 19,
      originalNumber: 20,
      questionEn: 'What is Amazon S3? (Simple Storage Service)',
      questionVi: 'Amazon S3 là gì? (Dịch vụ lưu trữ đơn giản)',
      options: [
        {
          id: 'a',
          textEn: 'Is an object storage service that offers industry-leading scalability, data availability, security, and performance.',
          textVi: 'Là dịch vụ lưu trữ đối tượng (object storage) mang lại khả năng mở rộng, tính sẵn sàng dữ liệu, bảo mật và hiệu năng hàng đầu trong ngành.',
        },
        { id: 'b', textEn: 'Is a storage hard drive provided by AWS.', textVi: 'Là ổ cứng lưu trữ do AWS cung cấp.' },
        {
          id: 'c',
          textEn: 'Is an object storage service that does not allow to industry-leading scalability, data availability, security, and performance.',
          textVi: 'Là dịch vụ lưu trữ đối tượng không cho phép khả năng mở rộng, tính sẵn sàng dữ liệu, bảo mật và hiệu năng hàng đầu.',
        },
        {
          id: 'd',
          textEn: 'Is storage hard drive that offers industry-leading scalability, data availability, security, and performance.',
          textVi: 'Là ổ cứng lưu trữ mang lại khả năng mở rộng, tính sẵn sàng dữ liệu, bảo mật và hiệu năng hàng đầu.',
        },
      ],
      correctIds: ['a'],
    },
    {
      id: 20,
      originalNumber: 21,
      questionEn: 'In general, you should use the Post method instead of the Get method when',
      questionVi: 'Nói chung, bạn nên sử dụng phương thức POST thay vì phương thức GET khi:',
      options: [
        { id: 'a', textEn: "When you're transferring 4 KB or less of data", textVi: 'Khi bạn truyền dữ liệu từ 4 KB trở xuống' },
        { id: 'b', textEn: 'The request writes data to the server', textVi: 'Yêu cầu ghi dữ liệu lên máy chủ (server)' },
        {
          id: 'c',
          textEn: 'You want users to be able to include parameters in their bookmarks',
          textVi: 'Bạn muốn người dùng có thể lưu kèm tham số vào dấu trang (bookmark)',
        },
        { id: 'd', textEn: 'The request reads data from the server', textVi: 'Yêu cầu đọc dữ liệu từ máy chủ' },
      ],
      correctIds: ['b'],
    },
    {
      id: 21,
      originalNumber: 22,
      questionEn:
        'Which of the following is not one of the requirement classifications used in Quality Function Deployment (QFD)? (exciting, mandatory, normal)',
      questionVi:
        'Mục nào sau đây KHÔNG phải là một trong các phân loại yêu cầu trong Triển khai Chức năng Chất lượng (QFD)?',
      options: [
        { id: 'a', textEn: 'expected (Chat)', textVi: 'Yêu cầu mong đợi (expected) — bản gốc ghi (Chat)' },
        { id: 'b', textEn: 'exciting (Đáp án gốc)', textVi: 'Yêu cầu gây hứng thú/vượt mong đợi (exciting) — bản gốc ghi (Đáp án gốc)' },
        { id: 'c', textEn: 'mandatory', textVi: 'Yêu cầu bắt buộc (mandatory)' },
        { id: 'd', textEn: 'normal', textVi: 'Yêu cầu thông thường (normal)' },
      ],
      correctIds: ['b'],
      note: 'Bản gốc tô đỏ cả a. expected (Chat) và b. exciting (Đáp án gốc). Tuy nhiên theo lý thuyết QFD chuẩn (gồm 3 loại: Normal, Expected, Exciting), đáp án không thuộc QFD là "mandatory" (c).',
    },
    {
      id: 22,
      originalNumber: 23,
      questionEn: 'If x is an integer, the expression (x > 0) ? 1 : ((x == 0) ? 0 : -1)',
      questionVi: 'Nếu x là một số nguyên, biểu thức (x > 0) ? 1 : ((x == 0) ? 0 : -1) có ý nghĩa gì?',
      options: [
        { id: 'a', textEn: 'Has the value 1 if x is greater than 0', textVi: 'Có giá trị bằng 1 nếu x lớn hơn 0' },
        { id: 'b', textEn: 'Has the value 0 if x is equal to 0', textVi: 'Có giá trị bằng 0 nếu x bằng 0' },
        { id: 'c', textEn: 'All of the above', textVi: 'Tất cả các phát biểu trên đều đúng' },
        { id: 'd', textEn: 'Has the value -1 if x is less than 0', textVi: 'Có giá trị bằng -1 nếu x nhỏ hơn 0' },
      ],
      correctIds: ['c'],
    },
    {
      id: 23,
      originalNumber: 24,
      questionEn: 'Data encapsulation means',
      questionVi: 'Đóng gói dữ liệu (Data encapsulation) có nghĩa là:',
      options: [
        { id: 'a', textEn: 'Putting all the data inside the program code', textVi: 'Đặt toàn bộ dữ liệu trực tiếp bên trong mã chương trình' },
        { id: 'b', textEn: 'Archiving data to a file so it can later be read back in', textVi: 'Lưu trữ dữ liệu vào một tệp để có thể đọc lại sau' },
        {
          id: 'c',
          textEn: "Storing an object's data in its instance variables with access through its methods",
          textVi: 'Lưu trữ dữ liệu của đối tượng trong các biến thực thể (instance variables) và truy cập thông qua các phương thức của nó',
        },
        {
          id: 'd',
          textEn: 'Putting some information in a time capsule and burying it in your backyard',
          textVi: 'Cho một số thông tin vào hộp thời gian rồi chôn ở sân sau nhà bạn',
        },
      ],
      correctIds: ['c'],
    },
    {
      id: 24,
      originalNumber: 25,
      questionEn: 'Which HTML attribute is used to define inline styles?',
      questionVi: 'Thuộc tính HTML nào được dùng để định nghĩa kiểu dáng nội tuyến (inline styles)?',
      options: [
        { id: 'a', textEn: 'class', textVi: 'Thuộc tính class' },
        { id: 'b', textEn: 'styles', textVi: 'Thuộc tính styles' },
        { id: 'c', textEn: 'id', textVi: 'Thuộc tính id' },
        { id: 'd', textEn: 'style', textVi: 'Thuộc tính style' },
      ],
      correctIds: ['d'],
    },
    {
      id: 25,
      originalNumber: 26,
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
      id: 26,
      originalNumber: 27,
      questionEn: 'In your opinion, what is the sitting position that shows you are a professional listener?',
      questionVi: 'Theo bạn, tư thế ngồi nào thể hiện bạn là một người lắng nghe chuyên nghiệp?',
      options: [
        { id: 'a', textEn: 'Eyes looking straight, hands on the table', textVi: 'Mắt nhìn thẳng, hai tay đặt trên bàn' },
        { id: 'b', textEn: 'Eyes looking straight, body leaning forward', textVi: 'Mắt nhìn thẳng, người hơi ngả về phía trước' },
        {
          id: 'c',
          textEn: 'Eyes looking straight, back against the chair, legs crossed',
          textVi: 'Mắt nhìn thẳng, lưng tựa ghế, chân bắt chéo',
        },
        {
          id: 'd',
          textEn: 'Eyes looking straight, body facing forward, hands resting on the table, head nodding according to the story',
          textVi: 'Mắt nhìn thẳng, người hướng về phía trước, tay đặt nhẹ trên bàn, gật đầu hưởng ứng theo câu chuyện',
        },
      ],
      correctIds: ['d'],
    },
    {
      id: 27,
      originalNumber: 28,
      questionEn: 'What is wrong with this code?',
      questionVi: 'Đoạn mã sau đây bị lỗi ở đâu?',
      code: `int i, j, sum;
i= 100;
sum = i + j;`,
      options: [
        {
          id: 'A',
          textEn: "You can't declare and initialize a variable in the same line of code",
          textVi: 'Bạn không thể khai báo và khởi tạo biến trên cùng một dòng lệnh',
        },
        { id: 'B', textEn: 'The value of j is not initialized', textVi: 'Giá trị của biến j chưa được khởi tạo' },
        { id: 'C', textEn: 'Nothing is wrong', textVi: 'Không có gì sai' },
        { id: 'D', textEn: "You can't initialize the variable i to 100", textVi: 'Bạn không thể khởi tạo biến i bằng 100' },
      ],
      correctIds: ['B'],
      note: 'Trong bản gốc, đáp án B được tô màu xanh lá để đánh dấu đáp án đúng.',
    },
    {
      id: 28,
      originalNumber: 29,
      questionEn: 'Socket Programming: What are major differences between UDP and TCP protocols? (Select one or more)',
      questionVi: 'Lập trình Socket: Những khác biệt chính giữa giao thức UDP và TCP là gì? (Chọn một hoặc nhiều đáp án)',
      multiSelect: true,
      requiredCount: 2,
      options: [
        {
          id: 'a',
          textEn: 'TCP is best for speed demanding applications; UDP is best for applications that require reliability.',
          textVi: 'TCP tốt nhất cho các ứng dụng đòi hỏi tốc độ; UDP tốt nhất cho các ứng dụng đòi hỏi độ tin cậy.',
        },
        {
          id: 'b',
          textEn: 'TCP ensures that data arrives exactly as it was sent; UDP does not guarantee data transfer, packets may be lost.',
          textVi: 'TCP đảm bảo dữ liệu đến nơi chính xác như khi gửi; UDP không đảm bảo việc truyền dữ liệu, các gói tin có thể bị mất.',
        },
        {
          id: 'c',
          textEn: 'TCP is faster than UDP, because TCP has good control over error checking of data streams, tracking data packets.',
          textVi: 'TCP nhanh hơn UDP vì TCP kiểm soát tốt việc kiểm tra lỗi dữ liệu và theo dõi gói tin.',
        },
        {
          id: 'd',
          textEn: 'UDP is faster than TCP, because UDP does not provide error checking and does not control the flow of data.',
          textVi: 'UDP nhanh hơn TCP vì UDP không kiểm tra lỗi và không kiểm soát luồng dữ liệu.',
        },
      ],
      correctIds: ['b', 'd'],
      note: 'Trong bản gốc, cả b và d đều được tô màu xanh lá để đánh dấu đáp án đúng.',
    },
    {
      id: 29,
      originalNumber: 30,
      questionEn: 'The cyclomatic complexity metric provides the designer with information regarding the number of.',
      questionVi: 'Chỉ số độ phức tạp Cyclomatic (cyclomatic complexity) cung cấp cho người thiết kế thông tin về số lượng:',
      options: [
        { id: 'a', textEn: 'statements in the program', textVi: 'Số câu lệnh trong chương trình' },
        { id: 'b', textEn: 'errors in the program', textVi: 'Số lỗi trong chương trình' },
        { id: 'c', textEn: 'independent logic paths in the program', textVi: 'Số đường dẫn logic độc lập trong chương trình' },
        { id: 'd', textEn: 'cycles in the program', textVi: 'Số vòng lặp trong chương trình' },
      ],
      correctIds: ['c'],
    },
    {
      id: 30,
      originalNumber: 31,
      questionEn: 'What is the value of sum after executing this loop:',
      questionVi: 'Giá trị của biến sum sau khi thực thi vòng lặp sau là bao nhiêu:',
      code: `for (int i = 0, sum = 0; i < 10; i += 3)
    sum += i;`,
      options: [
        { id: 'A', textEn: '17', textVi: '17' },
        { id: 'B', textEn: '18', textVi: '18' },
        { id: 'C', textEn: '20', textVi: '20' },
        { id: 'D', textEn: '9', textVi: '9' },
      ],
      correctIds: ['B'],
      note: 'Bản gốc bị thiếu đoạn code vòng lặp ở câu 31 (đây là cùng câu hỏi vòng lặp for như câu 33 ngay bên dưới: for (int i = 0, sum = 0; i < 10; i += 3) sum += i;).',
    },
    {
      id: 31,
      originalNumber: 32,
      questionEn: 'Which framework to develop Hybrid App?',
      questionVi: 'Framework nào được sử dụng để phát triển ứng dụng lai (Hybrid App)?',
      options: [
        { id: 'a', textEn: 'React Native', textVi: 'React Native' },
        { id: 'b', textEn: 'All of above', textVi: 'Tất cả các đáp án trên' },
        { id: 'c', textEn: 'NativeScript', textVi: 'NativeScript' },
        { id: 'd', textEn: 'Flutter', textVi: 'Flutter' },
      ],
      correctIds: ['d'],
      note: 'Bản gốc tô đỏ d. Flutter (trong khi các phần trước thường chọn "All of above" vì cả Flutter, React Native và NativeScript đều dùng phát triển ứng dụng đa nền tảng/lai).',
    },
    {
      id: 32,
      originalNumber: 33,
      questionEn: 'What is the value of sum after executing this loop:',
      questionVi: 'Giá trị của biến sum sau khi thực thi vòng lặp sau là bao nhiêu:',
      code: `for( int i = 0 ; sum = 0; i < 10 ; i + = 3 )
    sum + = i;`,
      options: [
        { id: 'A', textEn: '17', textVi: '17' },
        { id: 'B', textEn: '9', textVi: '9' },
        { id: 'C', textEn: '18', textVi: '18' },
        { id: 'D', textEn: '20', textVi: '20' },
      ],
      correctIds: ['C'],
      note: 'Đáp án đúng: C. 18 (vì i = 0, 3, 6, 9 → sum = 0 + 3 + 6 + 9 = 18).',
    },
    {
      id: 33,
      originalNumber: 34,
      questionEn: 'What is a socket?',
      questionVi: 'Socket là gì?',
      options: [
        {
          id: 'a',
          textEn: 'A socket is one endpoint of a two-way communication link between two programs running on the network.',
          textVi: 'Socket là một điểm cuối (endpoint) của liên kết giao tiếp hai chiều giữa hai chương trình chạy trên mạng.',
        },
        { id: 'b', textEn: 'A socket is a client program that runs on a computer on the internet.', textVi: 'Socket là một chương trình máy khách (client) chạy trên máy tính kết nối internet.' },
        { id: 'c', textEn: 'A socket is a server program that runs on a computer on the internet.', textVi: 'Socket là một chương trình máy chủ (server) chạy trên máy tính kết nối internet.' },
        { id: 'd', textEn: 'Socket provides a number of services for clients to connect to and use.', textVi: 'Socket cung cấp một số dịch vụ để máy khách kết nối và sử dụng.' },
      ],
      correctIds: ['a'],
    },
    {
      id: 34,
      originalNumber: 35,
      questionEn: 'Choose the 1 item below that is not typically listed as a major component of object oriented languages:',
      questionVi: 'Chọn 1 mục dưới đây KHÔNG thường được liệt kê là thành phần chính của ngôn ngữ hướng đối tượng:',
      options: [
        { id: 'a', textEn: 'Inheritance', textVi: 'Tính kế thừa (Inheritance)' },
        { id: 'b', textEn: 'Abstraction', textVi: 'Tính trừu tượng (Abstraction)' },
        { id: 'c', textEn: 'Polymorphism', textVi: 'Tính đa hình (Polymorphism)' },
        { id: 'd', textEn: 'Encapsulation', textVi: 'Tính đóng gói (Encapsulation)' },
      ],
      correctIds: ['b'],
    },
    {
      id: 35,
      originalNumber: 36,
      questionEn: 'When is written communication more appropriate than face-to-face communication?',
      questionVi: 'Khi nào giao tiếp bằng văn bản phù hợp hơn giao tiếp trực mặt?',
      options: [
        { id: 'a', textEn: 'When you want to avoid talking to someone.', textVi: 'Khi bạn muốn tránh nói chuyện với ai đó.' },
        { id: 'b', textEn: 'When you want to ask a lot of questions.', textVi: 'Khi bạn muốn hỏi rất nhiều câu hỏi.' },
        { id: 'c', textEn: 'When you want to quickly get a reply on a problem.', textVi: 'Khi bạn muốn nhận phản hồi nhanh về một vấn đề.' },
        { id: 'd', textEn: 'When you want to present a complex idea.', textVi: 'Khi bạn muốn trình bày một ý tưởng phức tạp.' },
      ],
      correctIds: ['d'],
    },
    {
      id: 36,
      originalNumber: 37,
      questionEn: 'What will the following code print when compiled and run?',
      questionVi: 'Đoạn mã sau sẽ in ra gì khi được biên dịch và chạy?',
      code: `import java.util.ArrayList;
public class Main {
    public static void main (String [] args) throws Exception {
        ArrayList<String> arr = new ArrayList<>();
        arr.add("aaa");
        arr.add("bbb");
        System.out.println(arr.get(arr.size()));
    }
}`,
      options: [
        { id: 'A', textEn: 'bbb', textVi: 'In ra "bbb"' },
        { id: 'B', textEn: 'It will not compile.', textVi: 'Sẽ không biên dịch được.' },
        { id: 'C', textEn: 'null', textVi: 'In ra null' },
        { id: 'D', textEn: 'It will throw an IndexOutOfBoundsException at run time.', textVi: 'Sẽ ném ra ngoại lệ IndexOutOfBoundsException tại thời điểm chạy.' },
      ],
      correctIds: ['D'],
      note: 'Bản gốc chỉ ghi đáp án đúng D. Sẽ ném ra ngoại lệ IndexOutOfBoundsException tại thời điểm chạy.',
    },
    {
      id: 37,
      originalNumber: 38,
      questionEn: 'Amazon EC2 provides the following feature:',
      questionVi: 'Amazon EC2 cung cấp tính năng nào sau đây:',
      options: [
        { id: 'a', textEn: 'Virtual computing environments, known as instances', textVi: 'Các môi trường điện toán ảo, được gọi là các phiên bản (instances)' },
        { id: 'b', textEn: 'Provide only one type of operating system for the server', textVi: 'Chỉ cung cấp một loại hệ điều hành cho máy chủ' },
        { id: 'c', textEn: 'Provide only one type of database management system for the server', textVi: 'Chỉ cung cấp một loại hệ quản trị cơ sở dữ liệu cho máy chủ' },
        { id: 'd', textEn: 'Provide only one physical hard drive per instance', textVi: 'Chỉ cung cấp một ổ cứng vật lý cho mỗi instance' },
      ],
      correctIds: ['a'],
    },
    {
      id: 38,
      originalNumber: 39,
      questionEn:
        'A ______ maps the work of a project, as described in the WBS(Work Breakdown Structure), to the people responsible for performing the work.',
      questionVi:
        '______ ánh xạ công việc của dự án (như mô tả trong cấu trúc phân chia công việc WBS) với những người chịu trách nhiệm thực hiện công việc đó.',
      options: [
        { id: 'a', textEn: 'Responsibility assignment matrix', textVi: 'Ma trận phân công trách nhiệm (Responsibility Assignment Matrix - RAM)' },
        { id: 'b', textEn: 'Resource histogram', textVi: 'Biểu đồ phân bổ nguồn lực (Resource histogram)' },
        { id: 'c', textEn: 'Work definition and assignment process', textVi: 'Quy trình xác định và phân công công việc' },
        { id: 'd', textEn: 'Project organizational chart', textVi: 'Sơ đồ tổ chức dự án (Project organizational chart)' },
      ],
      correctIds: ['a'],
    },
    {
      id: 39,
      originalNumber: 40,
      questionEn: 'What does Cross-platform mobile development mean?',
      questionVi: 'Phát triển ứng dụng di động đa nền tảng (Cross-platform mobile development) có nghĩa là gì?',
      options: [
        { id: 'a', textEn: 'Hybrid mobile app development', textVi: 'Phát triển ứng dụng di động lai (Hybrid)' },
        {
          id: 'b',
          textEn: 'The creation of software applications that are compatible with multiple mobile operating systems',
          textVi: 'Việc tạo ra các ứng dụng phần mềm tương thích với nhiều hệ điều hành di động khác nhau',
        },
        { id: 'c', textEn: 'Progressive web apps', textVi: 'Ứng dụng web tiến bộ (PWA)' },
        { id: 'd', textEn: 'Rapid mobile app development', textVi: 'Phát triển ứng dụng di động nhanh' },
      ],
      correctIds: ['b'],
    },
    {
      id: 40,
      originalNumber: 41,
      questionEn: 'How many ways to access Amazon EC2?',
      questionVi: 'Có bao nhiêu cách để truy cập Amazon EC2?',
      options: [
        { id: 'a', textEn: '2', textVi: '2 cách' },
        { id: 'b', textEn: '3', textVi: '3 cách (Management Console, CLI, SDKs)' },
        { id: 'c', textEn: '4', textVi: '4 cách' },
        { id: 'd', textEn: '1', textVi: '1 cách' },
      ],
      correctIds: ['b'],
    },
    {
      id: 41,
      originalNumber: 42,
      questionEn: 'What kind of relationship should be used to model the connection between an interface and a class?',
      questionVi: 'Loại mối quan hệ nào nên được dùng để mô hình hóa sự liên kết giữa một interface và một class?',
      options: [
        { id: 'a', textEn: 'Association', textVi: 'Liên kết (Association)' },
        { id: 'b', textEn: 'Realization', textVi: 'Hiện thực hóa (Realization)' },
        { id: 'c', textEn: 'Generalization', textVi: 'Tổng quát hóa / Kế thừa (Generalization)' },
        { id: 'd', textEn: 'Dependency', textVi: 'Phụ thuộc (Dependency)' },
      ],
      correctIds: ['b'],
    },
    {
      id: 42,
      originalNumber: 43,
      questionEn: 'What is the difference between thread and Task?',
      questionVi: 'Sự khác biệt giữa luồng (thread) và tác vụ (Task) là gì?',
      options: [
        {
          id: 'a',
          textEn: 'A thread is the flow of execution, from beginning to end, of a task. Task is an object that represents some work that needs to be done.',
          textVi: 'Thread là luồng thực thi từ đầu đến cuối của một task. Task là một đối tượng đại diện cho công việc cần phải thực hiện.',
        },
        {
          id: 'b',
          textEn: 'In a program there must be at least one task, but there may be no threads (in the classical programming model).',
          textVi: 'Trong một chương trình phải có ít nhất một task, nhưng có thể không có thread nào (trong mô hình lập trình cổ điển).',
        },
        { id: 'c', textEn: 'At a time, a thread can execute many tasks.', textVi: 'Tại một thời điểm, một thread có thể thực thi nhiều task.' },
        {
          id: 'd',
          textEn: 'Thread is not allowed to access the shared data of other threads in the same process.',
          textVi: 'Thread không được phép truy cập dữ liệu dùng chung của các thread khác trong cùng tiến trình.',
        },
      ],
      correctIds: ['a'],
    },
    {
      id: 43,
      originalNumber: 44,
      questionEn: "It's likely that the process model of preference for most software teams as we move into the 21st century will be.",
      questionVi: 'Rất có thể mô hình quy trình được hầu hết các đội phát triển phần mềm ưa chuộng khi bước vào thế kỷ 21 sẽ là:',
      options: [
        { id: 'a', textEn: 'Spiral models', textVi: 'Mô hình xoắn ốc (Spiral models)' },
        { id: 'b', textEn: 'Formal models', textVi: 'Mô hình hình thức (Formal models)' },
        { id: 'c', textEn: 'Linear sequential models', textVi: 'Mô hình tuần tự tuyến tính (Linear sequential models)' },
        { id: 'd', textEn: 'Agile, incremental models', textVi: 'Mô hình linh hoạt, gia tăng (Agile, incremental models)' },
      ],
      correctIds: ['d'],
    },
    {
      id: 44,
      originalNumber: 45,
      questionEn: 'What conditions does the Client - Server model satisfy?',
      questionVi: 'Mô hình Client - Server (Khách - Chủ) thỏa mãn những điều kiện nào?',
      options: [
        {
          id: 'a',
          textEn: 'A server can serve multiple clients. The connection to each client is handled by one thread',
          textVi: 'Một máy chủ có thể phục vụ nhiều máy khách. Kết nối đến mỗi máy khách được xử lý bởi một luồng (thread).',
        },
        { id: 'b', textEn: 'A server only serves the request of a client.', textVi: 'Một máy chủ chỉ phục vụ yêu cầu của một máy khách duy nhất.' },
        {
          id: 'c',
          textEn: 'A client can serve multiple Servers. The connection to each server is handled by one thread',
          textVi: 'Một máy khách có thể phục vụ nhiều máy chủ. Kết nối đến mỗi máy chủ được xử lý bởi một luồng (thread).',
        },
        { id: 'd', textEn: 'A client only serves the request of a server.', textVi: 'Một máy khách chỉ phục vụ yêu cầu của một máy chủ.' },
      ],
      correctIds: ['a'],
    },
    {
      id: 45,
      originalNumber: 46,
      questionEn:
        'If a project is halfway completed, its schedule performance index is 110 percent, and its cost performance index is 95 percent, how is it progressing?',
      questionVi:
        'Nếu một dự án đã hoàn thành được một nửa, chỉ số hiệu suất tiến độ (SPI) là 110% và chỉ số hiệu suất chi phí (CPI) là 95%, thì dự án đang tiến triển như thế nào?',
      options: [
        { id: 'a', textEn: 'It is ahead of schedule and over budget.', textVi: 'Dự án đang vượt tiến độ và vượt ngân sách.' },
        { id: 'b', textEn: 'It is behind schedule and under budget.', textVi: 'Dự án đang chậm tiến độ và dưới ngân sách.' },
        { id: 'c', textEn: 'It is behind schedule and over budget', textVi: 'Dự án đang chậm tiến độ và vượt ngân sách.' },
        { id: 'd', textEn: 'It is ahead of schedule and under budget.', textVi: 'Dự án đang vượt tiến độ và dưới ngân sách.' },
      ],
      correctIds: ['d'],
      note: 'Bản gốc tô đỏ d ("ahead of schedule and under budget"), tuy nhiên CPI = 95% (< 100%) nghĩa là vượt ngân sách (over budget), nên đáp án chuẩn phải là a ("ahead of schedule and over budget").',
    },
    {
      id: 46,
      originalNumber: 47,
      questionEn: 'RDS is a service provided by...',
      questionVi: 'RDS là dịch vụ được cung cấp bởi...',
      options: [
        { id: 'a', textEn: 'IBM', textVi: 'IBM' },
        { id: 'b', textEn: 'Google', textVi: 'Google' },
        { id: 'c', textEn: 'Microsoft', textVi: 'Microsoft' },
        { id: 'd', textEn: 'AWS', textVi: 'AWS (Amazon Web Services)' },
      ],
      correctIds: ['d'],
    },
    {
      id: 47,
      originalNumber: 48,
      questionEn: 'Consider the following code:',
      questionVi: 'Xét đoạn mã sau đây (đã định dạng lại cho dễ đọc từ trang 13 bản gốc):',
      code: `class BaseClass {
    static {
        System.out.print("super ");
    }
}
class Class1 {
    static {
        System.out.print("one ");
    }
}
class Class2 extends BaseClass {
    static {
        System.out.print("two ");
    }
}
public class Main {
    public static void main(String[] args) {
        Class1 cls1 = null;
        Class2 cls2 = new Class2();
    }
}`,
      options: [
        { id: 'A', textEn: 'one two super', textVi: 'In ra "one two super"' },
        { id: 'B', textEn: 'two super', textVi: 'In ra "two super"' },
        { id: 'C', textEn: 'one super two', textVi: 'In ra "one super two"' },
        { id: 'D', textEn: 'super two', textVi: 'In ra "super two"' },
      ],
      correctIds: ['D'],
      note: 'Đáp án đúng: D. In ra "super two" (khối static của Class1 không chạy vì chưa khởi tạo; khi new Class2() thì nạp BaseClass trước rồi đến Class2).',
    },
  ],
}
