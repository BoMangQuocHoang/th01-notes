# TH01 — Ứng dụng ghi chú đa màn hình (React Native · Expo)

Ứng dụng ghi chú đa màn hình viết bằng React Native (Expo JavaScript) hỗ trợ xem danh sách, xem chi tiết, thêm mới, chỉnh sửa và xóa ghi chú với component tái sử dụng.

## Ảnh chụp thực tế ứng dụng

| Màn hình danh sách ghi chú | Màn hình chi tiết ghi chú |
| :---: | :---: |
| ![Màn hình danh sách ghi chú](screenshots/th01-list.png) | ![Màn hình chi tiết ghi chú](screenshots/th01-detail.png) |

## Chức năng đã thực hiện
- **Màn hình danh sách (`NotesListScreen`):** Hiển thị danh sách ghi chú bằng `FlatList`, hiển thị số lượng ghi chú, nút `+ Thêm mới` và giao diện thông báo khi danh sách trống.
- **Màn hình chi tiết (`NoteDetailScreen`):** Mở đúng ghi chú khi chạm từ danh sách, hiển thị tiêu đề, thời gian cập nhật, nội dung đầy đủ, nút `← Danh sách`, `Sửa` và `Xóa` (có hộp thoại xác nhận).
- **Màn hình thêm / sửa (`NoteFormScreen`):** Dùng `TextInput` cho tiêu đề và nội dung, tự động kiểm tra và chặn lưu nếu tiêu đề/nội dung rỗng hoặc toàn khoảng trắng.
- **Component tái sử dụng (`NoteCard`):** Tách riêng thẻ hiển thị ghi chú, tái sử dụng trong `FlatList` với bố cục gọn gàng cho màn hình điện thoại.
- **Phạm vi chưa thực hiện:** Lưu trữ bền vững trên thiết bị (dữ liệu hiện lưu trong `useState` tại `App.js`, phần lưu SQLite thuộc phạm vi TH03).

## Cấu trúc thư mục
```text
th01-notes/
├── App.js
├── index.js
├── app.json
├── package.json
├── README.md
├── screenshots/
│   ├── th01-list.png
│   └── th01-detail.png
└── src/
    ├── notesLogic.js
    ├── components/
    │   └── NoteCard.js
    └── screens/
        ├── NotesListScreen.js
        ├── NoteDetailScreen.js
        └── NoteFormScreen.js
```

## Công nghệ sử dụng
- React Native, Expo (JavaScript)
- Thành phần cốt lõi: `View`, `Text`, `TextInput`, `Pressable`, `FlatList`, `ScrollView`, `Alert`, `useState`

## Hướng dẫn cài đặt và chạy ứng dụng

### Yêu cầu môi trường
- Đã cài **Node.js** (khuyến nghị LTS trở lên) và **npm**.
- Điện thoại Android/iOS đã cài ứng dụng **Expo Go** (cùng mạng Wi-Fi với máy tính), hoặc trình duyệt web để xem nhanh.

### Các bước chạy
1. Mở Terminal / PowerShell trong thư mục dự án `th01-notes`:
   ```bash
   npm install
   ```
2. Khởi chạy Expo:
   ```bash
   npx expo start
   ```
3. Chạy ứng dụng:
   - **Trên điện thoại:** Mở **Expo Go** và quét mã QR hiển thị trên Terminal.
   - **Trên trình duyệt web:** Nhấn phím `w` trong Terminal (hoặc chạy `npm run web`).

## Kết quả tự kiểm thử

| Kịch bản kiểm thử | Kết quả mong đợi | Kết quả thực tế |
| --- | --- | --- |
| Mở ứng dụng lần đầu | Hiển thị 2 ghi chú mẫu và số lượng `2 ghi chú` | **PASS** (đã kiểm thử trên Expo Web) |
| Chạm ghi chú đầu tiên | Mở đúng `NoteDetailScreen` với đầy đủ nội dung & nút quay lại | **PASS** (đã kiểm thử trên Expo Web) |
| Bấm `+ Thêm mới`, nhập tiêu đề + nội dung, bấm `Lưu ghi chú` | Thêm ghi chú mới lên đầu danh sách (`3 ghi chú`) | **PASS** (đã kiểm thử trên Expo Web) |
| Nhập tiêu đề/nội dung rỗng hoặc toàn khoảng trắng | Chặn lưu và báo lỗi qua `validateNote()` | **PASS** (đã kiểm thử bằng Node assert) |
| Chỉnh sửa & xóa hết ghi chú trên điện thoại thật | Cập nhật đúng và hiện thông báo danh sách rỗng | CHƯA THỬ TRÊN EXPO GO |

## Ghi chú thực hành với PLAI
- Em đã sử dụng các thẻ **PC1–PC4** trên PLAI để rà soát yêu cầu 3 màn hình, cách truyền `selectedId` từ `NoteCard` lên `App.js` và xử lý kiểm tra đầu vào rỗng trong `src/notesLogic.js`.
- Khi chạy thử trên Expo Web, phát hiện thiếu `registerRootComponent(App)` trong `index.js` khiến trang trắng; em đã bổ sung và kiểm thử chạy hiển thị đầy đủ 3 màn hình.
