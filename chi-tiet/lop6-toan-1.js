(window.DETAIL_SRC = window.DETAIL_SRC || []).push({
  key: '6|Toán',
  order: 1,
  text: String.raw`
# Chương I. Tập hợp các số tự nhiên
## Bài 1. Tập hợp
### 1. Lý thuyết trọng tâm
- <b>Tập hợp</b> là khái niệm cơ bản của toán học, dùng để chỉ một nhóm các đối tượng xác định (gọi là các <b>phần tử</b>). Ví dụ: tập hợp các học sinh lớp 6A, tập hợp các chữ số.
- Người ta thường đặt tên tập hợp bằng chữ cái in hoa: $A, B, C, \ldots$
! $x \in A$: $x$ <b>thuộc</b> $A$ ($x$ là phần tử của $A$); $\quad y \notin A$: $y$ <b>không thuộc</b> $A$.
- Có hai cách mô tả một tập hợp:
- <b>Cách 1 – Liệt kê các phần tử:</b> viết các phần tử trong dấu ngoặc nhọn, cách nhau bởi dấu ";". Mỗi phần tử chỉ viết một lần, thứ tự tuỳ ý. Ví dụ: $A = \{0; 1; 2; 3\}$.
- <b>Cách 2 – Chỉ ra tính chất đặc trưng</b> cho các phần tử. Ví dụ: $A = \{x \in \mathbb{N} \mid x < 4\}$.
! $\mathbb{N} = \{0; 1; 2; 3; \ldots\}$ là tập hợp các số tự nhiên; $\quad \mathbb{N}^* = \{1; 2; 3; \ldots\}$ là tập hợp các số tự nhiên khác 0.
- Có thể minh hoạ tập hợp bằng <b>sơ đồ Ven</b>: một vòng kín, mỗi phần tử là một dấu chấm bên trong vòng; phần tử không thuộc tập hợp được đặt bên ngoài.
| Kí hiệu | Đọc là | Ví dụ |
| $\in$ | thuộc, là phần tử của | $2 \in \mathbb{N}$ |
| $\notin$ | không thuộc | $0 \notin \mathbb{N}^*$ |
| $\{\ \}$ | dấu ngoặc nhọn bao các phần tử | $\{a; b; c\}$ |
### 2. Ví dụ minh hoạ
?? Viết tập hợp $M$ các chữ cái trong từ "TOÁN HỌC" (bỏ dấu). Điền kí hiệu thích hợp: $T \ \square\ M$, $\ B \ \square\ M$.
=> Các chữ cái của từ TOAN HOC: T, O, A, N, H, O, C. Chữ O lặp lại chỉ viết một lần.
=> $M = \{T; O; A; N; H; C\}$.
=> $T \in M$, $\ B \notin M$.
?? Viết tập hợp $A = \{x \in \mathbb{N} \mid 3 \le x < 8\}$ bằng cách liệt kê các phần tử.
=> $x$ là số tự nhiên lớn hơn hoặc bằng 3 và nhỏ hơn 8, nên $x$ nhận các giá trị 3, 4, 5, 6, 7.
=> $A = \{3; 4; 5; 6; 7\}$.
?? Viết tập hợp $B = \{1; 3; 5; 7; 9\}$ bằng cách chỉ ra tính chất đặc trưng.
=> Các phần tử của $B$ là các số tự nhiên lẻ nhỏ hơn 10.
=> $B = \{x \in \mathbb{N} \mid x \text{ lẻ},\ x < 10\}$.
?? Cho $C = \{x \in \mathbb{N}^* \mid x \le 4\}$. Hỏi $0$ và $4$ có thuộc $C$ không? Tập $C$ có bao nhiêu phần tử?
=> $\mathbb{N}^*$ không chứa số 0, nên $C = \{1; 2; 3; 4\}$.
=> Vậy $0 \notin C$, $\ 4 \in C$.
=> Tập $C$ có 4 phần tử.
### 3. Lỗi hay gặp
x Viết một phần tử nhiều lần, ví dụ $\{T; O; A; N; H; O; C\}$. Mỗi phần tử chỉ được liệt kê <b>một lần</b>.
x Nhầm $\mathbb{N}$ và $\mathbb{N}^*$: số 0 thuộc $\mathbb{N}$ nhưng không thuộc $\mathbb{N}^*$.
x Dùng dấu phẩy để ngăn cách các phần tử số (dễ nhầm với số thập phân). Nên dùng dấu chấm phẩy ";".
### 4. Mẹo nhớ
> Dấu sao trong $\mathbb{N}^*$ như một "ngôi sao che mất số 0" – $\mathbb{N}^*$ là $\mathbb{N}$ bỏ đi 0.
> Liệt kê: "ngoặc nhọn, chấm phẩy, không trùng lặp".

## Bài 2. Cách ghi số tự nhiên
### 1. Lý thuyết trọng tâm
- Trong <b>hệ thập phân</b>, người ta dùng 10 chữ số $0; 1; 2; \ldots; 9$ để ghi mọi số tự nhiên. Cứ 10 đơn vị ở một hàng thì làm thành 1 đơn vị ở hàng liền trước.
- Giá trị của mỗi chữ số phụ thuộc vào <b>vị trí</b> của nó trong số. Ví dụ trong số 555, chữ số 5 lần lượt có giá trị 500; 50; 5.
! $\overline{ab} = a \cdot 10 + b\ (a \ne 0);\qquad \overline{abc} = a \cdot 100 + b \cdot 10 + c\ (a \ne 0)$
- Phân biệt <b>số</b> và <b>chữ số</b>; <b>số chục</b> và <b>chữ số hàng chục</b>. Ví dụ số 2023: số chục là 202, chữ số hàng chục là 2.
- Khi viết số có nhiều chữ số, ta tách thành từng nhóm 3 chữ số từ phải sang trái cho dễ đọc: 12 345 678.
- <b>Hệ La Mã</b> dùng các kí hiệu sau:
| I | V | X | L | C | D | M |
| 1 | 5 | 10 | 50 | 100 | 500 | 1000 |
- Quy tắc ghép số La Mã (trong phạm vi 1 đến 30 theo SGK):
- Các số đặc biệt: IV = 4, IX = 9 (chữ có giá trị nhỏ đứng <b>trước</b> chữ lớn thì lấy lớn trừ nhỏ).
- Chữ có giá trị nhỏ đứng <b>sau</b> chữ lớn thì cộng: VI = 6, XII = 12.
- Các chữ I, X, C, M không được viết liền nhau quá 3 lần; V, L, D không viết liền nhau.
### 2. Ví dụ minh hoạ
?? Cho số 3 207 145. Nêu chữ số hàng nghìn, số nghìn, và giá trị của chữ số 2.
=> Tách hàng: 3 (triệu) – 2 (trăm nghìn) – 0 (chục nghìn) – 7 (nghìn) – 1 (trăm) – 4 (chục) – 5 (đơn vị).
=> Chữ số hàng nghìn là 7; số nghìn là 3207.
=> Chữ số 2 ở hàng trăm nghìn nên có giá trị $200\,000$.
?? Viết số 4 096 dưới dạng tổng giá trị các chữ số của nó.
=> $4096 = 4 \cdot 1000 + 0 \cdot 100 + 9 \cdot 10 + 6$.
?? Đọc các số La Mã: XIV; XXIX; XIX.
=> XIV = X + IV = 10 + 4 = 14.
=> XXIX = XX + IX = 20 + 9 = 29.
=> XIX = X + IX = 10 + 9 = 19.
?? Viết các số sau bằng số La Mã: 8; 24; 27.
=> $8 = 5 + 3$ → VIII.
=> $24 = 20 + 4$ → XXIV.
=> $27 = 20 + 5 + 2$ → XXVII.
### 3. Lỗi hay gặp
x Nhầm "số chục" với "chữ số hàng chục". Số 4567 có số chục là 456, còn chữ số hàng chục là 6.
x Viết 4 thành IIII hoặc 9 thành VIIII. Đúng: 4 = IV, 9 = IX.
x Viết $\overline{ab} = a \cdot b$. Đúng: $\overline{ab} = 10a + b$ (dấu gạch ngang trên đầu chỉ số có các chữ số $a$, $b$).
### 4. Mẹo nhớ
> Số La Mã: "nhỏ đứng trước thì trừ, nhỏ đứng sau thì cộng".
> Muốn tìm "số trăm" của một số: che đi 2 chữ số cuối, phần còn lại chính là số trăm.

## Bài 3. Thứ tự trong tập hợp các số tự nhiên
### 1. Lý thuyết trọng tâm
- Trên tia số nằm ngang (chiều từ trái sang phải), mỗi số tự nhiên được biểu diễn bởi một điểm. Điểm biểu diễn số $a$ gọi là <b>điểm a</b>.
- Với hai số tự nhiên khác nhau $a$, $b$: hoặc $a < b$ hoặc $a > b$. Nếu $a < b$ thì điểm $a$ nằm <b>bên trái</b> điểm $b$ trên tia số.
! $a \le b$ nghĩa là $a < b$ hoặc $a = b$; $\quad a \ge b$ nghĩa là $a > b$ hoặc $a = b$.
! Tính chất bắc cầu: nếu $a < b$ và $b < c$ thì $a < c$.
- Mỗi số tự nhiên có đúng một <b>số liền sau</b> (lớn hơn nó 1 đơn vị). Mỗi số tự nhiên khác 0 có đúng một <b>số liền trước</b> (nhỏ hơn nó 1 đơn vị). Số 0 không có số liền trước.
- Hai số tự nhiên liên tiếp hơn kém nhau 1 đơn vị.
- Số 0 là số tự nhiên nhỏ nhất; <b>không có</b> số tự nhiên lớn nhất.
- So sánh hai số tự nhiên: số nào có nhiều chữ số hơn thì lớn hơn; nếu cùng số chữ số thì so sánh từng cặp chữ số ở cùng hàng, từ trái sang phải.
### 2. Ví dụ minh hoạ
?? Viết số liền trước và số liền sau của số 1 000.
=> Số liền trước: $1000 - 1 = 999$.
=> Số liền sau: $1000 + 1 = 1001$.
?? So sánh: a) 98 765 và 102 345; b) 54 321 và 54 312.
=> a) 98 765 có 5 chữ số, 102 345 có 6 chữ số nên $98\,765 < 102\,345$.
=> b) Cùng 5 chữ số; so sánh từ trái sang: 5 = 5, 4 = 4, 3 = 3, đến hàng chục 2 > 1.
=> Vậy $54\,321 > 54\,312$.
?? Liệt kê các phần tử của tập $A = \{x \in \mathbb{N} \mid 12 < x \le 16\}$.
=> $x$ lớn hơn 12 (không lấy 12) và nhỏ hơn hoặc bằng 16 (lấy 16).
=> $A = \{13; 14; 15; 16\}$.
?? Tìm ba số tự nhiên liên tiếp tăng dần, biết số ở giữa là $a$ (với $a \in \mathbb{N}^*$). Áp dụng khi $a = 50$.
=> Ba số liên tiếp tăng dần là $a - 1;\ a;\ a + 1$ (điều kiện $a \ge 1$ để $a - 1$ là số tự nhiên).
=> Với $a = 50$: ba số là 49; 50; 51.
### 3. Lỗi hay gặp
x Cho rằng số 0 có số liền trước là $-1$. Trong tập $\mathbb{N}$, số 0 <b>không có</b> số liền trước.
x Nhầm $x < 5$ với $x \le 5$ khi liệt kê: $x \le 5$ phải lấy cả số 5.
### 4. Mẹo nhớ
> Trên tia số: "trái nhỏ – phải lớn".
> Dấu $<$ luôn "há miệng" về phía số lớn hơn.

## Bài 4. Phép cộng và phép trừ số tự nhiên
### 1. Lý thuyết trọng tâm
! Phép cộng: $a + b = c$ ($a$, $b$: số hạng; $c$: tổng).
- Tính chất của phép cộng:
| Tính chất | Công thức |
| Giao hoán | $a + b = b + a$ |
| Kết hợp | $(a + b) + c = a + (b + c)$ |
| Cộng với số 0 | $a + 0 = 0 + a = a$ |
- Nhờ tính chất kết hợp, ta có thể viết $a + b + c$ mà không cần dấu ngoặc.
! Phép trừ: $a - b = c$ ($a$: số bị trừ; $b$: số trừ; $c$: hiệu). Điều kiện trong $\mathbb{N}$: $a \ge b$.
- Nếu $a - b = c$ thì $a = b + c$ và $b = a - c$.
- Tìm thành phần chưa biết:
- Số hạng = Tổng − Số hạng kia.
- Số bị trừ = Hiệu + Số trừ.
- Số trừ = Số bị trừ − Hiệu.
### 2. Ví dụ minh hoạ
?? Tính nhanh: $135 + 360 + 65 + 40$.
=> Nhóm các số có tổng tròn trăm: $(135 + 65) + (360 + 40)$.
=> $= 200 + 400 = 600$.
?? Tính nhanh: $997 + 245$.
=> Tách $245 = 3 + 242$ để $997 + 3$ tròn nghìn.
=> $997 + 245 = (997 + 3) + 242 = 1000 + 242 = 1242$.
?? Tìm $x$, biết: a) $x + 135 = 400$; b) $x - 57 = 143$; c) $250 - x = 75$.
=> a) $x$ là số hạng chưa biết: $x = 400 - 135 = 265$.
=> b) $x$ là số bị trừ: $x = 143 + 57 = 200$.
=> c) $x$ là số trừ: $x = 250 - 75 = 175$.
?? Tính tổng $S = 1 + 2 + 3 + \ldots + 100$.
=> Ghép số đầu với số cuối: $(1 + 100) + (2 + 99) + \ldots + (50 + 51)$.
=> Có $100 : 2 = 50$ cặp, mỗi cặp có tổng bằng 101.
=> $S = 50 \cdot 101 = 5050$.
### 3. Lỗi hay gặp
x Tìm số trừ sai: từ $250 - x = 75$ lại tính $x = 250 + 75$. Đúng: $x = 250 - 75 = 175$.
x Thực hiện $5 - 8$ trong tập $\mathbb{N}$. Phép trừ $a - b$ chỉ thực hiện được trong $\mathbb{N}$ khi $a \ge b$.
### 4. Mẹo nhớ
> Tính nhanh: "gom tròn chục, tròn trăm" bằng giao hoán và kết hợp.
> Tổng dãy cách đều: (số đầu + số cuối) × số số hạng : 2.

## Bài 5. Phép nhân và phép chia số tự nhiên
### 1. Lý thuyết trọng tâm
! Phép nhân: $a \cdot b = c$ ($a$, $b$: thừa số; $c$: tích). Có thể viết $a \times b$ hoặc $ab$.
| Tính chất | Công thức |
| Giao hoán | $a \cdot b = b \cdot a$ |
| Kết hợp | $(a \cdot b) \cdot c = a \cdot (b \cdot c)$ |
| Nhân với số 1 | $a \cdot 1 = 1 \cdot a = a$ |
| Phân phối với phép cộng | $a(b + c) = ab + ac$ |
| Phân phối với phép trừ | $a(b - c) = ab - ac$ |
- Nhân với 0: $a \cdot 0 = 0$.
! Phép chia hết: $a : b = q$ ($b \ne 0$) nếu $a = b \cdot q$ ($a$: số bị chia; $b$: số chia; $q$: thương).
! Phép chia có dư: $a = b \cdot q + r$ với $0 < r < b$ ($r$: số dư). Nếu $r = 0$ thì đó là phép chia hết.
- Số dư luôn nhỏ hơn số chia. Không có phép chia cho 0.
- Tìm thành phần chưa biết: Thừa số = Tích : Thừa số kia; Số bị chia = Thương × Số chia; Số chia = Số bị chia : Thương.
### 2. Ví dụ minh hoạ
?? Tính nhanh: $25 \cdot 37 \cdot 4$.
=> Giao hoán và kết hợp: $(25 \cdot 4) \cdot 37 = 100 \cdot 37 = 3700$.
?? Tính nhanh: $47 \cdot 36 + 47 \cdot 64$.
=> Dùng tính chất phân phối: $47 \cdot (36 + 64)$.
=> $= 47 \cdot 100 = 4700$.
?? Thực hiện phép chia 1 000 cho 23, viết kết quả dưới dạng $a = b \cdot q + r$.
=> Đặt tính: $1000 : 23$ được thương 43, dư 11 (vì $23 \cdot 43 = 989$, $1000 - 989 = 11$).
=> $1000 = 23 \cdot 43 + 11$, với $0 < 11 < 23$ (thoả mãn).
?? Một trường có 940 học sinh đi tham quan bằng xe 45 chỗ. Cần ít nhất bao nhiêu xe?
=> $940 = 45 \cdot 20 + 40$: 20 xe chở được 900 bạn, còn dư 40 bạn.
=> 40 bạn còn lại cần thêm 1 xe.
=> Cần ít nhất $20 + 1 = 21$ xe.
### 3. Lỗi hay gặp
x Viết số dư lớn hơn hoặc bằng số chia, ví dụ $50 = 7 \cdot 6 + 8$. Đúng: $50 = 7 \cdot 7 + 1$.
x Trong bài toán thực tế có dư, quên cộng thêm 1 (xe, hộp, chuyến…) cho phần còn dư.
x Viết $a \cdot 0 = a$. Đúng: $a \cdot 0 = 0$, còn $a \cdot 1 = a$.
### 4. Mẹo nhớ
> Cặp "vàng" tính nhanh: $25 \cdot 4 = 100$; $\ 125 \cdot 8 = 1000$; $\ 5 \cdot 2 = 10$.
> Số dư "luôn bé hơn số chia" – nếu dư bằng hoặc vượt số chia thì thương còn tăng được.

## Bài 6. Lũy thừa với số mũ tự nhiên
### 1. Lý thuyết trọng tâm
! $a^n = \underbrace{a\cdot a\cdots a}_{n\ \text{thừa số}}\quad (n\in\mathbb{N}^*)$
- $a$ gọi là <b>cơ số</b>, $n$ gọi là <b>số mũ</b>. Đọc: "a mũ n" hoặc "lũy thừa bậc n của a". Phép tính lũy thừa là phép nhân nhiều thừa số bằng nhau.
- $a^2$ đọc là "a bình phương", $a^3$ đọc là "a lập phương".
- Quy ước: $a^1 = a$; $\ a^0 = 1\ (a \ne 0)$.
! $a^m\cdot a^n = a^{m+n}\qquad a^m : a^n = a^{m-n}\ (a\ne0,\ m\ge n)$
- Lũy thừa của 10: $10^n = 1\underbrace{00\ldots0}_{n\ \text{chữ số }0}$.
| $n$ | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
| $2^n$ | 2 | 4 | 8 | 16 | 32 | 64 | 128 | 256 | 512 | 1024 |
| $n^2$ | 1 | 4 | 9 | 16 | 25 | 36 | 49 | 64 | 81 | 100 |
| $n^3$ | 1 | 8 | 27 | 64 | 125 | 216 | 343 | 512 | 729 | 1000 |
### 2. Ví dụ minh hoạ
?? Viết gọn tích $5\cdot5\cdot5\cdot5$ dưới dạng lũy thừa; chỉ ra cơ số và số mũ.
=> Có 4 thừa số 5 nên $5\cdot5\cdot5\cdot5 = 5^4$; cơ số 5, số mũ 4.
?? Viết kết quả dưới dạng một lũy thừa: a) $2^3\cdot2^4$; b) $7^9 : 7^5$; c) $3^5 \cdot 9$.
=> a) $2^3\cdot2^4 = 2^{3+4} = 2^7$.
=> b) $7^9 : 7^5 = 7^{9-5} = 7^4$.
=> c) Đưa về cùng cơ số: $9 = 3^2$, nên $3^5 \cdot 3^2 = 3^7$.
?? Viết số 4 507 dưới dạng tổng các lũy thừa của 10.
=> $4507 = 4 \cdot 1000 + 5 \cdot 100 + 0 \cdot 10 + 7 = 4 \cdot 10^3 + 5 \cdot 10^2 + 7 \cdot 10^0$.
?? Tìm số tự nhiên $n$, biết: a) $2^n = 32$; b) $3^{n+1} = 81$.
=> a) $32 = 2^5$ nên $2^n = 2^5$, suy ra $n = 5$.
=> b) $81 = 3^4$ nên $n + 1 = 4$, suy ra $n = 3$.
### 3. Lỗi hay gặp
x Nhầm $2^3 = 2\cdot3 = 6$. Đúng: $2^3 = 2\cdot2\cdot2 = 8$.
x Nhân số mũ khi nhân hai lũy thừa: $2^3 \cdot 2^4 = 2^{12}$ là <b>sai</b>; đúng là $2^7$.
x Nhân hai lũy thừa khác cơ số rồi cộng mũ: $2^3 \cdot 3^2 \ne 6^5$. Chỉ cộng mũ khi <b>cùng cơ số</b>.
### 4. Mẹo nhớ
> Nhân cùng cơ số → <b>cộng</b> mũ; chia cùng cơ số → <b>trừ</b> mũ.
> $10^n$: số mũ bao nhiêu thì có bấy nhiêu chữ số 0 sau chữ số 1.

## Bài 7. Thứ tự thực hiện các phép tính
### 1. Lý thuyết trọng tâm
! Biểu thức không có dấu ngoặc: <b>Lũy thừa → Nhân và chia → Cộng và trừ</b>.
- Nếu chỉ có cộng, trừ (hoặc chỉ có nhân, chia) thì thực hiện từ <b>trái sang phải</b>.
! Biểu thức có dấu ngoặc: $(\ ) \to [\ ] \to \{\ \}$ (ngoặc tròn, rồi ngoặc vuông, rồi ngoặc nhọn).
- Trong mỗi dấu ngoặc vẫn thực hiện theo thứ tự: lũy thừa → nhân chia → cộng trừ.
- Có thể dùng tính chất các phép tính để tính nhanh nhưng phải đảm bảo không thay đổi giá trị biểu thức.
### 2. Ví dụ minh hoạ
?? Tính: $48 - 32 + 8$.
=> Chỉ có cộng, trừ nên tính từ trái sang phải: $48 - 32 = 16$.
=> $16 + 8 = 24$.
?? Tính: $5 \cdot 2^3 - 18 : 3^2$.
=> Tính lũy thừa trước: $2^3 = 8$, $3^2 = 9$.
=> Nhân, chia: $5 \cdot 8 = 40$; $18 : 9 = 2$.
=> Trừ: $40 - 2 = 38$.
?? Tính: $80 - [130 - (12 - 4)^2]$.
=> Ngoặc tròn: $12 - 4 = 8$, $8^2 = 64$.
=> Ngoặc vuông: $130 - 64 = 66$.
=> Kết quả: $80 - 66 = 14$.
?? Tìm $x$, biết: $2x + 3^2 = 5^2$.
=> Tính lũy thừa: $2x + 9 = 25$.
=> $2x = 25 - 9 = 16$.
=> $x = 16 : 2 = 8$.
### 3. Lỗi hay gặp
x Tính từ trái sang phải bất chấp thứ tự: $2 + 3 \cdot 4 = 5 \cdot 4 = 20$ là sai. Đúng: $2 + 12 = 14$.
x Với chỉ nhân chia: $24 : 4 \cdot 2 = 24 : 8 = 3$ là sai. Phải từ trái sang phải: $6 \cdot 2 = 12$.
x Nhân cơ số với số mũ trước khi tính lũy thừa: $3 \cdot 2^2 = 6^2$ là sai; đúng là $3 \cdot 4 = 12$.
### 4. Mẹo nhớ
> Thứ tự "Ngoặc – Mũ – Nhân Chia – Cộng Trừ": "<b>Ngọc Mua Nhà Cũ</b>".
> Ngoặc từ trong ra ngoài: tròn → vuông → nhọn.

# Chương II. Tính chia hết trong tập hợp các số tự nhiên
## Bài 8. Quan hệ chia hết và tính chất
### 1. Lý thuyết trọng tâm
! Cho $a, b \in \mathbb{N}$, $b \ne 0$. Nếu có số tự nhiên $q$ sao cho $a = b \cdot q$ thì ta nói $a$ <b>chia hết</b> cho $b$, kí hiệu $a \ \vdots\ b$.
- Nếu $a$ không chia hết cho $b$, kí hiệu $a \ \not\vdots\ b$.
- Khi $a \ \vdots\ b$: $a$ là <b>bội</b> của $b$, còn $b$ là <b>ước</b> của $a$.
- Kí hiệu: $Ư(a)$ là tập hợp các ước của $a$; $B(b)$ là tập hợp các bội của $b$.
- <b>Cách tìm ước</b> của $a$ ($a > 1$): lần lượt chia $a$ cho các số từ 1 đến $a$; $a$ chia hết cho số nào thì số đó là ước của $a$.
- <b>Cách tìm bội</b> của $b$ ($b \ne 0$): nhân $b$ lần lượt với $0; 1; 2; 3; \ldots$
! Tính chất 1: Nếu $a \ \vdots\ m$ và $b \ \vdots\ m$ thì $(a + b) \ \vdots\ m$ và $(a - b) \ \vdots\ m$ (với $a \ge b$).
! Tính chất 2: Nếu $a \ \not\vdots\ m$ và $b \ \vdots\ m$ thì $(a + b) \ \not\vdots\ m$ và $(a - b) \ \not\vdots\ m$.
- Các tính chất trên mở rộng cho tổng nhiều số hạng. Ở tính chất 2, cần <b>đúng một</b> số hạng không chia hết cho $m$.
- Nếu $a \ \vdots\ m$ thì $a \cdot k \ \vdots\ m$ với mọi $k \in \mathbb{N}$.
### 2. Ví dụ minh hoạ
?? Tìm tập hợp các ước của 12.
=> Lần lượt chia 12 cho 1, 2, …, 12: 12 chia hết cho 1; 2; 3; 4; 6; 12.
=> $Ư(12) = \{1; 2; 3; 4; 6; 12\}$.
?? Viết tập hợp các bội của 7 nhỏ hơn 50.
=> Nhân 7 với 0; 1; 2; …: được 0; 7; 14; 21; 28; 35; 42; 49; 56 (loại 56 vì lớn hơn 50).
=> $\{0; 7; 14; 21; 28; 35; 42; 49\}$.
?? Không tính tổng, xét xem $A = 24 + 36 + 120$ có chia hết cho 6 không? $B = 24 + 36 + 125$ có chia hết cho 6 không?
=> $24 \ \vdots\ 6$, $36 \ \vdots\ 6$, $120 \ \vdots\ 6$ nên $A \ \vdots\ 6$ (tính chất 1).
=> $24 \ \vdots\ 6$, $36 \ \vdots\ 6$ nhưng $125 \ \not\vdots\ 6$, chỉ có một số hạng không chia hết, nên $B \ \not\vdots\ 6$ (tính chất 2).
?? Cho $C = 15 + 30 + x$ với $x \in \mathbb{N}$. Tìm điều kiện của $x$ để $C \ \vdots\ 5$.
=> $15 \ \vdots\ 5$ và $30 \ \vdots\ 5$.
=> Nếu $x \ \vdots\ 5$ thì $C \ \vdots\ 5$; nếu $x \ \not\vdots\ 5$ thì $C \ \not\vdots\ 5$.
=> Vậy $C \ \vdots\ 5$ khi và chỉ khi $x$ là bội của 5.
### 3. Lỗi hay gặp
x Quên số 0 là bội của mọi số khác 0, hoặc quên 1 và chính nó là ước của một số.
x Áp dụng sai tính chất 2 khi có hai số hạng không chia hết: $3 + 5 = 8 \ \vdots\ 2$ dù $3 \ \not\vdots\ 2$ và $5 \ \not\vdots\ 2$. Khi có từ hai số hạng không chia hết trở lên thì <b>chưa kết luận được</b>.
### 4. Mẹo nhớ
> "Ước thì hữu hạn, bội thì vô hạn": tập ước của $a$ có hữu hạn phần tử, tập bội có vô số phần tử.
> Tổng chia hết: "tất cả cùng chia hết → tổng chia hết; chỉ một kẻ lạc → tổng không chia hết".

## Bài 9. Dấu hiệu chia hết
### 1. Lý thuyết trọng tâm
| Chia hết cho | Dấu hiệu |
| 2 | Chữ số tận cùng là 0; 2; 4; 6; 8 (số chẵn) |
| 5 | Chữ số tận cùng là 0 hoặc 5 |
| 9 | Tổng các chữ số chia hết cho 9 |
| 3 | Tổng các chữ số chia hết cho 3 |
! Số chia hết cho cả 2 và 5 thì có chữ số tận cùng là 0.
- Chỉ những số đó mới chia hết cho 2 (hoặc 5, 3, 9) – dấu hiệu là điều kiện "khi và chỉ khi".
- Số chia hết cho 9 thì chia hết cho 3, nhưng số chia hết cho 3 chưa chắc chia hết cho 9 (ví dụ 12).
- Một số và tổng các chữ số của nó có cùng số dư khi chia cho 3 (hoặc 9).
### 2. Ví dụ minh hoạ
?? Trong các số 1 230; 3 485; 7 776; 2 019, số nào chia hết cho 2, số nào chia hết cho 5?
=> Chia hết cho 2 (tận cùng chẵn): 1 230; 7 776.
=> Chia hết cho 5 (tận cùng 0 hoặc 5): 1 230; 3 485.
=> 1 230 chia hết cho cả 2 và 5 vì tận cùng là 0.
?? Số 7 776 có chia hết cho 3 không? Cho 9 không?
=> Tổng các chữ số: $7 + 7 + 7 + 6 = 27$.
=> $27 \ \vdots\ 9$ nên $7776 \ \vdots\ 9$, do đó cũng chia hết cho 3.
?? Thay dấu * bằng chữ số thích hợp để $\overline{25*}$ chia hết cho cả 2 và 5.
=> Chia hết cho cả 2 và 5 thì chữ số tận cùng phải là 0.
=> $* = 0$, ta được số 250.
?? Tìm các chữ số $a$, $b$ để $\overline{4a7b}$ chia hết cho cả 2, 5 và 9.
=> Chia hết cho 2 và 5 nên $b = 0$.
=> Số $\overline{4a70}$ chia hết cho 9 khi $4 + a + 7 + 0 = 11 + a$ chia hết cho 9.
=> Vì $0 \le a \le 9$ nên $11 \le 11 + a \le 20$, suy ra $11 + a = 18$, tức $a = 7$.
=> Số cần tìm: 4 770.
### 3. Lỗi hay gặp
x Xét dấu hiệu chia hết cho 3, 9 bằng chữ số tận cùng (ví dụ cho rằng 19 chia hết cho 9 vì tận cùng là 9). Phải xét <b>tổng các chữ số</b>.
x Cho rằng số chia hết cho 3 thì chia hết cho 9. Ví dụ: $21 \ \vdots\ 3$ nhưng $21 \ \not\vdots\ 9$.
### 4. Mẹo nhớ
> "2 và 5 nhìn <b>đuôi</b>, 3 và 9 nhìn <b>tổng</b>".
> Chia hết cho 10 = chia hết cho cả 2 và 5 = tận cùng là 0.

## Bài 10. Số nguyên tố
### 1. Lý thuyết trọng tâm
! <b>Số nguyên tố</b> là số tự nhiên lớn hơn 1, chỉ có hai ước là 1 và chính nó.
! <b>Hợp số</b> là số tự nhiên lớn hơn 1, có nhiều hơn hai ước.
- Số 0 và số 1 <b>không phải</b> số nguyên tố, cũng <b>không phải</b> hợp số.
- Số 2 là số nguyên tố chẵn duy nhất (và nhỏ nhất).
- Các số nguyên tố nhỏ hơn 30: 2; 3; 5; 7; 11; 13; 17; 19; 23; 29.
- <b>Phân tích một số ra thừa số nguyên tố</b> là viết số đó dưới dạng tích các thừa số nguyên tố (thường viết gọn bằng lũy thừa, các thừa số theo thứ tự tăng dần).
- Hai cách phân tích: <b>sơ đồ cây</b> và <b>sơ đồ cột</b> (chia lần lượt cho các số nguyên tố từ nhỏ đến lớn).
- Dù phân tích bằng cách nào, ta cũng được cùng một kết quả.
- Để kiểm tra $n$ có là số nguyên tố không, chỉ cần thử chia $n$ cho các số nguyên tố $p$ mà $p^2 \le n$.
### 2. Ví dụ minh hoạ
?? Trong các số 1; 2; 9; 17; 21; 31, số nào là số nguyên tố, số nào là hợp số?
=> Số 1: không phải số nguyên tố, không phải hợp số.
=> Số nguyên tố: 2; 17; 31 (chỉ có ước là 1 và chính nó).
=> Hợp số: 9 (có ước 3); 21 (có ước 3; 7).
?? Phân tích 120 ra thừa số nguyên tố theo sơ đồ cột.
=> $120 : 2 = 60$; $60 : 2 = 30$; $30 : 2 = 15$; $15 : 3 = 5$; $5 : 5 = 1$.
=> $120 = 2 \cdot 2 \cdot 2 \cdot 3 \cdot 5 = 2^3 \cdot 3 \cdot 5$.
?? Phân tích 450 ra thừa số nguyên tố.
=> $450 = 2 \cdot 225 = 2 \cdot 9 \cdot 25$.
=> $= 2 \cdot 3^2 \cdot 5^2$.
?? Số 97 có phải là số nguyên tố không?
=> Các số nguyên tố $p$ có $p^2 \le 97$ là 2; 3; 5; 7 (vì $11^2 = 121 > 97$).
=> 97 lẻ nên không chia hết cho 2; tổng chữ số $9 + 7 = 16$ không chia hết cho 3; tận cùng 7 nên không chia hết cho 5; $97 = 7 \cdot 13 + 6$ nên không chia hết cho 7.
=> Vậy 97 là số nguyên tố.
### 3. Lỗi hay gặp
x Cho rằng 1 là số nguyên tố. Số 1 chỉ có một ước nên không phải số nguyên tố.
x Phân tích chưa đến cùng: $120 = 2^2 \cdot 30$ – vẫn còn 30 là hợp số. Mọi thừa số đều phải là số nguyên tố.
x Cho rằng mọi số lẻ đều là số nguyên tố (9; 15; 21 là hợp số).
### 4. Mẹo nhớ
> Thuộc lòng dãy: "2, 3, 5, 7 – 11, 13, 17, 19 – 23, 29".
> Sơ đồ cột: "chia từ số nguyên tố nhỏ nhất, chia mãi đến khi còn 1".

## Bài 11. Ước chung. Ước chung lớn nhất
### 1. Lý thuyết trọng tâm
! <b>Ước chung</b> của hai hay nhiều số là ước của tất cả các số đó. Kí hiệu $ƯC(a, b)$.
! <b>Ước chung lớn nhất</b> là số lớn nhất trong tập hợp các ước chung. Kí hiệu $ƯCLN(a, b)$.
- $x \in ƯC(a, b)$ nếu $a \ \vdots\ x$ và $b \ \vdots\ x$.
- Tất cả các ước chung của các số đã cho đều là ước của ƯCLN của các số đó.
- Nếu $a \ \vdots\ b$ thì $ƯCLN(a, b) = b$. Với mọi $a$: $ƯCLN(a, 1) = 1$.
- <b>Tìm ƯCLN bằng phân tích ra thừa số nguyên tố</b>:
- Bước 1: Phân tích mỗi số ra thừa số nguyên tố.
- Bước 2: Chọn ra các thừa số nguyên tố <b>chung</b>.
- Bước 3: Lập tích các thừa số đã chọn, mỗi thừa số lấy với số mũ <b>nhỏ nhất</b>.
- Hai số có ƯCLN bằng 1 gọi là hai số <b>nguyên tố cùng nhau</b>.
- <b>Phân số tối giản</b> $\dfrac{a}{b}$ là phân số có $ƯCLN(a, b) = 1$. Muốn rút gọn về phân số tối giản, chia cả tử và mẫu cho ƯCLN của chúng.
### 2. Ví dụ minh hoạ
?? Tìm $ƯC(12, 18)$ bằng cách liệt kê.
=> $Ư(12) = \{1; 2; 3; 4; 6; 12\}$; $\ Ư(18) = \{1; 2; 3; 6; 9; 18\}$.
=> $ƯC(12, 18) = \{1; 2; 3; 6\}$, và $ƯCLN(12, 18) = 6$.
?? Tìm $ƯCLN(36, 84)$, rồi suy ra $ƯC(36, 84)$.
=> $36 = 2^2 \cdot 3^2$; $\ 84 = 2^2 \cdot 3 \cdot 7$.
=> Thừa số chung: 2 và 3; số mũ nhỏ nhất lần lượt là 2 và 1.
=> $ƯCLN(36, 84) = 2^2 \cdot 3 = 12$.
=> $ƯC(36, 84) = Ư(12) = \{1; 2; 3; 4; 6; 12\}$.
?? Rút gọn phân số $\dfrac{90}{126}$ về phân số tối giản.
=> $90 = 2 \cdot 3^2 \cdot 5$; $\ 126 = 2 \cdot 3^2 \cdot 7$; $ƯCLN(90, 126) = 2 \cdot 3^2 = 18$.
=> $\dfrac{90}{126} = \dfrac{90 : 18}{126 : 18} = \dfrac{5}{7}$.
?? Cô giáo có 48 quyển vở và 72 chiếc bút, muốn chia đều thành các phần thưởng như nhau (mỗi phần có cả vở và bút). Có thể chia được nhiều nhất bao nhiêu phần? Mỗi phần có mấy vở, mấy bút?
=> Số phần thưởng là ước chung của 48 và 72; nhiều nhất nên là ƯCLN.
=> $48 = 2^4 \cdot 3$; $\ 72 = 2^3 \cdot 3^2$; $ƯCLN(48, 72) = 2^3 \cdot 3 = 24$.
=> Chia được nhiều nhất 24 phần; mỗi phần có $48 : 24 = 2$ quyển vở và $72 : 24 = 3$ chiếc bút.
### 3. Lỗi hay gặp
x Lấy thừa số với số mũ lớn nhất khi tìm ƯCLN. Tìm ƯCLN phải lấy số mũ <b>nhỏ nhất</b>.
x Lấy cả thừa số riêng (như 7 trong ví dụ 2) vào ƯCLN. Chỉ lấy thừa số <b>chung</b>.
x Rút gọn phân số chưa tối giản (chia cho ước chung chưa phải lớn nhất) mà đã dừng.
### 4. Mẹo nhớ
> ƯCLN: "<b>Chung – Nhỏ</b>" (thừa số chung, số mũ nhỏ nhất).
> Từ khoá bài toán: "chia đều, nhiều nhất, lớn nhất" → nghĩ đến ƯCLN.

## Bài 12. Bội chung. Bội chung nhỏ nhất
### 1. Lý thuyết trọng tâm
! <b>Bội chung</b> của hai hay nhiều số là bội của tất cả các số đó. Kí hiệu $BC(a, b)$.
! <b>Bội chung nhỏ nhất</b> là số nhỏ nhất khác 0 trong tập hợp các bội chung. Kí hiệu $BCNN(a, b)$.
- $x \in BC(a, b)$ nếu $x \ \vdots\ a$ và $x \ \vdots\ b$.
- Tất cả các bội chung đều là bội của BCNN: $BC(a, b) = B(BCNN(a, b))$.
- Nếu $a \ \vdots\ b$ thì $BCNN(a, b) = a$. Với mọi $a \ne 0$: $BCNN(a, 1) = a$.
- Nếu $a$ và $b$ nguyên tố cùng nhau thì $BCNN(a, b) = a \cdot b$.
- <b>Tìm BCNN bằng phân tích ra thừa số nguyên tố</b>:
- Bước 1: Phân tích mỗi số ra thừa số nguyên tố.
- Bước 2: Chọn ra các thừa số nguyên tố <b>chung và riêng</b>.
- Bước 3: Lập tích các thừa số đã chọn, mỗi thừa số lấy với số mũ <b>lớn nhất</b>.
- <b>Ứng dụng</b>: quy đồng mẫu các phân số – lấy mẫu chung là BCNN của các mẫu, rồi nhân tử và mẫu với thừa số phụ tương ứng.
### 2. Ví dụ minh hoạ
?? Tìm các bội chung nhỏ hơn 50 của 6 và 8.
=> $B(6) = \{0; 6; 12; 18; 24; 30; 36; 42; 48; \ldots\}$.
=> $B(8) = \{0; 8; 16; 24; 32; 40; 48; \ldots\}$.
=> Các bội chung nhỏ hơn 50: 0; 24; 48. Vậy $BCNN(6, 8) = 24$.
?? Tìm $BCNN(12, 18, 30)$.
=> $12 = 2^2 \cdot 3$; $\ 18 = 2 \cdot 3^2$; $\ 30 = 2 \cdot 3 \cdot 5$.
=> Thừa số chung và riêng: 2; 3; 5 với số mũ lớn nhất lần lượt là 2; 2; 1.
=> $BCNN(12, 18, 30) = 2^2 \cdot 3^2 \cdot 5 = 180$.
?? Quy đồng mẫu số: $\dfrac{5}{12}$ và $\dfrac{7}{18}$.
=> $BCNN(12, 18) = 2^2 \cdot 3^2 = 36$ là mẫu chung.
=> Thừa số phụ: $36 : 12 = 3$; $36 : 18 = 2$.
=> $\dfrac{5}{12} = \dfrac{5 \cdot 3}{12 \cdot 3} = \dfrac{15}{36}$; $\quad \dfrac{7}{18} = \dfrac{7 \cdot 2}{18 \cdot 2} = \dfrac{14}{36}$.
?? Số học sinh của một trường khi xếp hàng 10, hàng 12, hàng 15 đều vừa đủ. Biết số học sinh lớn hơn 200 và nhỏ hơn 280. Tính số học sinh.
=> Số học sinh là bội chung của 10; 12; 15.
=> $10 = 2 \cdot 5$; $12 = 2^2 \cdot 3$; $15 = 3 \cdot 5$; $BCNN = 2^2 \cdot 3 \cdot 5 = 60$.
=> $BC(10, 12, 15) = B(60) = \{0; 60; 120; 180; 240; 300; \ldots\}$.
=> Trong các số đó, chỉ có 240 lớn hơn 200 và nhỏ hơn 280. Vậy trường có 240 học sinh.
### 3. Lỗi hay gặp
x Chỉ lấy thừa số chung khi tìm BCNN. Tìm BCNN phải lấy cả thừa số <b>chung và riêng</b>.
x Lấy số mũ nhỏ nhất (nhầm với ƯCLN). BCNN lấy số mũ <b>lớn nhất</b>.
x Cho BCNN bằng 0. BCNN là số nhỏ nhất <b>khác 0</b> trong tập bội chung.
### 4. Mẹo nhớ
> BCNN: "<b>Chung và Riêng – Lớn</b>"; ƯCLN: "<b>Chung – Nhỏ</b>".
> Từ khoá: "xếp hàng vừa đủ, cùng lúc gặp lại, ít nhất" → nghĩ đến BC, BCNN.

# Chương III. Số nguyên
## Bài 13. Tập hợp các số nguyên
### 1. Lý thuyết trọng tâm
- Các số $-1; -2; -3; \ldots$ là các <b>số nguyên âm</b> (đọc: âm 1, âm 2, … hoặc trừ 1, trừ 2, …). Các số $1; 2; 3; \ldots$ là các <b>số nguyên dương</b> (có thể viết $+1; +2; \ldots$).
! $\mathbb{Z} = \{\ldots; -3; -2; -1; 0; 1; 2; 3; \ldots\}$ là tập hợp các số nguyên.
- Số 0 <b>không phải</b> số nguyên âm, cũng <b>không phải</b> số nguyên dương.
- Số nguyên âm dùng để biểu thị: nhiệt độ dưới $0^\circ C$, độ sâu dưới mực nước biển, số tiền nợ, năm trước Công nguyên…
- <b>Trục số</b>: trên đường thẳng nằm ngang, điểm 0 là điểm gốc; các số nguyên dương ở bên phải, các số nguyên âm ở bên trái điểm 0.
! Hai số nằm cách đều điểm 0 về hai phía trên trục số là hai <b>số đối</b> nhau. Số đối của $a$ là $-a$; số đối của 0 là 0.
- <b>So sánh</b>: trên trục số nằm ngang, nếu điểm $a$ nằm bên trái điểm $b$ thì $a < b$.
- Mọi số nguyên dương đều lớn hơn 0; mọi số nguyên âm đều nhỏ hơn 0; mọi số nguyên âm đều nhỏ hơn mọi số nguyên dương.
- Với hai số nguyên âm: số nào có phần số tự nhiên lớn hơn thì <b>nhỏ hơn</b>. Ví dụ: $-7 < -3$ vì $7 > 3$.
| Số | 5 | $-8$ | 0 | $-12$ |
| Số đối | $-5$ | 8 | 0 | 12 |
### 2. Ví dụ minh hoạ
?? Dùng số nguyên biểu thị: a) Nhiệt độ 5 độ dưới $0^\circ C$; b) Ông A nợ 2 triệu đồng; c) Độ cao 3 143 m của đỉnh Fansipan so với mực nước biển.
=> a) $-5^\circ C$.
=> b) $-2$ triệu đồng.
=> c) $+3143$ m (hay 3143 m).
?? Tìm số đối của: $7$; $-15$; $0$; $-(-4)$.
=> Số đối của 7 là $-7$; số đối của $-15$ là $15$; số đối của 0 là 0.
=> $-(-4) = 4$ (số đối của $-4$), nên số đối của nó là $-4$.
?? Sắp xếp theo thứ tự tăng dần: $5; -2; 0; -9; 3; -4$.
=> Các số âm: $-9 < -4 < -2$ (vì $9 > 4 > 2$). Sau đó đến 0, rồi các số dương $3 < 5$.
=> Thứ tự tăng dần: $-9; -4; -2; 0; 3; 5$.
?? Liệt kê các số nguyên $x$ thoả mãn $-3 < x \le 2$.
=> $x$ lớn hơn $-3$ (không lấy $-3$) và nhỏ hơn hoặc bằng 2.
=> $x \in \{-2; -1; 0; 1; 2\}$.
### 3. Lỗi hay gặp
x So sánh số âm như số tự nhiên: cho rằng $-7 > -3$ vì $7 > 3$. Đúng: $-7 < -3$ (số âm "càng to" phần số thì càng nhỏ).
x Cho rằng 0 là số nguyên dương hoặc số nguyên âm.
### 4. Mẹo nhớ
> Số âm giống "tiền nợ": nợ 7 triệu thì nghèo hơn (nhỏ hơn) nợ 3 triệu.
> Trục số nằm ngang: "càng sang trái càng nhỏ, càng sang phải càng lớn".

## Bài 14. Phép cộng và phép trừ số nguyên
### 1. Lý thuyết trọng tâm
! Cộng hai số nguyên âm: cộng hai phần số tự nhiên của chúng rồi đặt dấu "−" trước kết quả. Ví dụ: $(-3) + (-5) = -(3 + 5) = -8$.
- Tổng của hai số đối nhau bằng 0: $a + (-a) = 0$.
! Cộng hai số nguyên khác dấu (không đối nhau): lấy phần số tự nhiên lớn trừ phần số tự nhiên nhỏ, rồi đặt trước kết quả <b>dấu của số có phần số tự nhiên lớn hơn</b>.
- Ví dụ: $(-12) + 7 = -(12 - 7) = -5$; $\quad 15 + (-9) = 15 - 9 = 6$.
- Tính chất của phép cộng số nguyên:
| Tính chất | Công thức |
| Giao hoán | $a + b = b + a$ |
| Kết hợp | $(a + b) + c = a + (b + c)$ |
| Cộng với 0 | $a + 0 = 0 + a = a$ |
| Cộng với số đối | $a + (-a) = 0$ |
! Phép trừ: $a - b = a + (-b)$ – muốn trừ $a$ cho $b$, ta cộng $a$ với số đối của $b$.
- Phép trừ trong $\mathbb{Z}$ luôn thực hiện được (khác với trong $\mathbb{N}$).
### 2. Ví dụ minh hoạ
?? Tính: a) $(-23) + (-17)$; b) $(-45) + 30$; c) $52 + (-52)$.
=> a) Hai số âm: $-(23 + 17) = -40$.
=> b) Khác dấu, $45 > 30$, lấy dấu "−": $-(45 - 30) = -15$.
=> c) Hai số đối nhau: $52 + (-52) = 0$.
?? Tính: a) $8 - 15$; b) $(-6) - 9$; c) $(-10) - (-25)$.
=> a) $8 - 15 = 8 + (-15) = -7$.
=> b) $(-6) - 9 = (-6) + (-9) = -15$.
=> c) $(-10) - (-25) = (-10) + 25 = 15$.
?? Tính hợp lí: $(-37) + 54 + (-63) + 46$.
=> Nhóm các số âm và các số dương: $[(-37) + (-63)] + (54 + 46)$.
=> $= (-100) + 100 = 0$.
?? Nhiệt độ buổi trưa ở Sa Pa là $3^\circ C$, đến đêm giảm 5 độ. Tính nhiệt độ ban đêm.
=> Nhiệt độ ban đêm: $3 - 5 = 3 + (-5) = -2$.
=> Vậy nhiệt độ ban đêm là $-2^\circ C$.
### 3. Lỗi hay gặp
x Cộng hai số khác dấu mà lấy dấu sai: $(-12) + 7 = 5$ là sai; đúng là $-5$ (dấu của số có phần số tự nhiên lớn hơn).
x Trừ số âm mà quên đổi dấu: $(-10) - (-25) = -35$ là sai. Trừ số âm tức là cộng với số dương: kết quả 15.
### 4. Mẹo nhớ
> Cộng khác dấu: "<b>lớn trừ bé, dấu theo lớn</b>".
> Trừ đi một số = cộng với số đối của nó: "trừ âm thành cộng".

## Bài 15. Quy tắc dấu ngoặc
### 1. Lý thuyết trọng tâm
! Khi bỏ dấu ngoặc có dấu "+" đằng trước: <b>giữ nguyên</b> dấu các số hạng trong ngoặc. $\ a + (b - c) = a + b - c$.
! Khi bỏ dấu ngoặc có dấu "−" đằng trước: <b>đổi dấu</b> tất cả các số hạng trong ngoặc ("+" thành "−", "−" thành "+"). $\ a - (b - c) = a - b + c$.
- Ngược lại, khi đưa các số hạng vào trong ngoặc có dấu "−" đằng trước thì phải đổi dấu tất cả các số hạng đó.
- Trong một tổng đại số, ta có thể:
- Thay đổi tuỳ ý vị trí các số hạng kèm theo dấu của chúng: $a - b + c = a + c - b$.
- Đặt dấu ngoặc để nhóm các số hạng một cách tuỳ ý (chú ý quy tắc đổi dấu khi trước ngoặc là dấu "−").
- Số đối của một tổng: $-(a + b) = -a - b$.
### 2. Ví dụ minh hoạ
?? Bỏ dấu ngoặc rồi tính: $(-25) + (125 - 30)$.
=> Trước ngoặc là dấu "+", giữ nguyên dấu: $-25 + 125 - 30$.
=> $= 100 - 30 = 70$.
?? Bỏ dấu ngoặc rồi tính: $57 - (57 - 43 + 29)$.
=> Trước ngoặc là dấu "−", đổi dấu các số hạng: $57 - 57 + 43 - 29$.
=> $= 0 + 14 = 14$.
?? Tính hợp lí: $(2024 - 79 + 315) - (-79 + 315)$.
=> Bỏ ngoặc: $2024 - 79 + 315 + 79 - 315$.
=> Nhóm: $2024 + (-79 + 79) + (315 - 315) = 2024 + 0 + 0 = 2024$.
?? Đơn giản biểu thức: $(a + b - c) - (a - c)$ với $a, b, c \in \mathbb{Z}$.
=> Bỏ ngoặc: $a + b - c - a + c$.
=> Nhóm: $(a - a) + b + (-c + c) = b$.
### 3. Lỗi hay gặp
x Chỉ đổi dấu số hạng đầu tiên: $57 - (57 - 43 + 29) = 57 - 57 - 43 + 29$ là sai. Phải đổi dấu <b>tất cả</b> các số hạng trong ngoặc.
x Khi đổi chỗ số hạng lại bỏ quên dấu của nó: $10 - 3 + 5$ không bằng $10 - 5 + 3$.
### 4. Mẹo nhớ
> "Trước ngoặc dấu cộng – giữ nguyên; trước ngoặc dấu trừ – đổi hết".
> Số hạng luôn "đi kèm dấu của mình" khi đổi chỗ.

## Bài 16. Phép nhân số nguyên
### 1. Lý thuyết trọng tâm
! Nhân hai số nguyên <b>khác dấu</b>: nhân hai phần số tự nhiên rồi đặt dấu "−" trước kết quả. Tích luôn là số âm.
! Nhân hai số nguyên <b>cùng dấu</b>: nhân hai phần số tự nhiên của chúng. Tích luôn là số dương.
- $a \cdot 0 = 0 \cdot a = 0$.
| Dấu của $a$ | Dấu của $b$ | Dấu của $a \cdot b$ |
| + | + | + |
| − | − | + |
| + | − | − |
| − | + | − |
- Tính chất của phép nhân số nguyên: giao hoán $ab = ba$; kết hợp $(ab)c = a(bc)$; nhân với 1: $a \cdot 1 = a$; phân phối $a(b + c) = ab + ac$ và $a(b - c) = ab - ac$.
- Tích nhiều số nguyên khác 0: nếu số thừa số âm là <b>chẵn</b> thì tích mang dấu "+"; nếu là <b>lẻ</b> thì tích mang dấu "−".
- Lũy thừa số nguyên âm: $(-a)^n$ dương nếu $n$ chẵn, âm nếu $n$ lẻ (với $a \ne 0$).
### 2. Ví dụ minh hoạ
?? Tính: a) $(-7) \cdot 8$; b) $(-12) \cdot (-5)$; c) $25 \cdot (-4)$.
=> a) Khác dấu: $(-7) \cdot 8 = -(7 \cdot 8) = -56$.
=> b) Cùng dấu: $(-12) \cdot (-5) = 12 \cdot 5 = 60$.
=> c) Khác dấu: $25 \cdot (-4) = -100$.
?? Không tính, xét dấu của tích $P = (-1) \cdot (-2) \cdot (-3) \cdot 4 \cdot (-5)$. Sau đó tính $P$.
=> Có 4 thừa số âm (số chẵn) nên $P > 0$.
=> $P = 1 \cdot 2 \cdot 3 \cdot 4 \cdot 5 = 120$.
?? Tính hợp lí: $(-35) \cdot 47 + (-35) \cdot 53$.
=> Dùng tính chất phân phối: $(-35) \cdot (47 + 53)$.
=> $= (-35) \cdot 100 = -3500$.
?? Tính: $(-2)^3 - (-3)^2$.
=> $(-2)^3 = (-2)(-2)(-2) = -8$ (số mũ lẻ nên âm).
=> $(-3)^2 = (-3)(-3) = 9$ (số mũ chẵn nên dương).
=> $(-2)^3 - (-3)^2 = -8 - 9 = -17$.
### 3. Lỗi hay gặp
x Nhầm quy tắc nhân với quy tắc cộng: $(-3) \cdot (-4) = -12$ là sai. Đúng: $12$ (cùng dấu thì tích dương).
x Nhầm $-3^2$ với $(-3)^2$: $-3^2 = -9$ còn $(-3)^2 = 9$.
### 4. Mẹo nhớ
> "<b>Cùng dấu thì dương, khác dấu thì âm</b>". Hay: "bạn của bạn là bạn, thù của thù là bạn, bạn của thù là thù".
> Đếm số thừa số âm: chẵn → dương, lẻ → âm.

## Bài 17. Phép chia hết. Ước và bội của một số nguyên
### 1. Lý thuyết trọng tâm
! Cho $a, b \in \mathbb{Z}$, $b \ne 0$. Nếu có số nguyên $q$ sao cho $a = b \cdot q$ thì ta có phép chia hết $a : b = q$, và nói $a$ chia hết cho $b$, kí hiệu $a \ \vdots\ b$.
- Quy tắc dấu của phép chia hết giống phép nhân: hai số cùng dấu → thương dương; hai số khác dấu → thương âm.
- Chia hai số nguyên: chia hai phần số tự nhiên rồi đặt dấu theo quy tắc trên. Ví dụ: $(-24) : 6 = -4$; $(-24) : (-6) = 4$.
! Nếu $a \ \vdots\ b$ thì $a$ là <b>bội</b> của $b$, $b$ là <b>ước</b> của $a$ ($a, b \in \mathbb{Z}$, $b \ne 0$).
- Nếu $a$ là bội của $b$ thì $-a$ cũng là bội của $b$; nếu $b$ là ước của $a$ thì $-b$ cũng là ước của $a$.
- Muốn tìm các ước của số nguyên $a$: tìm các ước dương của phần số tự nhiên của $a$, rồi thêm các số đối của chúng.
- Muốn tìm các bội của $b$: nhân $b$ với $0; \pm1; \pm2; \pm3; \ldots$
- Số 0 là bội của mọi số nguyên khác 0; số 0 không phải là ước của bất kì số nguyên nào. Các số 1 và $-1$ là ước của mọi số nguyên.
### 2. Ví dụ minh hoạ
?? Tính: a) $(-56) : 8$; b) $(-90) : (-15)$; c) $144 : (-12)$.
=> a) Khác dấu: $(-56) : 8 = -7$.
=> b) Cùng dấu: $(-90) : (-15) = 6$.
=> c) Khác dấu: $144 : (-12) = -12$.
?? Tìm tất cả các ước của $-8$.
=> Các ước dương của 8: 1; 2; 4; 8.
=> Thêm các số đối: $Ư(-8) = \{-8; -4; -2; -1; 1; 2; 4; 8\}$.
?? Viết các bội của $-6$ lớn hơn $-20$ và nhỏ hơn 20.
=> Các bội của $-6$: $0; \pm6; \pm12; \pm18; \pm24; \ldots$
=> Các bội thoả mãn: $-18; -12; -6; 0; 6; 12; 18$.
?? Tìm số nguyên $x$ để $x + 1$ là ước của 5.
=> $Ư(5) = \{-5; -1; 1; 5\}$, nên $x + 1 \in \{-5; -1; 1; 5\}$.
=> Lần lượt: $x + 1 = -5 \Rightarrow x = -6$; $\ x + 1 = -1 \Rightarrow x = -2$; $\ x + 1 = 1 \Rightarrow x = 0$; $\ x + 1 = 5 \Rightarrow x = 4$.
=> Vậy $x \in \{-6; -2; 0; 4\}$.
### 3. Lỗi hay gặp
x Chỉ liệt kê ước dương: $Ư(-8) = \{1; 2; 4; 8\}$ là thiếu. Trong $\mathbb{Z}$, phải kể cả các ước âm.
x Sai dấu khi chia: $(-90) : (-15) = -6$ là sai; cùng dấu thì thương dương, bằng 6.
x Cho rằng 0 là ước của một số. Không có phép chia cho 0.
### 4. Mẹo nhớ
> Phép chia "mượn" luật dấu của phép nhân: <b>cùng dấu dương, khác dấu âm</b>.
> Ước trong $\mathbb{Z}$ luôn "đi thành cặp đối nhau": có $2$ thì có $-2$.
`});
