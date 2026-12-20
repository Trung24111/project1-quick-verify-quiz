// Dữ liệu bộ 40 câu hỏi mẫu (đồng bộ từ data/quiz-questions-40.json)
// Cho phép wireframe HTML mở trực tiếp qua file:// mà không gặp lỗi CORS.
window.QUIZ_DATA_40 = {
  "metadata": {
    "title": "Bộ dữ liệu mẫu 40 câu hỏi xác thực kiến thức Lập trình Web Frontend",
    "subject": "Lập trình Web Frontend (HTML5, CSS3, JavaScript & Web/Git)",
    "totalQuestions": 40,
    "durationMinutes": 45,
    "distribution": {
      "easy": 24,
      "medium": 8,
      "hard": 8
    },
    "penaltyPerWrong": 0.25
  },
  "questions": [
    {
      "id": 1,
      "category": "HTML",
      "difficulty": "easy",
      "difficultyLabel": "Dễ",
      "question": "Thẻ HTML nào dùng để tạo tiêu đề lớn nhất và quan trọng nhất trên một trang web?",
      "options": {
        "A": "<head>",
        "B": "<h6>",
        "C": "<h1>",
        "D": "<header>"
      },
      "correctAnswer": "C",
      "explanation": "Thẻ <h1> biểu thị tiêu đề cấp 1 (lớn và quan trọng nhất về ngữ nghĩa SEO/trình đọc màn hình), còn <head> chứa metadata và <header> là vùng đầu trang."
    },
    {
      "id": 2,
      "category": "HTML",
      "difficulty": "easy",
      "difficultyLabel": "Dễ",
      "question": "Thuộc tính nào của thẻ <img> bắt buộc nên có để mô tả hình ảnh khi ảnh không tải được hoặc cho trình đọc màn hình?",
      "options": {
        "A": "title",
        "B": "alt",
        "C": "href",
        "D": "caption"
      },
      "correctAnswer": "B",
      "explanation": "Thuộc tính alt (alternative text) cung cấp văn bản thay thế khi ảnh lỗi và hỗ trợ khả năng tiếp cận (accessibility)."
    },
    {
      "id": 3,
      "category": "HTML",
      "difficulty": "easy",
      "difficultyLabel": "Dễ",
      "question": "Thẻ HTML5 ngữ nghĩa (semantic tag) nào đại diện cho thanh điều hướng chứa các liên kết chính?",
      "options": {
        "A": "<nav>",
        "B": "<section>",
        "C": "<aside>",
        "D": "<footer>"
      },
      "correctAnswer": "A",
      "explanation": "Thẻ <nav> được thiết kế chuyên biệt để bọc khối liên kết điều hướng chính của trang web."
    },
    {
      "id": 4,
      "category": "HTML",
      "difficulty": "easy",
      "difficultyLabel": "Dễ",
      "question": "Để liên kết thẻ <label> với một ô nhập liệu <input id=\"email\"> khi click vào nhãn sẽ focus vào ô nhập, ta dùng thuộc tính nào trên <label>?",
      "options": {
        "A": "name=\"email\"",
        "B": "target=\"email\"",
        "C": "for=\"email\"",
        "D": "link=\"email\""
      },
      "correctAnswer": "C",
      "explanation": "Thuộc tính for của <label> khớp với id của <input> giúp tăng trải nghiệm người dùng và khả năng tiếp cận."
    },
    {
      "id": 5,
      "category": "HTML",
      "difficulty": "easy",
      "difficultyLabel": "Dễ",
      "question": "Giá trị thuộc tính type nào của thẻ <input> tạo ra ô chọn nhiều phương án độc lập (tích chọn/bỏ chọn)?",
      "options": {
        "A": "radio",
        "B": "checkbox",
        "C": "select",
        "D": "toggle"
      },
      "correctAnswer": "B",
      "explanation": "type=\"checkbox\" cho phép chọn nhiều mục cùng lúc, còn type=\"radio\" chỉ cho phép chọn một mục trong cùng nhóm name."
    },
    {
      "id": 6,
      "category": "HTML",
      "difficulty": "easy",
      "difficultyLabel": "Dễ",
      "question": "Dòng khai báo <!DOCTYPE html> ở đầu file HTML có tác dụng gì?",
      "options": {
        "A": "Nhúng thư viện CSS mặc định",
        "B": "Khai báo ngôn ngữ hiển thị là tiếng Việt",
        "C": "Báo cho trình duyệt phân tích trang theo chuẩn HTML5",
        "D": "Tự động chuyển hướng sang HTTPS"
      },
      "correctAnswer": "C",
      "explanation": "<!DOCTYPE html> giúp trình duyệt chạy ở chế độ chuẩn (Standards Mode) của HTML5 thay vì chế độ tương thích cũ (Quirks Mode)."
    },
    {
      "id": 7,
      "category": "CSS",
      "difficulty": "easy",
      "difficultyLabel": "Dễ",
      "question": "Trong CSS Box Model, thuộc tính nào tạo khoảng trống NẰM BÊN TRONG đường viền (border), giữa nội dung và border?",
      "options": {
        "A": "margin",
        "B": "padding",
        "C": "gap",
        "D": "outline"
      },
      "correctAnswer": "B",
      "explanation": "padding là khoảng đệm bên trong giữa content và border, còn margin là khoảng cách bên ngoài border."
    },
    {
      "id": 8,
      "category": "CSS",
      "difficulty": "easy",
      "difficultyLabel": "Dễ",
      "question": "Để chọn tất cả phần tử có class=\"btn-login\" trong CSS, cú pháp selector đúng là gì?",
      "options": {
        "A": "#btn-login",
        "B": "*btn-login",
        "C": ".btn-login",
        "D": "@btn-login"
      },
      "correctAnswer": "C",
      "explanation": "Dấu chấm (.) dùng cho class selector, còn dấu thăng (#) dùng cho id selector."
    },
    {
      "id": 9,
      "category": "CSS",
      "difficulty": "easy",
      "difficultyLabel": "Dễ",
      "question": "Khi dùng Flexbox (display: flex) với flex-direction mặc định là row, thuộc tính nào căn chỉnh các phần tử con theo TRỤC NGANG?",
      "options": {
        "A": "align-items",
        "B": "justify-content",
        "C": "flex-wrap",
        "D": "place-self"
      },
      "correctAnswer": "B",
      "explanation": "justify-content căn chỉnh theo trục chính (main axis — trục ngang khi flex-direction là row), còn align-items căn theo trục phụ."
    },
    {
      "id": 10,
      "category": "CSS",
      "difficulty": "easy",
      "difficultyLabel": "Dễ",
      "question": "Đơn vị rem trong CSS tính kích thước dựa trên yếu tố nào?",
      "options": {
        "A": "Chiều rộng của màn hình trình duyệt",
        "B": "font-size của phần tử cha trực tiếp",
        "C": "font-size của phần tử gốc (<html>)",
        "D": "Độ phân giải DPI của màn hình"
      },
      "correctAnswer": "C",
      "explanation": "rem (root em) luôn tham chiếu theo font-size của thẻ gốc <html>, giúp kích thước nhất quán toàn trang."
    },
    {
      "id": 11,
      "category": "CSS",
      "difficulty": "easy",
      "difficultyLabel": "Dễ",
      "question": "Pseudo-class nào kích hoạt kiểu CSS khi người dùng di chuột lên trên một nút bấm?",
      "options": {
        "A": ":focus",
        "B": ":active",
        "C": ":hover",
        "D": ":visited"
      },
      "correctAnswer": "C",
      "explanation": ":hover áp dụng khi con trỏ chuột đi qua phần tử, :active khi đang nhấn giữ, :focus khi phần tử được chọn nhập."
    },
    {
      "id": 12,
      "category": "CSS",
      "difficulty": "easy",
      "difficultyLabel": "Dễ",
      "question": "Giá trị box-sizing: border-box có tác dụng gì đối với kích thước phần tử?",
      "options": {
        "A": "width và height đã bao gồm cả padding và border",
        "B": "Tự động ẩn đường viền của phần tử",
        "C": "Biến phần tử thành khung Flexbox",
        "D": "Tự động cộng thêm margin vào width"
      },
      "correctAnswer": "A",
      "explanation": "Với box-sizing: border-box, padding và border nằm gọn trong width/height đã khai báo, tránh tràn bố cục."
    },
    {
      "id": 13,
      "category": "JavaScript",
      "difficulty": "easy",
      "difficultyLabel": "Dễ",
      "question": "Từ khóa nào khai báo biến có phạm vi khối (block scope) và KHÔNG cho phép gán lại giá trị tham chiếu?",
      "options": {
        "A": "var",
        "B": "let",
        "C": "const",
        "D": "static"
      },
      "correctAnswer": "C",
      "explanation": "const có block scope và không thể gán lại giá trị mới sau khi khởi tạo."
    },
    {
      "id": 14,
      "category": "JavaScript",
      "difficulty": "easy",
      "difficultyLabel": "Dễ",
      "question": "Toán tử nào trong JavaScript so sánh bằng NGHIÊM NGẶT cả giá trị lẫn kiểu dữ liệu?",
      "options": {
        "A": "==",
        "B": "===",
        "C": "=",
        "D": "!="
      },
      "correctAnswer": "B",
      "explanation": "=== kiểm tra đồng thời kiểu dữ liệu và giá trị mà không tự ép kiểu như ==."
    },
    {
      "id": 15,
      "category": "JavaScript",
      "difficulty": "easy",
      "difficultyLabel": "Dễ",
      "question": "Phương thức DOM nào dùng để gắn bộ lắng nghe sự kiện (ví dụ click) vào một phần tử HTML?",
      "options": {
        "A": "attachClick()",
        "B": "onEvent()",
        "C": "addEventListener()",
        "D": "listenTo()"
      },
      "correctAnswer": "C",
      "explanation": "element.addEventListener('click', handler) cho phép gắn một hoặc nhiều hàm xử lý sự kiện chuẩn DOM."
    },
    {
      "id": 16,
      "category": "JavaScript",
      "difficulty": "easy",
      "difficultyLabel": "Dễ",
      "question": "Phương thức nào của mảng (Array) tạo ra một mảng MỚI chứa kết quả sau khi biến đổi từng phần tử?",
      "options": {
        "A": "forEach()",
        "B": "map()",
        "C": "push()",
        "D": "pop()"
      },
      "correctAnswer": "B",
      "explanation": "map() duyệt mảng và trả về mảng mới có cùng độ dài với các giá trị đã chuyển đổi, còn forEach() trả về undefined."
    },
    {
      "id": 17,
      "category": "JavaScript",
      "difficulty": "easy",
      "difficultyLabel": "Dễ",
      "question": "Để chuyển một chuỗi JSON hợp lệ thành đối tượng JavaScript, ta sử dụng hàm nào?",
      "options": {
        "A": "JSON.stringify()",
        "B": "JSON.parse()",
        "C": "JSON.toObject()",
        "D": "Object.fromJSON()"
      },
      "correctAnswer": "B",
      "explanation": "JSON.parse() giải mã chuỗi JSON thành object/array JS; ngược lại JSON.stringify() chuyển object thành chuỗi JSON."
    },
    {
      "id": 18,
      "category": "JavaScript",
      "difficulty": "easy",
      "difficultyLabel": "Dễ",
      "question": "Phương thức document.querySelector('.card') trả về kết quả gì khi trang có 3 phần tử cùng class \"card\"?",
      "options": {
        "A": "Mảng chứa cả 3 phần tử",
        "B": "Phần tử đầu tiên khớp selector '.card'",
        "C": "Phần tử cuối cùng khớp selector '.card'",
        "D": "Giá trị boolean true"
      },
      "correctAnswer": "B",
      "explanation": "querySelector() chỉ trả về phần tử đầu tiên khớp selector; để lấy tất cả phải dùng querySelectorAll()."
    },
    {
      "id": 19,
      "category": "Web & Git",
      "difficulty": "easy",
      "difficultyLabel": "Dễ",
      "question": "Lệnh Git nào dùng để đưa các file đã chỉnh sửa vào vùng chuẩn bị (staging area) trước khi commit?",
      "options": {
        "A": "git push",
        "B": "git add",
        "C": "git clone",
        "D": "git branch"
      },
      "correctAnswer": "B",
      "explanation": "git add đưa thay đổi vào staging area để git commit ghi nhận thành một phiên bản mới."
    },
    {
      "id": 20,
      "category": "Web & Git",
      "difficulty": "easy",
      "difficultyLabel": "Dễ",
      "question": "Mã trạng thái HTTP 404 có ý nghĩa là gì?",
      "options": {
        "A": "Yêu cầu thành công",
        "B": "Lỗi máy chủ nội bộ",
        "C": "Không tìm thấy tài nguyên yêu cầu",
        "D": "Chưa xác thực người dùng"
      },
      "correctAnswer": "C",
      "explanation": "HTTP 404 (Not Found) báo hiệu URL hoặc tài nguyên được yêu cầu không tồn tại trên máy chủ."
    },
    {
      "id": 21,
      "category": "Web & Git",
      "difficulty": "easy",
      "difficultyLabel": "Dễ",
      "question": "Lệnh Git nào dùng để kiểm tra các file đang bị sửa đổi, chưa add hoặc chưa commit trong thư mục làm việc?",
      "options": {
        "A": "git status",
        "B": "git remote",
        "C": "git init",
        "D": "git fetch"
      },
      "correctAnswer": "A",
      "explanation": "git status hiển thị nhánh hiện tại và trạng thái các file đã sửa, đã stage hoặc chưa theo dõi."
    },
    {
      "id": 22,
      "category": "Web & Git",
      "difficulty": "easy",
      "difficultyLabel": "Dễ",
      "question": "Trong kiến trúc Web, bộ nhớ trình duyệt localStorage giữ lại dữ liệu khi nào?",
      "options": {
        "A": "Chỉ trong 10 giây",
        "B": "Bị xóa ngay khi đóng tab trình duyệt",
        "C": "Vẫn tồn tại ngay cả sau khi đóng và mở lại trình duyệt",
        "D": "Chỉ lưu trên máy chủ backend"
      },
      "correctAnswer": "C",
      "explanation": "localStorage lưu dữ liệu lâu dài theo origin trên trình duyệt cho đến khi bị xóa bằng code hoặc người dùng xóa dữ liệu web."
    },
    {
      "id": 23,
      "category": "Web & Git",
      "difficulty": "easy",
      "difficultyLabel": "Dễ",
      "question": "Phương thức HTTP nào thường được dùng để GỬI dữ liệu mới lên máy chủ (ví dụ gửi form đăng nhập hoặc nộp bài)?",
      "options": {
        "A": "GET",
        "B": "POST",
        "C": "HEAD",
        "D": "OPTIONS"
      },
      "correctAnswer": "B",
      "explanation": "POST gửi payload trong thân yêu cầu (request body) để tạo dữ liệu hoặc xử lý xác thực, tránh lộ thông tin trên URL như GET."
    },
    {
      "id": 24,
      "category": "Web & Git",
      "difficulty": "easy",
      "difficultyLabel": "Dễ",
      "question": "File .gitignore trong dự án phần mềm dùng để làm gì?",
      "options": {
        "A": "Xóa toàn bộ lịch sử commit cũ",
        "B": "Liệt kê các file/thư mục không muốn Git theo dõi và đẩy lên repo",
        "C": "Khóa quyền chỉnh sửa của thành viên khác",
        "D": "Lưu mật khẩu đăng nhập GitHub"
      },
      "correctAnswer": "B",
      "explanation": ".gitignore ngăn Git theo dõi các file tạm, node_modules hoặc file cấu hình nhạy cảm (.env)."
    },
    {
      "id": 25,
      "category": "HTML",
      "difficulty": "medium",
      "difficultyLabel": "Vận dụng",
      "question": "Khi tạo một ô chọn file nộp bài chỉ cho phép sinh viên chọn file PDF hoặc ZIP, thuộc tính nào trên <input type=\"file\"> là phù hợp nhất?",
      "options": {
        "A": "format=\".pdf,.zip\"",
        "B": "accept=\".pdf,.zip\"",
        "C": "allow=\"pdf,zip\"",
        "D": "filter=\".pdf;.zip\""
      },
      "correctAnswer": "B",
      "explanation": "Thuộc tính accept=\".pdf,.zip\" gợi ý hộp thoại chọn file của hệ điều hành chỉ lọc các định dạng cho phép (kết hợp kiểm tra lại bằng JS/Backend)."
    },
    {
      "id": 26,
      "category": "HTML",
      "difficulty": "medium",
      "difficultyLabel": "Vận dụng",
      "question": "Đặt thẻ <script src=\"app.js\" defer></script> trong thẻ <head> mang lại lợi ích gì cho trang web?",
      "options": {
        "A": "Chặn trình duyệt vẽ giao diện cho đến khi app.js chạy xong",
        "B": "Tải file JS song song với HTML và chỉ thực thi sau khi DOM đã phân tích xong",
        "C": "Tự động nén dung lượng file app.js xuống 50%",
        "D": "Chạy app.js trước khi thẻ <body> được tạo ra"
      },
      "correctAnswer": "B",
      "explanation": "Thuộc tính defer giúp tải script không chặn HTML parser và đảm bảo DOM đã sẵn sàng khi script chạy theo đúng thứ tự."
    },
    {
      "id": 27,
      "category": "CSS",
      "difficulty": "medium",
      "difficultyLabel": "Vận dụng",
      "question": "Xét quy tắc CSS: `#login-btn { background: red; } .btn { background: blue; } button { background: green; }`. Nếu nút là `<button id=\"login-btn\" class=\"btn\">`, nền nút sẽ có màu gì?",
      "options": {
        "A": "green",
        "B": "blue",
        "C": "red",
        "D": "Trong suốt"
      },
      "correctAnswer": "C",
      "explanation": "Theo độ ưu tiên CSS (Specificity), ID (#login-btn: 1-0-0) thắng class (.btn: 0-1-0) và thẻ (button: 0-0-1)."
    },
    {
      "id": 28,
      "category": "CSS",
      "difficulty": "medium",
      "difficultyLabel": "Vận dụng",
      "question": "Để thanh đồng hồ đếm ngược và bảng điều hướng câu hỏi luôn dính ở phía trên màn hình khi sinh viên cuộn trang làm bài, thuộc tính CSS nào phù hợp nhất?",
      "options": {
        "A": "position: relative; top: 0;",
        "B": "position: sticky; top: 16px;",
        "C": "position: static; top: 0;",
        "D": "float: right; clear: both;"
      },
      "correctAnswer": "B",
      "explanation": "position: sticky giữ phần tử trong luồng bố cục bình thường và cố định tại ngưỡng top khi người dùng cuộn qua."
    },
    {
      "id": 29,
      "category": "JavaScript",
      "difficulty": "medium",
      "difficultyLabel": "Vận dụng",
      "question": "Trong sự kiện submit của thẻ <form>, vì sao cần gọi `event.preventDefault()` trước khi kiểm tra dữ liệu bằng JavaScript?",
      "options": {
        "A": "Để xóa sạch dữ liệu người dùng vừa nhập",
        "B": "Để ngăn trình duyệt tải lại (reload) trang theo mặc định",
        "C": "Để tự động mã hóa mật khẩu sang SHA-256",
        "D": "Để vô hiệu hóa nút submit vĩnh viễn"
      },
      "correctAnswer": "B",
      "explanation": "Hành vi mặc định của form là gửi request và reload trang; preventDefault() giữ trang đứng yên để JS xử lý validation và điều hướng mượt."
    },
    {
      "id": 30,
      "category": "JavaScript",
      "difficulty": "medium",
      "difficultyLabel": "Vận dụng",
      "question": "Sự kiện nào của đối tượng `document` dùng để phát hiện sinh viên chuyển sang tab trình duyệt khác hoặc thu nhỏ cửa sổ trong lúc làm Quiz?",
      "options": {
        "A": "resize",
        "B": "visibilitychange",
        "C": "DOMContentLoaded",
        "D": "hashchange"
      },
      "correctAnswer": "B",
      "explanation": "Khi đổi tab hoặc thu nhỏ trình duyệt, sự kiện visibilitychange kích hoạt và thuộc tính document.hidden chuyển thành true (hoặc document.visibilityState === 'hidden')."
    },
    {
      "id": 31,
      "category": "Web & Git",
      "difficulty": "medium",
      "difficultyLabel": "Vận dụng",
      "question": "Trong làm việc nhóm với Git, khi hai thành viên sửa cùng một dòng trong cùng một file và merge vào nhánh chung, tình huống gì sẽ xảy ra?",
      "options": {
        "A": "Git tự động xóa file đó đi",
        "B": "Xảy ra xung đột (Merge Conflict) cần chọn thủ công phiên bản giữ lại",
        "C": "Git tự động tạo nhánh mới tên backup",
        "D": "Repository bị khóa vĩnh viễn"
      },
      "correctAnswer": "B",
      "explanation": "Git không thể tự đoán nên giữ đoạn code nào khi cùng một vị trí có hai thay đổi khác nhau nên đánh dấu conflict để lập trình viên giải quyết."
    },
    {
      "id": 32,
      "category": "Web & Git",
      "difficulty": "medium",
      "difficultyLabel": "Vận dụng",
      "question": "Vì sao tính năng Anti-cheat trên trình duyệt (chặn chuột phải, copy, phát hiện đổi tab) VẪN cần kết hợp giới hạn thời gian và xáo trộn câu hỏi từ hệ thống?",
      "options": {
        "A": "Vì JS phía trình duyệt có thể bị can thiệp hoặc người học dùng thiết bị thứ hai để tra cứu",
        "B": "Vì trình duyệt không hỗ trợ bắt sự kiện click",
        "C": "Vì HTML không hiển thị được chữ nếu chặn copy",
        "D": "Vì JavaScript chỉ chạy được khi mất mạng"
      },
      "correctAnswer": "A",
      "explanation": "Client-side anti-cheat chỉ hạn chế thao tác trực tiếp trên tab đang thi; phân tầng đề, random và áp lực thời gian mới là lớp xác thực kiến thức cốt lõi."
    },
    {
      "id": 33,
      "category": "HTML",
      "difficulty": "hard",
      "difficultyLabel": "Khó",
      "question": "Khi mở link ngoài bằng `target=\"_blank\"`, vì sao nên thêm `rel=\"noopener noreferrer\"`?",
      "options": {
        "A": "Để trang đích tải nhanh hơn gấp đôi",
        "B": "Ngăn trang đích truy cập `window.opener` làm thay đổi trang gốc (lỗ hổng Tabnabbing) và ẩn referrer",
        "C": "Bắt buộc trang đích phải mở trong chế độ toàn màn hình",
        "D": "Tự động lưu lịch sử truy cập vào localStorage"
      },
      "correctAnswer": "B",
      "explanation": "noopener cắt đứt tham chiếu window.opener khiến tab mới không thể điều hướng ngược lại tab gốc sang trang giả mạo."
    },
    {
      "id": 34,
      "category": "HTML",
      "difficulty": "hard",
      "difficultyLabel": "Khó",
      "question": "Trên giao diện danh sách 40 nút điều hướng câu hỏi, đặt thuộc tính `aria-current=\"step\"` hoặc `aria-label=\"Câu 5 - Đã đánh dấu\"` mang lại giá trị gì?",
      "options": {
        "A": "Tự động tô màu vàng cho nút câu hỏi bằng HTML thuần",
        "B": "Giúp công nghệ hỗ trợ (Screen Reader) đọc rõ trạng thái câu đang làm và cờ xem lại cho người dùng khiếm thị",
        "C": "Ngăn người dùng click chuột hai lần vào cùng một câu",
        "D": "Gửi dữ liệu câu hiện tại lên máy chủ mà không cần JS"
      },
      "correctAnswer": "B",
      "explanation": "Thuộc tính WAI-ARIA cung cấp ngữ nghĩa trạng thái động cho trình đọc màn hình mà không làm thay đổi giao diện trực quan."
    },
    {
      "id": 35,
      "category": "CSS",
      "difficulty": "hard",
      "difficultyLabel": "Khó",
      "question": "Trên màn hình di động (iOS Safari/Android), một khối `height: 100vh` thường bị che mất nút ở đáy màn hình do thanh địa chỉ trình duyệt. Giải pháp CSS hiện đại nào khắc phục trực tiếp vấn đề này?",
      "options": {
        "A": "Dùng `height: 100%` cho thẻ `<div>` mà không đặt chiều cao thẻ cha",
        "B": "Dùng đơn vị Dynamic Viewport Height `min-height: 100dvh`",
        "C": "Dùng `width: 100vw` thay cho `height`",
        "D": "Thêm `overflow: hidden` vào `body`"
      },
      "correctAnswer": "B",
      "explanation": "100dvh (Dynamic Viewport Height) tự co giãn theo chiều cao khả dụng thực tế khi thanh địa chỉ di động ẩn hoặc hiện."
    },
    {
      "id": 36,
      "category": "CSS",
      "difficulty": "hard",
      "difficultyLabel": "Khó",
      "question": "Xét lưới Grid: `grid-template-columns: repeat(auto-fit, minmax(220px, 1fr))`. Khi vùng chứa rộng 700px và có gap 16px, tối đa mỗi hàng hiển thị được bao nhiêu cột?",
      "options": {
        "A": "2 cột",
        "B": "3 cột",
        "C": "4 cột",
        "D": "1 cột"
      },
      "correctAnswer": "B",
      "explanation": "Với 3 cột: 3 * 220 + 2 * 16 = 692px <= 700px (hợp lệ). Nếu 4 cột cần ít nhất 4 * 220 + 3 * 16 = 928px > 700px."
    },
    {
      "id": 37,
      "category": "JavaScript",
      "difficulty": "hard",
      "difficultyLabel": "Khó",
      "question": "Đoạn code sau in ra kết quả nào trong Console?\n`console.log('A'); setTimeout(() => console.log('B'), 0); Promise.resolve().then(() => console.log('C')); console.log('D');`",
      "options": {
        "A": "A, B, C, D",
        "B": "A, D, B, C",
        "C": "A, D, C, B",
        "D": "A, C, D, B"
      },
      "correctAnswer": "C",
      "explanation": "Code đồng bộ chạy trước (A, D); tiếp theo Event Loop ưu tiên hàng đợi Microtask (Promise -> C) trước Macrotask (setTimeout -> B)."
    },
    {
      "id": 38,
      "category": "JavaScript",
      "difficulty": "hard",
      "difficultyLabel": "Khó",
      "question": "Đoạn code dưới đây gặp lỗi gì khi dùng `const user = { name: 'An', scores: [8, 9] }; const copy = { ...user }; copy.scores.push(10);`?",
      "options": {
        "A": "Báo lỗi TypeError vì const không cho phép sửa mảng",
        "B": "`user.scores` vẫn là `[8, 9]`",
        "C": "`user.scores` bị biến thành `[8, 9, 10]` do spread operator chỉ sao chép nông (shallow copy)",
        "D": "`copy.name` bị chuyển thành `undefined`"
      },
      "correctAnswer": "C",
      "explanation": "Toán tử spread `{ ...user }` chỉ copy tham chiếu của thuộc tính lồng nhau `scores`, nên sửa mảng trong `copy` làm thay đổi luôn `user.scores`."
    },
    {
      "id": 39,
      "category": "Web & Git",
      "difficulty": "hard",
      "difficultyLabel": "Khó",
      "question": "Nếu đồng hồ đếm ngược 45 phút chỉ dùng `setInterval(tick, 1000)` cộng dồn số giây, nhược điểm lớn nào xảy ra khi tab bị trình duyệt làm chậm (throttling) hoặc mất tập trung?",
      "options": {
        "A": "Đồng hồ chạy nhanh gấp đôi bình thường",
        "B": "Đồng hồ bị trôi lệch chậm hơn thời gian thực, dẫn đến gian lận thêm thời gian làm bài",
        "C": "Trình duyệt tự đóng tab ngay lập tức",
        "D": "Dữ liệu câu trả lời bị xóa khỏi DOM"
      },
      "correctAnswer": "B",
      "explanation": "Trình duyệt tiết giảm tần suất timer ở tab nền; chuẩn xác hơn là lưu mốc `endTime = Date.now() + 45 * 60 * 1000` và tính `endTime - Date.now()`."
    },
    {
      "id": 40,
      "category": "Web & Git",
      "difficulty": "hard",
      "difficultyLabel": "Khó",
      "question": "Trong quy trình làm việc nhóm trên Git, sự khác biệt chính giữa `git pull` (mặc định merge) và `git pull --rebase` khi nhánh local đã có commit mới là gì?",
      "options": {
        "A": "`--rebase` xóa toàn bộ commit local để giống hệt remote",
        "B": "`--rebase` đặt các commit local lên trên đầu lịch sử mới nhất từ remote, giữ lịch sử thẳng hàng không tạo merge commit thừa",
        "C": "`--rebase` tự động đẩy code lên nhánh main mà không cần git push",
        "D": "Không có sự khác biệt nào về cây lịch sử commit"
      },
      "correctAnswer": "B",
      "explanation": "git pull --rebase nối lại các commit chưa push lên trên đỉnh nhánh từ xa giúp git log sạch sẽ, tuyến tính hơn."
    }
  ]
};
