# Hướng dẫn soạn file nội dung chi tiết

Mỗi file `.js` trong thư mục `chi-tiet/` đăng kí một phần nội dung của một môn – một lớp:

```js
(window.DETAIL_SRC = window.DETAIL_SRC || []).push({
  key: '6|Toán',      // '<lớp>|<Tên môn đúng như trong sổ tay>' – Toán, Ngữ văn, Tiếng Anh, Vật lí, Hoá học, Sinh học, Lịch sử & Địa lí, Tin học, Công nghệ, Giáo dục công dân
  order: 1,           // thứ tự ghép các file cùng key
  text: String.raw`
# Chương I. Tập hợp các số tự nhiên
## Bài 1. Tập hợp
...
`});
```

QUAN TRỌNG: nội dung nằm trong `String.raw\`...\`` nên **TUYỆT ĐỐI KHÔNG dùng dấu backtick (\`) và chuỗi `${`** bên trong. Viết LaTeX bình thường với 1 dấu gạch chéo (`\dfrac`, `\cdot`).

## Cú pháp từng dòng (mỗi dòng 1 khối, dòng trống bị bỏ qua)

| Bắt đầu dòng | Ý nghĩa |
|---|---|
| `# ` | Tên chương |
| `## ` | Tên bài (mỗi bài = 1 trang trong trình đọc) |
| `### ` | Mục trong bài (VD: `### 1. Lý thuyết`, `### 2. Ví dụ minh hoạ`, `### 3. Lỗi hay gặp`, `### 4. Mẹo nhớ`) |
| (không kí hiệu) | Đoạn văn |
| `- ` | Gạch đầu dòng (các dòng liên tiếp gộp thành danh sách) |
| `! ` | Khung nổi bật cho định nghĩa / công thức quan trọng |
| `?? ` | Đề bài ví dụ (tự đánh số Ví dụ 1, 2, …) |
| `=> ` | Một dòng lời giải của ví dụ ngay phía trên (ẩn trong nút "Xem lời giải") |
| `x ` | Lỗi hay gặp (khung đỏ) |
| `> ` | Mẹo nhớ (khung vàng) |
| `\| a \| b \|` | Bảng; dòng đầu là tiêu đề |
| `[[English text]]` | (Tiếng Anh) văn bản có nút 🔊 nghe phát âm |

- Công thức toán đặt trong `$...$` (KaTeX, inline). Dấu `<`, `>` trong `$...$` dùng thoải mái. Ngoài công thức, dùng `<b>đậm</b>` được; tránh `<` lẻ.
- Không dùng `$` cho mục đích khác (tiền tệ viết "đồng").

## Cấu trúc chuẩn mỗi bài

1. `### 1. Lý thuyết trọng tâm` – định nghĩa, tính chất, quy tắc; dùng `!` cho phần cốt lõi.
2. `### 2. Ví dụ minh hoạ` – 2–4 ví dụ từ dễ đến khó, mỗi ví dụ có lời giải từng bước.
3. `### 3. Lỗi hay gặp` – 1–3 dòng `x `.
4. `### 4. Mẹo nhớ` – 1–2 dòng `> `.

## Thẻ ôn nhanh cho môn mới (Tin học, Công nghệ)

Môn chưa có trong sổ tay ôn nhanh thì đăng kí thêm thẻ ôn nhanh ở CÙNG file, theo cú pháp sổ tay:

```js
(window.QUICK_SRC = window.QUICK_SRC || []).push({ text: String.raw`
@ 6 | Tin học | 💻
## Tên thẻ
- Nhãn :: nội dung (có thể có $công thức$)
- Dòng ghi chú
! Khung nổi bật
> Mẹo nhớ
`});
```

## Ví dụ mẫu

```
## Bài 6. Lũy thừa với số mũ tự nhiên
### 1. Lý thuyết trọng tâm
! $a^n = \underbrace{a\cdot a\cdots a}_{n\ \text{thừa số}}\quad (n\in\mathbb{N}^*)$
- $a$ gọi là <b>cơ số</b>, $n$ gọi là <b>số mũ</b>. Đọc: "a mũ n" hoặc "lũy thừa bậc n của a".
- $a^2$ đọc là "a bình phương", $a^3$ đọc là "a lập phương".
! $a^m\cdot a^n = a^{m+n}\qquad a^m : a^n = a^{m-n}\ (a\ne0,\ m\ge n)$
- Quy ước: $a^1 = a$, $a^0 = 1\ (a\ne0)$.
### 2. Ví dụ minh hoạ
?? Viết gọn tích $5\cdot5\cdot5\cdot5$ dưới dạng lũy thừa.
=> Có 4 thừa số 5 nên $5\cdot5\cdot5\cdot5 = 5^4$.
?? Tính $2^3\cdot2^4$ rồi viết kết quả dưới dạng lũy thừa.
=> Nhân hai lũy thừa cùng cơ số: giữ cơ số, cộng số mũ.
=> $2^3\cdot2^4 = 2^{3+4} = 2^7 = 128$.
### 3. Lỗi hay gặp
x Nhầm $2^3 = 2\cdot3 = 6$. Đúng: $2^3 = 2\cdot2\cdot2 = 8$.
### 4. Mẹo nhớ
> Nhân cùng cơ số → <b>cộng</b> mũ; chia cùng cơ số → <b>trừ</b> mũ.
```
