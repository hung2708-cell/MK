(window.DETAIL_SRC = window.DETAIL_SRC || []).push({
  key: '7|Toán',
  order: 1,
  text: String.raw`
# Chương I. Số hữu tỉ
## Bài 1. Tập hợp các số hữu tỉ
### 1. Lý thuyết trọng tâm
! <b>Số hữu tỉ</b> là số viết được dưới dạng phân số $\dfrac{a}{b}$ với $a, b \in \mathbb{Z},\ b \ne 0$. Tập hợp các số hữu tỉ được kí hiệu là $\mathbb{Q}$.
- Mọi số tự nhiên, số nguyên, số thập phân hữu hạn và hỗn số đều là số hữu tỉ. Ta có quan hệ tập hợp: $\mathbb{N} \subset \mathbb{Z} \subset \mathbb{Q}$.
- Mỗi số hữu tỉ có vô số cách viết dưới dạng phân số bằng nhau. Ví dụ: $-0{,}5 = \dfrac{-1}{2} = \dfrac{-2}{4} = \dfrac{3}{-6}$.
- <b>Biểu diễn số hữu tỉ trên trục số:</b> Để biểu diễn phân số $\dfrac{a}{b}$ ($b > 0$), ta chia đoạn thẳng đơn vị thành $b$ phần bằng nhau, lấy một đoạn làm đơn vị mới; điểm biểu diễn $\dfrac{a}{b}$ nằm về bên phải gốc $O$ nếu $a > 0$ và bên trái gốc $O$ nếu $a < 0$, cách $O$ một khoảng bằng $\lvert a \rvert$ đơn vị mới.
! Hai số hữu tỉ có điểm biểu diễn trên trục số cách đều gốc $O$ và nằm về hai phía của $O$ gọi là <b>hai số đối nhau</b>. Số đối của số hữu tỉ $a$ kí hiệu là $-a$. Số đối của $0$ là $0$.
- <b>Phân loại số hữu tỉ:</b>
| Loại số hữu tỉ | Điều kiện | Ví dụ |
| Số hữu tỉ dương | Lớn hơn $0$ (tử và mẫu cùng dấu) | $\dfrac{3}{4};\ 2{,}5;\ \dfrac{-2}{-5}$ |
| Số hữu tỉ âm | Nhỏ hơn $0$ (tử và mẫu khác dấu) | $-\dfrac{1}{3};\ -1{,}2;\ \dfrac{4}{-7}$ |
| Số $0$ | Không dương, không âm | $0$ |
! <b>Thứ tự trong $\mathbb{Q}$:</b> Với hai số hữu tỉ bất kì $x, y$, luôn xảy ra đúng một trong ba trường hợp: $x = y$, $x < y$ hoặc $x > y$. Trên trục số nằm ngang, nếu $x < y$ thì điểm $x$ nằm bên trái điểm $y$.
- Cách so sánh hai số hữu tỉ: đưa về phân số có cùng mẫu dương rồi so sánh tử, hoặc đổi sang số thập phân, hoặc so sánh qua số trung gian (thường là $0$, $1$, $-1$).
- Tính chất bắc cầu: nếu $x < y$ và $y < z$ thì $x < z$.
### 2. Ví dụ minh hoạ
?? Cho các số $-3;\ 0{,}75;\ 1\dfrac{2}{5};\ \dfrac{-4}{-9}$. Chứng tỏ mỗi số đều là số hữu tỉ và chỉ ra số đối của chúng.
=> Viết mỗi số dưới dạng phân số $\dfrac{a}{b}$ ($a, b \in \mathbb{Z},\ b \ne 0$):
=> $-3 = \dfrac{-3}{1}$ (số đối là $3$); $\quad 0{,}75 = \dfrac{75}{100} = \dfrac{3}{4}$ (số đối là $-0{,}75$).
=> $1\dfrac{2}{5} = \dfrac{7}{5}$ (số đối là $-1\dfrac{2}{5}$); $\quad \dfrac{-4}{-9} = \dfrac{4}{9}$ (số đối là $-\dfrac{4}{9}$).
=> Vì đều viết được dưới dạng $\dfrac{a}{b}$ với $a, b \in \mathbb{Z},\ b \ne 0$ nên tất cả đều là số hữu tỉ.
?? So sánh hai số hữu tỉ: a) $-\dfrac{3}{4}$ và $-\dfrac{5}{6}$; b) $\dfrac{15}{17}$ và $\dfrac{-2}{9}$.
=> a) Quy đồng về cùng mẫu dương $12$: $-\dfrac{3}{4} = \dfrac{-9}{12}$; $\quad -\dfrac{5}{6} = \dfrac{-10}{12}$.
=> Vì $-9 > -10$ nên $\dfrac{-9}{12} > \dfrac{-10}{12}$, suy ra $-\dfrac{3}{4} > -\dfrac{5}{6}$.
=> b) Dùng số trung gian $0$: $\dfrac{15}{17} > 0$ còn $\dfrac{-2}{9} < 0$, nên $\dfrac{15}{17} > \dfrac{-2}{9}$.
?? Sắp xếp các số hữu tỉ sau theo thứ tự tăng dần: $-1{,}5;\ \dfrac{2}{3};\ 0;\ -\dfrac{7}{4};\ 0{,}5$.
=> Phân nhóm: các số âm là $-1{,}5$ và $-\dfrac{7}{4}$; các số dương là $\dfrac{2}{3}$ và $0{,}5$.
=> So sánh hai số âm: $-1{,}5 = -\dfrac{6}{4}$ và $-\dfrac{7}{4}$. Vì $-7 < -6$ nên $-\dfrac{7}{4} < -1{,}5$.
=> So sánh hai số dương: $0{,}5 = \dfrac{1}{2} = \dfrac{3}{6}$ và $\dfrac{2}{3} = \dfrac{4}{6}$, nên $0{,}5 < \dfrac{2}{3}$.
=> Thứ tự tăng dần: $-\dfrac{7}{4} < -1{,}5 < 0 < 0{,}5 < \dfrac{2}{3}$.
?? Tìm điều kiện của số nguyên $x$ để số hữu tỉ $\dfrac{x - 3}{5}$ là số hữu tỉ dương.
=> Mẫu số $5 > 0$, nên $\dfrac{x - 3}{5} > 0$ khi và chỉ khi tử số $x - 3 > 0$.
=> Suy ra $x > 3$. Với $x \in \mathbb{Z}$, ta có $x \in \{4; 5; 6; \ldots\}$.
### 3. Lỗi hay gặp
x Cho rằng số nguyên hay số thập phân không phải là số hữu tỉ. Thực ra mọi số nguyên $a = \dfrac{a}{1}$ và mọi số thập phân hữu hạn đều thuộc $\mathbb{Q}$.
x So sánh hai phân số có mẫu âm mà quên đổi về mẫu dương: từ $-3 > -5$ suy ra $\dfrac{-3}{-4} > \dfrac{-5}{-4}$ là sai, vì $\dfrac{-3}{-4} = \dfrac{3}{4} < \dfrac{5}{4} = \dfrac{-5}{-4}$.
x Nhầm số đối của $-\dfrac{a}{b}$ là $\dfrac{a}{-b}$ (thực chất chúng bằng nhau!). Số đối của $-\dfrac{a}{b}$ phải là $\dfrac{a}{b}$.
### 4. Mẹo nhớ
> Trước khi so sánh phân số: luôn đẩy dấu "−" lên tử để <b>mẫu dương</b> rồi mới quy đồng.
> Mọi số hữu tỉ âm đều nhỏ hơn $0$ và nhỏ hơn mọi số hữu tỉ dương.

## Bài 2. Cộng, trừ, nhân, chia số hữu tỉ
### 1. Lý thuyết trọng tâm
! <b>Cộng, trừ hai số hữu tỉ:</b> Viết chúng dưới dạng hai phân số có cùng mẫu dương rồi cộng hoặc trừ tử, giữ nguyên mẫu: $\dfrac{a}{m} + \dfrac{b}{m} = \dfrac{a + b}{m};\qquad \dfrac{a}{m} - \dfrac{b}{m} = \dfrac{a - b}{m}\quad (m > 0)$.
- Với các số viết ở dạng thập phân hữu hạn, có thể cộng, trừ trực tiếp theo quy tắc cộng, trừ số thập phân.
- Tính chất của phép cộng trong $\mathbb{Q}$: giao hoán $x + y = y + x$; kết hợp $(x + y) + z = x + (y + z)$; cộng với $0$: $x + 0 = x$; cộng với số đối: $x + (-x) = 0$.
- <b>Quy tắc dấu ngoặc:</b> Bỏ ngoặc có dấu "+" đằng trước thì giữ nguyên dấu các số hạng trong ngoặc; bỏ ngoặc có dấu "−" đằng trước thì đổi dấu tất cả các số hạng trong ngoặc.
! <b>Nhân, chia hai số hữu tỉ:</b> Với $x = \dfrac{a}{b},\ y = \dfrac{c}{d}$ ($b, d \ne 0$): $\dfrac{a}{b} \cdot \dfrac{c}{d} = \dfrac{a \cdot c}{b \cdot d};\qquad \dfrac{a}{b} : \dfrac{c}{d} = \dfrac{a}{b} \cdot \dfrac{d}{c}\quad (c \ne 0)$.
- Mỗi số hữu tỉ $x \ne 0$ đều có một <b>số nghịch đảo</b> là $\dfrac{1}{x}$ (tích hai số nghịch đảo bằng $1$). Chia cho $y \ne 0$ chính là nhân với số nghịch đảo của $y$.
- Tính chất của phép nhân trong $\mathbb{Q}$:
| Tính chất | Công thức |
| Giao hoán | $x \cdot y = y \cdot x$ |
| Kết hợp | $(x \cdot y) \cdot z = x \cdot (y \cdot z)$ |
| Nhân với $1$ | $x \cdot 1 = 1 \cdot x = x$ |
| Phân phối với phép cộng, trừ | $x(y + z) = xy + xz;\quad x(y - z) = xy - xz$ |
- Quy tắc dấu khi nhân, chia hai số hữu tỉ giống số nguyên: <b>cùng dấu → dương, khác dấu → âm</b>.
### 2. Ví dụ minh hoạ
?? Tính: a) $-\dfrac{3}{8} + \dfrac{5}{12}$; b) $1{,}25 - \dfrac{7}{4}$.
=> a) Mẫu chung là $24$: $-\dfrac{3}{8} + \dfrac{5}{12} = \dfrac{-9}{24} + \dfrac{10}{24} = \dfrac{-9 + 10}{24} = \dfrac{1}{24}$.
=> b) Đổi $1{,}25 = \dfrac{5}{4}$: $1{,}25 - \dfrac{7}{4} = \dfrac{5}{4} - \dfrac{7}{4} = \dfrac{-2}{4} = -\dfrac{1}{2}$.
?? Tính: a) $\left(-\dfrac{4}{9}\right) \cdot \dfrac{15}{16}$; b) $\left(-2\dfrac{1}{3}\right) : \left(-\dfrac{7}{6}\right)$.
=> a) Rút gọn chéo trước khi nhân: $\left(-\dfrac{4}{9}\right) \cdot \dfrac{15}{16} = -\dfrac{4 \cdot 15}{9 \cdot 16} = -\dfrac{1 \cdot 5}{3 \cdot 4} = -\dfrac{5}{12}$.
=> b) Đổi hỗn số $-2\dfrac{1}{3} = -\dfrac{7}{3}$. Hai số cùng âm nên thương dương:
=> $\left(-\dfrac{7}{3}\right) : \left(-\dfrac{7}{6}\right) = \dfrac{7}{3} \cdot \dfrac{6}{7} = \dfrac{6}{3} = 2$.
?? Tính một cách hợp lí: $A = \dfrac{5}{11} \cdot \left(-\dfrac{3}{7}\right) + \dfrac{5}{11} \cdot \left(-\dfrac{4}{7}\right) + 1\dfrac{5}{11}$.
=> Đặt thừa số chung $\dfrac{5}{11}$ cho hai tích đầu:
=> $A = \dfrac{5}{11} \cdot \left(-\dfrac{3}{7} - \dfrac{4}{7}\right) + 1\dfrac{5}{11} = \dfrac{5}{11} \cdot (-1) + 1 + \dfrac{5}{11}$.
=> $A = \left(-\dfrac{5}{11} + \dfrac{5}{11}\right) + 1 = 0 + 1 = 1$.
?? Một mảnh vườn hình chữ nhật có chiều dài $12{,}5\text{ m}$ và chiều rộng bằng $\dfrac{3}{5}$ chiều dài. Tính chu vi và diện tích mảnh vườn.
=> Chiều rộng mảnh vườn: $12{,}5 \cdot \dfrac{3}{5} = \dfrac{25}{2} \cdot \dfrac{3}{5} = \dfrac{15}{2} = 7{,}5\text{ (m)}$.
=> Chu vi mảnh vườn: $2 \cdot (12{,}5 + 7{,}5) = 2 \cdot 20 = 40\text{ (m)}$.
=> Diện tích mảnh vườn: $12{,}5 \cdot 7{,}5 = 93{,}75\text{ (m}^2\text{)}$.
### 3. Lỗi hay gặp
x Đổi hỗn số âm sai dấu: viết $-2\dfrac{1}{3} = \dfrac{-2 \cdot 3 + 1}{3} = -\dfrac{5}{3}$. Đúng: $-2\dfrac{1}{3} = -\left(2 + \dfrac{1}{3}\right) = -\dfrac{7}{3}$.
x Áp dụng sai tính chất phân phối cho phép chia khi số bị chia đứng trước: $a : (b + c) \ne a : b + a : c$. Chỉ có $(b + c) : a = b : a + c : a$.
x Quên rút gọn kết quả cuối cùng về phân số tối giản có mẫu dương.
### 4. Mẹo nhớ
> Khi nhân phân số: <b>rút gọn chéo trước, nhân sau</b> để tránh số lớn.
> Hỗn số âm: đặt dấu "−" ra ngoài ngoặc, đổi phần dương thành phân số rồi giữ nguyên dấu "−".

## Bài 3. Lũy thừa với số mũ tự nhiên của một số hữu tỉ
### 1. Lý thuyết trọng tâm
! <b>Định nghĩa:</b> Lũy thừa bậc $n$ của số hữu tỉ $x$, kí hiệu $x^n$, là tích của $n$ thừa số $x$: $x^n = \underbrace{x \cdot x \cdots x}_{n\ \text{thừa số}}\quad (x \in \mathbb{Q},\ n \in \mathbb{N},\ n > 1)$.
- Quy ước: $x^1 = x$ với mọi $x \in \mathbb{Q}$; $\quad x^0 = 1$ với mọi $x \ne 0$.
- Trong biểu thức $x^n$: $x$ là <b>cơ số</b>, $n$ là <b>số mũ</b>.
- Các công thức lũy thừa quan trọng ($x, y \in \mathbb{Q};\ m, n \in \mathbb{N}$):
| Phép toán | Công thức | Điều kiện |
| Nhân cùng cơ số | $x^m \cdot x^n = x^{m+n}$ | Mọi $x \in \mathbb{Q}$ |
| Chia cùng cơ số | $x^m : x^n = x^{m-n}$ | $x \ne 0,\ m \ge n$ |
| Lũy thừa của lũy thừa | $(x^m)^n = x^{m \cdot n}$ | Mọi $x \in \mathbb{Q}$ |
| Lũy thừa của một tích | $(x \cdot y)^n = x^n \cdot y^n$ | Mọi $x, y \in \mathbb{Q}$ |
| Lũy thừa của một thương | $\left(\dfrac{x}{y}\right)^n = \dfrac{x^n}{y^n}$ | $y \ne 0$ |
! Với phân số $\dfrac{a}{b}$ ($b \ne 0$): $\left(\dfrac{a}{b}\right)^n = \dfrac{a^n}{b^n}$.
- <b>Dấu của lũy thừa cơ số âm:</b> Với $a > 0$, $(-a)^n > 0$ nếu $n$ <b>chẵn</b>; $(-a)^n < 0$ nếu $n$ <b>lẻ</b>.
### 2. Ví dụ minh hoạ
?? Tính: a) $\left(-\dfrac{2}{3}\right)^3$; b) $(-0{,}5)^4$; c) $\left(1\dfrac{1}{2}\right)^2 + \left(-\dfrac{2024}{2025}\right)^0$.
=> a) Số mũ lẻ nên kết quả âm: $\left(-\dfrac{2}{3}\right)^3 = -\dfrac{2^3}{3^3} = -\dfrac{8}{27}$.
=> b) Số mũ chẵn nên kết quả dương: $(-0{,}5)^4 = \left(-\dfrac{1}{2}\right)^4 = \dfrac{1^4}{2^4} = \dfrac{1}{16}$.
=> c) $1\dfrac{1}{2} = \dfrac{3}{2}$, và mọi số khác $0$ mũ $0$ đều bằng $1$:
=> $\left(\dfrac{3}{2}\right)^2 + 1 = \dfrac{9}{4} + 1 = \dfrac{13}{4}$.
?? Viết kết quả dưới dạng một lũy thừa: a) $\left(\dfrac{1}{3}\right)^2 \cdot \left(\dfrac{1}{3}\right)^5$; b) $\left[(0{,}2)^3\right]^4 : (0{,}2)^7$.
=> a) Nhân cùng cơ số, cộng số mũ: $\left(\dfrac{1}{3}\right)^{2+5} = \left(\dfrac{1}{3}\right)^7$.
=> b) Dùng công thức lũy thừa của lũy thừa trước: $\left[(0{,}2)^3\right]^4 = (0{,}2)^{3 \cdot 4} = (0{,}2)^{12}$.
=> Sau đó chia cùng cơ số: $(0{,}2)^{12} : (0{,}2)^7 = (0{,}2)^{12 - 7} = (0{,}2)^5$.
?? Tính hợp lí: $B = \dfrac{4^5 \cdot 9^4}{2^{10} \cdot 3^6}$.
=> Đưa các cơ số về số nguyên tố $2$ và $3$: $4^5 = (2^2)^5 = 2^{10}$; $\quad 9^4 = (3^2)^4 = 3^8$.
=> Thay vào biểu thức: $B = \dfrac{2^{10} \cdot 3^8}{2^{10} \cdot 3^6} = 1 \cdot 3^{8-6} = 3^2 = 9$.
?? Tìm số tự nhiên $n$ biết: $\left(\dfrac{2}{5}\right)^n = \dfrac{8}{125}$.
=> Nhận xét $8 = 2^3$ và $125 = 5^3$, nên $\dfrac{8}{125} = \dfrac{2^3}{5^3} = \left(\dfrac{2}{5}\right)^3$.
=> Do đó $\left(\dfrac{2}{5}\right)^n = \left(\dfrac{2}{5}\right)^3$, suy ra $n = 3$.
### 3. Lỗi hay gặp
x Nhầm $(x^m)^n = x^{m+n}$ (cộng mũ). Đúng: $(x^m)^n = x^{m \cdot n}$ (nhân mũ). Ví dụ: $(2^3)^2 = 2^6 = 64$, không phải $2^5 = 32$.
x Quên dấu ngoặc khi viết lũy thừa của phân số hoặc số âm: $\dfrac{2^3}{3}$ khác hoàn toàn $\left(\dfrac{2}{3}\right)^3$; và $-2^4 = -16$ khác $(-2)^4 = 16$.
x Nhầm $x^0 = 0$. Đúng: $x^0 = 1$ với mọi $x \ne 0$.
### 4. Mẹo nhớ
> "Nhân cùng cơ → <b>cộng</b> mũ; chia cùng cơ → <b>trừ</b> mũ; mũ chồng mũ → <b>nhân</b> mũ".
> Gặp phân thức chứa nhiều lũy thừa khác cơ số: phân tích các cơ số ra thừa số nguyên tố rồi rút gọn.

## Bài 4. Thứ tự thực hiện các phép tính. Quy tắc chuyển vế
### 1. Lý thuyết trọng tâm
! <b>Thứ tự thực hiện phép tính:</b>
- Đối với biểu thức <b>không có dấu ngoặc</b>: Lũy thừa $\to$ Nhân và chia (từ trái sang phải) $\to$ Cộng và trừ (từ trái sang phải).
- Đối với biểu thức <b>có dấu ngoặc</b>: thực hiện từ trong ra ngoài theo thứ tự $(\ ) \to [\ ] \to \{\ \}$.
- Khi thực hiện phép tính, luôn ưu tiên quan sát xem có thể bỏ ngoặc, nhóm số hạng hoặc áp dụng tính chất phân phối để tính hợp lí hay không.
! <b>Quy tắc chuyển vế:</b> Khi chuyển một số hạng từ vế này sang vế kia của một đẳng thức, ta phải <b>đổi dấu</b> số hạng đó: dấu "+" đổi thành dấu "−" và dấu "−" đổi thành dấu "+".
- Cụ thể, với mọi $a, b, c \in \mathbb{Q}$:
  - Nếu $a + b = c$ thì $a = c - b$.
  - Nếu $a - b = c$ thì $a = c + b$.
- Khi tìm $x$ trong đẳng thức dạng $a \cdot x + b = c$ ($a \ne 0$): bước 1 chuyển $b$ sang vế phải ($a \cdot x = c - b$); bước 2 chia hai vế cho $a$ ($x = \dfrac{c - b}{a}$).
### 2. Ví dụ minh hoạ
?? Tính giá trị biểu thức: $M = \dfrac{3}{4} - \left(\dfrac{1}{2}\right)^2 \cdot \left(\dfrac{5}{3} - \dfrac{1}{6}\right)$.
=> Tính trong ngoặc và lũy thừa trước: $\left(\dfrac{1}{2}\right)^2 = \dfrac{1}{4}$; $\quad \dfrac{5}{3} - \dfrac{1}{6} = \dfrac{10}{6} - \dfrac{1}{6} = \dfrac{9}{6} = \dfrac{3}{2}$.
=> Thực hiện phép nhân trước phép trừ: $\dfrac{1}{4} \cdot \dfrac{3}{2} = \dfrac{3}{8}$.
=> Cuối cùng thực hiện phép trừ: $M = \dfrac{3}{4} - \dfrac{3}{8} = \dfrac{6}{8} - \dfrac{3}{8} = \dfrac{3}{8}$.
?? Tính giá trị biểu thức: $N = \dfrac{7}{5} - \left[\dfrac{2}{5} - \left(\dfrac{1}{3} - \dfrac{5}{6}\right)\right]$.
=> Bỏ ngoặc tròn (trước là dấu "−" nên đổi dấu): $\dfrac{2}{5} - \dfrac{1}{3} + \dfrac{5}{6}$.
=> Bỏ ngoặc vuông (trước là dấu "−" nên đổi dấu): $N = \dfrac{7}{5} - \dfrac{2}{5} + \dfrac{1}{3} - \dfrac{5}{6}$.
=> Nhóm hợp lí: $N = \left(\dfrac{7}{5} - \dfrac{2}{5}\right) + \left(\dfrac{2}{6} - \dfrac{5}{6}\right) = 1 - \dfrac{3}{6} = 1 - \dfrac{1}{2} = \dfrac{1}{2}$.
?? Tìm $x$, biết: a) $x + \dfrac{3}{5} = -\dfrac{2}{3}$; b) $\dfrac{5}{4} - \dfrac{3}{2}x = \dfrac{1}{8}$.
=> a) Chuyển $+\dfrac{3}{5}$ sang vế phải và đổi dấu: $x = -\dfrac{2}{3} - \dfrac{3}{5} = \dfrac{-10 - 9}{15} = -\dfrac{19}{15}$.
=> b) Chuyển $-\dfrac{3}{2}x$ sang phải và $\dfrac{1}{8}$ sang trái: $\dfrac{5}{4} - \dfrac{1}{8} = \dfrac{3}{2}x$.
=> $\dfrac{9}{8} = \dfrac{3}{2}x \Rightarrow x = \dfrac{9}{8} : \dfrac{3}{2} = \dfrac{9}{8} \cdot \dfrac{2}{3} = \dfrac{3}{4}$.
?? Tìm $x$, biết: $\left(2x - \dfrac{1}{3}\right)^2 = \dfrac{4}{9}$.
=> Vì $\dfrac{4}{9} = \left(\dfrac{2}{3}\right)^2 = \left(-\dfrac{2}{3}\right)^2$ nên có hai trường hợp:
=> Trường hợp 1: $2x - \dfrac{1}{3} = \dfrac{2}{3} \Rightarrow 2x = \dfrac{2}{3} + \dfrac{1}{3} = 1 \Rightarrow x = \dfrac{1}{2}$.
=> Trường hợp 2: $2x - \dfrac{1}{3} = -\dfrac{2}{3} \Rightarrow 2x = -\dfrac{2}{3} + \dfrac{1}{3} = -\dfrac{1}{3} \Rightarrow x = -\dfrac{1}{6}$.
=> Vậy $x \in \left\{\dfrac{1}{2};\ -\dfrac{1}{6}\right\}$.
### 3. Lỗi hay gặp
x Thực hiện phép cộng, trừ trước phép nhân, chia: tính $\dfrac{3}{4} - \dfrac{1}{4} \cdot \dfrac{3}{2} = \dfrac{2}{4} \cdot \dfrac{3}{2}$ là sai. Phải nhân $\dfrac{1}{4} \cdot \dfrac{3}{2}$ trước.
x Chuyển vế mà quên đổi dấu, hoặc đổi dấu luôn cả số hạng <b>không</b> chuyển vế.
x Khi giải $A^2 = k^2$ ($k > 0$) lại quên trường hợp $A = -k$.
### 4. Mẹo nhớ
> Thứ tự tính: "<b>Trong ngoặc trước, ngoài ngoặc sau; Lũy thừa → Nhân chia → Cộng trừ</b>".
> Quy tắc vàng tìm $x$: "<b>Chuyển vế thì đổi dấu, giữ nguyên vế thì giữ nguyên dấu</b>".

# Chương II. Số thực
## Bài 5. Làm quen với số thập phân vô hạn tuần hoàn
### 1. Lý thuyết trọng tâm
- Khi chia tử cho mẫu của một phân số, ta thu được một trong hai dạng số thập phân:
  - <b>Số thập phân hữu hạn:</b> chỉ có hữu hạn chữ số khác $0$ sau dấu phẩy. Ví dụ: $\dfrac{3}{8} = 0{,}375$.
  - <b>Số thập phân vô hạn tuần hoàn:</b> có phần thập phân kéo dài mãi với một chữ số hoặc một nhóm chữ số lặp đi lặp lại mãi. Nhóm chữ số lặp lại đó gọi là <b>chu kì</b>, được viết trong dấu ngoặc tròn. Ví dụ: $\dfrac{1}{3} = 0{,}333\ldots = 0{,}(3)$ (chu kì $3$); $\quad \dfrac{7}{30} = 0{,}2333\ldots = 0{,}2(3)$ (chu kì $3$).
! Mọi số hữu tỉ đều viết được dưới dạng số thập phân hữu hạn hoặc số thập phân vô hạn tuần hoàn.
- <b>Dấu hiệu nhận biết</b> cho phân số tối giản có mẫu dương:
| Dạng mẫu số (sau khi rút gọn tối giản) | Dạng số thập phân | Ví dụ |
| Chỉ có ước nguyên tố là $2$ và $5$ | Số thập phân hữu hạn | $\dfrac{7}{20} = \dfrac{7}{2^2 \cdot 5} = 0{,}35$ |
| Có ước nguyên tố khác $2$ và $5$ | Số thập phân vô hạn tuần hoàn | $\dfrac{5}{12} = \dfrac{5}{2^2 \cdot 3} = 0{,}41(6)$ |
! <b>Làm tròn số căn cứ vào độ chính xác cho trước:</b> Khi làm tròn số đến một hàng nào đó, kết quả làm tròn có độ chính xác bằng <b>một nửa đơn vị của hàng làm tròn</b>.
- Bảng quy đổi nhanh từ độ chính xác $d$ sang hàng cần làm tròn:
| Độ chính xác $d$ | $50$ | $5$ | $0{,}5$ | $0{,}05$ | $0{,}005$ | $0{,}0005$ |
| Hàng làm tròn | Hàng trăm | Hàng chục | Hàng đơn vị | Hàng phần mười | Hàng phần trăm | Hàng phần nghìn |
- Quy tắc làm tròn: xét chữ số đầu tiên bỏ đi (ngay sau hàng làm tròn); nếu nhỏ hơn $5$ thì giữ nguyên chữ số hàng làm tròn, nếu lớn hơn hoặc bằng $5$ thì cộng thêm $1$ vào chữ số hàng làm tròn.
### 2. Ví dụ minh hoạ
?? Viết các phân số sau dưới dạng số thập phân (dùng kí hiệu chu kì nếu là vô hạn tuần hoàn): a) $\dfrac{7}{8}$; b) $\dfrac{5}{6}$; c) $-\dfrac{13}{11}$.
=> a) Chia $7 : 8 = 0{,}875$ (số thập phân hữu hạn).
=> b) Chia $5 : 6 = 0{,}8333\ldots = 0{,}8(3)$ (chu kì là $3$).
=> c) Chia $13 : 11 = 1{,}181818\ldots$, nên $-\dfrac{13}{11} = -1{,}(18)$ (chu kì là $18$).
?? Không thực hiện phép chia, hãy cho biết phân số nào viết được dưới dạng số thập phân hữu hạn, phân số nào viết được dưới dạng số thập phân vô hạn tuần hoàn: $\dfrac{9}{15};\ \dfrac{7}{28};\ \dfrac{11}{30}$.
=> Rút gọn các phân số về tối giản trước khi xét mẫu:
=> $\dfrac{9}{15} = \dfrac{3}{5}$: mẫu $5$ chỉ có ước nguyên tố $5$ $\Rightarrow$ số thập phân hữu hạn.
=> $\dfrac{7}{28} = \dfrac{1}{4} = \dfrac{1}{2^2}$: mẫu chỉ có ước nguyên tố $2$ $\Rightarrow$ số thập phân hữu hạn.
=> $\dfrac{11}{30}$ đã tối giản, $30 = 2 \cdot 3 \cdot 5$ có ước nguyên tố $3$ (khác $2, 5$) $\Rightarrow$ số thập phân vô hạn tuần hoàn.
?? Làm tròn số $14{,}2864$ với độ chính xác: a) $d = 0{,}05$; b) $d = 0{,}005$; c) $d = 0{,}5$.
=> a) Độ chính xác $0{,}05$ $\Rightarrow$ làm tròn đến hàng phần mười. Chữ số hàng phần trăm là $8 \ge 5$, nên $14{,}2864 \approx 14{,}3$.
=> b) Độ chính xác $0{,}005$ $\Rightarrow$ làm tròn đến hàng phần trăm. Chữ số hàng phần nghìn là $6 \ge 5$, nên $14{,}2864 \approx 14{,}29$.
=> c) Độ chính xác $0{,}5$ $\Rightarrow$ làm tròn đến hàng đơn vị. Chữ số hàng phần mười là $2 < 5$, nên $14{,}2864 \approx 14$.
?? Làm tròn số $23\,648$ với độ chính xác $d = 50$.
=> Độ chính xác $d = 50$ ứng với hàng làm tròn là hàng trăm (vì $100 : 2 = 50$).
=> Chữ số hàng trăm là $6$, chữ số hàng chục là $4 < 5$, nên giữ nguyên chữ số $6$ và thay các chữ số sau bằng $0$.
=> Kết quả: $23\,648 \approx 23\,600$.
### 3. Lỗi hay gặp
x Quên rút gọn phân số trước khi xét mẫu: nhìn $\dfrac{9}{15}$ thấy $15 = 3 \cdot 5$ có ước $3$ liền kết luận vô hạn tuần hoàn là sai, vì $\dfrac{9}{15} = \dfrac{3}{5} = 0{,}6$ hữu hạn!
x Nhầm độ chính xác $0{,}05$ với hàng phần trăm: $0{,}05$ là một nửa của $0{,}1$ nên phải làm tròn đến <b>hàng phần mười</b>, không phải hàng phần trăm.
x Viết sai kí hiệu chu kì: $0{,}2333\ldots$ phải viết $0{,}2(3)$, không viết $0{,}(23)$.
### 4. Mẹo nhớ
> Muốn biết hàng làm tròn từ độ chính xác $d$: <b>nhân $d$ với $2$</b>! Ví dụ $0{,}05 \cdot 2 = 0{,}1$ → hàng phần mười; $50 \cdot 2 = 100$ → hàng trăm.
> Xét mẫu phân số: luôn <b>rút gọn tối giản trước</b>, rồi kiểm tra "chỉ có $2$ và $5$ thì hữu hạn".

## Bài 6. Số vô tỉ. Căn bậc hai số học
### 1. Lý thuyết trọng tâm
! <b>Số vô tỉ</b> là số viết được dưới dạng số thập phân <b>vô hạn không tuần hoàn</b>. Tập hợp các số vô tỉ kí hiệu là $\mathbb{I}$.
- Ví dụ các số vô tỉ quen thuộc: $\pi = 3{,}14159265\ldots$; $\ \sqrt{2} = 1{,}41421356\ldots$; $\ \sqrt{3} = 1{,}7320508\ldots$
- Số vô tỉ <b>không</b> viết được dưới dạng phân số $\dfrac{a}{b}$ ($a, b \in \mathbb{Z},\ b \ne 0$).
! <b>Căn bậc hai số học</b> của một số $a$ không âm ($a \ge 0$), kí hiệu là $\sqrt{a}$, là số $x$ <b>không âm</b> sao cho $x^2 = a$.
- Viết bằng kí hiệu: $x = \sqrt{a} \iff x \ge 0$ và $x^2 = a$.
- Các tính chất cơ bản cần nhớ:
  - Số âm <b>không có</b> căn bậc hai số học.
  - $\sqrt{0} = 0$; $\quad \sqrt{1} = 1$.
  - Với mọi $a \ge 0$: $(\sqrt{a})^2 = a$ và $\sqrt{a^2} = a$.
  - So sánh hai căn bậc hai số học: với $a, b \ge 0$, nếu $a < b$ thì $\sqrt{a} < \sqrt{b}$.
- Bảng căn bậc hai số học của các số chính phương thường gặp:
| $a$ | $0$ | $1$ | $4$ | $9$ | $16$ | $25$ | $36$ | $49$ | $64$ | $81$ | $100$ | $121$ | $144$ |
| $\sqrt{a}$ | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ | $8$ | $9$ | $10$ | $11$ | $12$ |
- Khi $a$ không phải là bình phương của một số hữu tỉ (ví dụ $2, 3, 5, 6, 7, \ldots$), $\sqrt{a}$ là một số vô tỉ; có thể dùng máy tính cầm tay (phím $\sqrt{\phantom{x}}$) để tính giá trị gần đúng.
### 2. Ví dụ minh hoạ
?? Tính: a) $\sqrt{49}$; b) $\sqrt{0{,}25}$; c) $\sqrt{\dfrac{16}{81}}$; d) $\sqrt{(-5)^2}$.
=> a) Vì $7 \ge 0$ và $7^2 = 49$ nên $\sqrt{49} = 7$.
=> b) Vì $0{,}5 \ge 0$ và $(0{,}5)^2 = 0{,}25$ nên $\sqrt{0{,}25} = 0{,}5$.
=> c) Vì $\dfrac{4}{9} \ge 0$ và $\left(\dfrac{4}{9}\right)^2 = \dfrac{16}{81}$ nên $\sqrt{\dfrac{16}{81}} = \dfrac{4}{9}$.
=> d) $(-5)^2 = 25$, nên $\sqrt{(-5)^2} = \sqrt{25} = 5$ (chú ý kết quả không âm, không phải $-5$).
?? Tính giá trị biểu thức: $P = 3\sqrt{16} - 2\sqrt{0{,}09} + \sqrt{\dfrac{9}{4}}$.
=> Tính từng căn: $\sqrt{16} = 4$; $\quad \sqrt{0{,}09} = 0{,}3$; $\quad \sqrt{\dfrac{9}{4}} = \dfrac{3}{2} = 1{,}5$.
=> Thay vào: $P = 3 \cdot 4 - 2 \cdot 0{,}3 + 1{,}5 = 12 - 0{,}6 + 1{,}5 = 12{,}9$.
?? Một mảnh đất hình vuông có diện tích $196\text{ m}^2$. Tính độ dài cạnh và chu vi mảnh đất đó.
=> Gọi độ dài cạnh hình vuông là $a$ ($a > 0$, đơn vị mét). Ta có $a^2 = 196$.
=> Suy ra $a = \sqrt{196} = 14\text{ (m)}$.
=> Chu vi mảnh đất là: $4 \cdot 14 = 56\text{ (m)}$.
?? So sánh: a) $\sqrt{15}$ và $4$; b) $\sqrt{50}$ và $7$.
=> a) Viết $4 = \sqrt{16}$. Vì $15 < 16$ nên $\sqrt{15} < \sqrt{16}$, hay $\sqrt{15} < 4$.
=> b) Viết $7 = \sqrt{49}$. Vì $50 > 49$ nên $\sqrt{50} > \sqrt{49}$, hay $\sqrt{50} > 7$.
### 3. Lỗi hay gặp
x Viết $\sqrt{25} = \pm 5$. Sai! Kí hiệu $\sqrt{25}$ chỉ <b>căn bậc hai số học</b> (luôn không âm), nên $\sqrt{25} = 5$.
x Viết $\sqrt{(-5)^2} = -5$. Đúng phải là $\sqrt{(-5)^2} = \sqrt{25} = 5$.
x Nhầm $\sqrt{a + b} = \sqrt{a} + \sqrt{b}$. Ví dụ: $\sqrt{9 + 16} = \sqrt{25} = 5$, còn $\sqrt{9} + \sqrt{16} = 3 + 4 = 7$ (khác nhau!).
### 4. Mẹo nhớ
> Căn bậc hai số học $\sqrt{a}$ luôn "không âm": $\sqrt{a} \ge 0$ với mọi $a \ge 0$.
> Muốn so sánh số $k \ge 0$ với $\sqrt{a}$: đưa $k$ vào trong căn thành $\sqrt{k^2}$ rồi so sánh $k^2$ với $a$.

## Bài 7. Tập hợp các số thực
### 1. Lý thuyết trọng tâm
! <b>Số hữu tỉ</b> và <b>số vô tỉ</b> được gọi chung là <b>số thực</b>. Tập hợp các số thực kí hiệu là $\mathbb{R}$.
- Mối quan hệ giữa các tập hợp số đã học: $\mathbb{N} \subset \mathbb{Z} \subset \mathbb{Q} \subset \mathbb{R}$ và $\mathbb{I} \subset \mathbb{R}$. Một số thực hoặc là số hữu tỉ, hoặc là số vô tỉ (không thể đồng thời cả hai).
- <b>Thứ tự trong tập hợp $\mathbb{R}$:</b> Với hai số thực bất kì $a, b$, luôn có $a = b$, $a < b$ hoặc $a > b$. So sánh hai số thực tương tự so sánh hai số thập phân.
- <b>Trục số thực:</b> Mỗi số thực được biểu diễn bởi một điểm trên trục số; ngược lại, mỗi điểm trên trục số đều biểu diễn một số thực. Vì vậy các điểm biểu diễn số thực lấp đầy trục số.
- <b>Số đối:</b> Hai số thực có điểm biểu diễn cách đều gốc $O$ và nằm về hai phía của $O$ gọi là hai số đối nhau. Số đối của $a$ là $-a$; tổng hai số đối nhau bằng $0$: $a + (-a) = 0$.
! <b>Giá trị tuyệt đối của số thực $x$</b>, kí hiệu $\lvert x \rvert$, là <b>khoảng cách</b> từ điểm $x$ đến điểm $0$ trên trục số.
- Công thức xác định giá trị tuyệt đối:
| Trường hợp | Giá trị $\lvert x \rvert$ | Ví dụ |
| $x > 0$ | $\lvert x \rvert = x$ | $\lvert 3{,}5 \rvert = 3{,}5;\quad \lvert \sqrt{2} \rvert = \sqrt{2}$ |
| $x = 0$ | $\lvert x \rvert = 0$ | $\lvert 0 \rvert = 0$ |
| $x < 0$ | $\lvert x \rvert = -x$ | $\lvert -4 \rvert = 4;\quad \lvert -\sqrt{3} \rvert = \sqrt{3}$ |
! Tính chất giá trị tuyệt đối: $\lvert x \rvert \ge 0$ với mọi $x \in \mathbb{R}$; $\quad \lvert -x \rvert = \lvert x \rvert$; $\quad \lvert x \rvert = 0 \iff x = 0$.
- Giải phương trình chứa dấu giá trị tuyệt đối cơ bản: Với $a > 0$, $\lvert x \rvert = a \iff x = a$ hoặc $x = -a$. Nếu $a < 0$ thì không có số thực $x$ nào thoả mãn $\lvert x \rvert = a$.
### 2. Ví dụ minh hoạ
?? Điền kí hiệu $\in$ hoặc $\notin$ thích hợp vào chỗ trống: $-5\ \square\ \mathbb{Q}$; $\ \sqrt{7}\ \square\ \mathbb{Q}$; $\ \sqrt{7}\ \square\ \mathbb{R}$; $\ 0{,}(25)\ \square\ \mathbb{I}$; $\ \sqrt{9}\ \square\ \mathbb{Z}$.
=> $-5 \in \mathbb{Q}$ (mọi số nguyên đều là số hữu tỉ).
=> $\sqrt{7} \notin \mathbb{Q}$ và $\sqrt{7} \in \mathbb{R}$ ($\sqrt{7}$ là số vô tỉ nên thuộc $\mathbb{R}$ nhưng không thuộc $\mathbb{Q}$).
=> $0{,}(25) \notin \mathbb{I}$ (số thập phân vô hạn tuần hoàn là số hữu tỉ, không phải số vô tỉ).
=> $\sqrt{9} = 3 \in \mathbb{Z}$.
?? So sánh: a) $2{,}3(4)$ và $2{,}345$; b) $-1{,}73$ và $-\sqrt{3}$.
=> a) Viết khai triển: $2{,}3(4) = 2{,}3444\ldots$ So sánh từng hàng với $2{,}345$: đến hàng phần nghìn có $4 < 5$.
=> Vậy $2{,}3(4) < 2{,}345$.
=> b) Ta có $\sqrt{3} \approx 1{,}73205\ldots > 1{,}73$.
=> Khi thêm dấu "−" thì đổi chiều bất đẳng thức: $-\sqrt{3} < -1{,}73$, hay $-1{,}73 > -\sqrt{3}$.
?? Tính giá trị biểu thức: $C = \lvert -3{,}5 \rvert + \lvert \sqrt{16} \rvert - \lvert -2 \rvert \cdot \lvert 0{,}5 \rvert$.
=> Tính từng giá trị tuyệt đối: $\lvert -3{,}5 \rvert = 3{,}5$; $\ \lvert \sqrt{16} \rvert = \lvert 4 \rvert = 4$; $\ \lvert -2 \rvert = 2$; $\ \lvert 0{,}5 \rvert = 0{,}5$.
=> $C = 3{,}5 + 4 - 2 \cdot 0{,}5 = 7{,}5 - 1 = 6{,}5$.
?? Tìm số thực $x$, biết: a) $\lvert x \rvert = 2{,}5$; b) $\lvert x - 1 \rvert = \dfrac{3}{2}$; c) $\lvert x + 2 \rvert = -4$.
=> a) $\lvert x \rvert = 2{,}5 \Rightarrow x = 2{,}5$ hoặc $x = -2{,}5$.
=> b) $\lvert x - 1 \rvert = \dfrac{3}{2} \Rightarrow x - 1 = \dfrac{3}{2}$ hoặc $x - 1 = -\dfrac{3}{2}$.
=> Giải hai trường hợp: $x = 1 + \dfrac{3}{2} = \dfrac{5}{2}$ hoặc $x = 1 - \dfrac{3}{2} = -\dfrac{1}{2}$.
=> c) Vì $\lvert x + 2 \rvert \ge 0$ với mọi $x \in \mathbb{R}$, mà $-4 < 0$, nên không có số thực $x$ nào thoả mãn.
### 3. Lỗi hay gặp
x Nhầm $\lvert x \rvert = -x$ là số âm. Khi $x < 0$ thì $-x$ lại là số <b>dương</b> (ví dụ $x = -3 \Rightarrow -x = -(-3) = 3 > 0$).
x Giải $\lvert x \rvert = 2{,}5$ chỉ viết một nghiệm $x = 2{,}5$, bỏ sót $x = -2{,}5$.
x Cho rằng $\sqrt{9}$ là số vô tỉ vì thấy dấu căn. Thực ra $\sqrt{9} = 3$ là số tự nhiên (nên là số hữu tỉ).
### 4. Mẹo nhớ
> Giá trị tuyệt đối là <b>khoảng cách đến gốc $0$</b>, nên không bao giờ âm: $\lvert x \rvert \ge 0$.
> Bỏ dấu giá trị tuyệt đối $\lvert A \rvert = k$ ($k > 0$): luôn tách thành <b>2 trường hợp</b> $A = k$ và $A = -k$.

# Chương III. Góc và đường thẳng song song
## Bài 8. Góc ở vị trí đặc biệt. Tia phân giác của một góc
### 1. Lý thuyết trọng tâm
! <b>Hai góc kề bù:</b> Hai góc có một cạnh chung và hai cạnh còn lại là hai tia đối nhau. Tính chất: hai góc kề bù có tổng số đo bằng $180^\circ$.
- Nếu hai góc $\widehat{xOy}$ và $\widehat{yOz}$ kề bù thì $\widehat{xOy} + \widehat{yOz} = 180^\circ$.
- Mở rộng: Nếu điểm $M$ nằm trong góc $\widehat{xOy}$ thì tia $OM$ nằm giữa hai tia $Ox, Oy$ và $\widehat{xOM} + \widehat{MOy} = \widehat{xOy}$.
- Lưu ý: Hai góc có tổng số đo bằng $180^\circ$ gọi là <b>hai góc bù nhau</b> (không nhất thiết phải kề nhau).
! <b>Hai góc đối đỉnh:</b> Hai góc mà mỗi cạnh của góc này là tia đối của một cạnh của góc kia. Tính chất: <b>hai góc đối đỉnh thì bằng nhau</b>.
- Khi hai đường thẳng $xx'$ và $yy'$ cắt nhau tại $O$, chúng tạo thành $2$ cặp góc đối đỉnh ($\widehat{xOy} = \widehat{x'Oy'}$ và $\widehat{xOy'} = \widehat{x'Oy}$) và $4$ cặp góc kề bù.
! <b>Tia phân giác của một góc:</b> Tia nằm giữa hai cạnh của góc và tạo với hai cạnh ấy hai góc bằng nhau.
- Nếu $Oz$ là tia phân giác của $\widehat{xOy}$ thì: $\widehat{xOz} = \widehat{zOy} = \dfrac{1}{2}\widehat{xOy}$.
- Đường thẳng chứa tia phân giác của một góc gọi là <b>đường phân giác</b> của góc đó.
| Vị trí / Khái niệm | Đặc điểm nhận dạng | Hệ thức góc |
| Hai góc kề bù | Chung một cạnh, hai cạnh kia là hai tia đối nhau | $\widehat{A_1} + \widehat{A_2} = 180^\circ$ |
| Hai góc đối đỉnh | Mỗi cạnh góc này là tia đối một cạnh góc kia | $\widehat{O_1} = \widehat{O_3}$ |
| Tia phân giác $Oz$ của $\widehat{xOy}$ | $Oz$ nằm giữa $Ox, Oy$ và chia đôi góc | $\widehat{xOz} = \widehat{zOy} = \dfrac{1}{2}\widehat{xOy}$ |
### 2. Ví dụ minh hoạ
?? Cho hai góc kề bù $\widehat{xOy}$ và $\widehat{yOz}$. Biết $\widehat{xOy} = 65^\circ$, tính số đo $\widehat{yOz}$.
=> Vì $\widehat{xOy}$ và $\widehat{yOz}$ là hai góc kề bù nên $\widehat{xOy} + \widehat{yOz} = 180^\circ$.
=> Thay $\widehat{xOy} = 65^\circ$: $65^\circ + \widehat{yOz} = 180^\circ$.
=> $\widehat{yOz} = 180^\circ - 65^\circ = 115^\circ$.
?? Hai đường thẳng $AB$ và $CD$ cắt nhau tại $O$ sao cho $\widehat{AOC} = 50^\circ$. Tính số đo các góc còn lại: $\widehat{BOD}$, $\widehat{AOD}$, $\widehat{BOC}$.
=> $\widehat{BOD}$ và $\widehat{AOC}$ là hai góc đối đỉnh nên $\widehat{BOD} = \widehat{AOC} = 50^\circ$.
=> $\widehat{AOD}$ và $\widehat{AOC}$ là hai góc kề bù nên $\widehat{AOD} = 180^\circ - 50^\circ = 130^\circ$.
=> $\widehat{BOC}$ và $\widehat{AOD}$ là hai góc đối đỉnh nên $\widehat{BOC} = \widehat{AOD} = 130^\circ$.
?? Cho $\widehat{xOy} = 110^\circ$. Vẽ tia phân giác $Oz$ của $\widehat{xOy}$. Tính số đo $\widehat{xOz}$ và $\widehat{zOy}$.
=> Vì $Oz$ là tia phân giác của $\widehat{xOy}$ nên $\widehat{xOz} = \widehat{zOy} = \dfrac{1}{2}\widehat{xOy}$.
=> Thay $\widehat{xOy} = 110^\circ$: $\widehat{xOz} = \widehat{zOy} = \dfrac{110^\circ}{2} = 55^\circ$.
?? Cho hai góc kề bù $\widehat{xOy}$ và $\widehat{yOz}$. Gọi $Om$ là tia phân giác của $\widehat{xOy}$, $On$ là tia phân giác của $\widehat{yOz}$. Tính số đo $\widehat{mOn}$.
=> Vì $Om, On$ lần lượt là tia phân giác của $\widehat{xOy}$ và $\widehat{yOz}$ nên $\widehat{mOy} = \dfrac{1}{2}\widehat{xOy}$ và $\widehat{yOn} = \dfrac{1}{2}\widehat{yOz}$.
=> Tia $Oy$ nằm giữa hai tia $Om$ và $On$ nên $\widehat{mOn} = \widehat{mOy} + \widehat{yOn} = \dfrac{1}{2}(\widehat{xOy} + \widehat{yOz})$.
=> Vì $\widehat{xOy} + \widehat{yOz} = 180^\circ$ (kề bù) nên $\widehat{mOn} = \dfrac{1}{2} \cdot 180^\circ = 90^\circ$ (hai tia phân giác của hai góc kề bù luôn vuông góc với nhau).
### 3. Lỗi hay gặp
x Cho rằng hai góc có chung đỉnh và bằng nhau thì đối đỉnh. Sai! Ví dụ hai góc tạo bởi tia phân giác có chung đỉnh và bằng nhau nhưng <b>không</b> đối đỉnh vì cạnh của chúng không phải là tia đối của nhau.
x Khi chứng minh $Oz$ là tia phân giác của $\widehat{xOy}$, chỉ nêu $\widehat{xOz} = \widehat{zOy}$ mà quên điều kiện tia $Oz$ <b>nằm giữa</b> hai tia $Ox, Oy$.
x Nhầm "kề nhau" với "kề bù": hai góc kề nhau chỉ cần chung một cạnh và hai cạnh kia nằm về hai phía, tổng không nhất thiết bằng $180^\circ$.
### 4. Mẹo nhớ
> Hai góc đối đỉnh: tạo thành hình chữ <b>X</b>, luôn bằng nhau. Hai góc kề bù: tạo thành đường thẳng (góc bẹt $180^\circ$).
> Hai tia phân giác của hai góc kề bù luôn tạo thành góc vuông $90^\circ$.

## Bài 9. Hai đường thẳng song song và dấu hiệu nhận biết
### 1. Lý thuyết trọng tâm
- Khi đường thẳng $c$ cắt hai đường thẳng $a$ và $b$ lần lượt tại $A$ và $B$, tại mỗi giao điểm có $4$ góc (tổng cộng $8$ góc), tạo nên các cặp góc ở vị trí đặc biệt:
  - <b>Cặp góc so le trong</b> ($2$ cặp): nằm ở miền trong giữa $a$ và $b$, và nằm về hai phía khác nhau của đường thẳng $c$ (tạo hình chữ <b>Z</b>).
  - <b>Cặp góc đồng vị</b> ($4$ cặp): nằm ở vị trí tương ứng giống nhau đối với mỗi giao điểm $A$ và $B$ (tạo hình chữ <b>F</b>).
- Hai đường thẳng $a$ và $b$ <b>song song</b> với nhau (kí hiệu $a \parallel b$) nếu chúng không có điểm chung.
! <b>Dấu hiệu nhận biết hai đường thẳng song song:</b> Nếu đường thẳng $c$ cắt hai đường thẳng phân biệt $a, b$ và trong các góc tạo thành có:
  - một cặp góc <b>so le trong bằng nhau</b>, HOẶC
  - một cặp góc <b>đồng vị bằng nhau</b>
  thì $a$ và $b$ song song với nhau ($a \parallel b$).
! <b>Nhận xét quan trọng:</b> Hai đường thẳng phân biệt cùng vuông góc với một đường thẳng thứ ba thì chúng song song với nhau: $a \perp c$ và $b \perp c \Rightarrow a \parallel b$ (vì có cặp góc đồng vị cùng bằng $90^\circ$).
- Lưu ý mở rộng: Nếu có một cặp góc <b>trong cùng phía bù nhau</b> (tổng bằng $180^\circ$) thì suy ra được cặp góc so le trong (hoặc đồng vị) bằng nhau, nên cũng suy ra $a \parallel b$.
| Cách chứng minh $a \parallel b$ | Điều kiện cần chỉ ra (khi $c$ cắt $a, b$) |
| Dùng góc so le trong | Có một cặp góc so le trong bằng nhau |
| Dùng góc đồng vị | Có một cặp góc đồng vị bằng nhau |
| Dùng quan hệ vuông góc | $a \perp c$ và $b \perp c$ (cùng vuông góc với đường thẳng thứ ba) |
### 2. Ví dụ minh hoạ
?? Cho đường thẳng $c$ cắt hai đường thẳng $a$ và $b$ tại $A$ và $B$. Biết $\widehat{A_1} = 70^\circ$ và góc đồng vị với nó là $\widehat{B_1} = 70^\circ$. Hỏi $a$ và $b$ có song song không? Vì sao?
=> Đường thẳng $c$ cắt hai đường thẳng $a$ và $b$ tạo thành cặp góc đồng vị $\widehat{A_1}$ và $\widehat{B_1}$.
=> Ta có $\widehat{A_1} = \widehat{B_1} = 70^\circ$.
=> Theo dấu hiệu nhận biết hai đường thẳng song song, suy ra $a \parallel b$.
?? Đường thẳng $c$ cắt $a$ tại $A$ và cắt $b$ tại $B$. Biết $\widehat{A_2} = 115^\circ$ (góc trong phía trái), $\widehat{B_1} = 65^\circ$ (góc trong cùng phía với $\widehat{A_2}$). Chứng tỏ $a \parallel b$.
=> Gọi $\widehat{B_2}$ là góc kề bù với $\widehat{B_1}$ và ở vị trí so le trong với $\widehat{A_2}$.
=> Vì $\widehat{B_1}$ và $\widehat{B_2}$ kề bù nên $\widehat{B_2} = 180^\circ - \widehat{B_1} = 180^\circ - 65^\circ = 115^\circ$.
=> Suy ra $\widehat{A_2} = \widehat{B_2} = 115^\circ$. Mà hai góc này ở vị trí so le trong.
=> Do đó $a \parallel b$.
?? Cho tam giác $ABC$, vẽ tia $Ax$ nằm ngoài tam giác sao cho $\widehat{xAB} = \widehat{ABC}$ (hai góc ở vị trí so le trong đối với đường thẳng $AB$). Hỏi $Ax$ và $BC$ có song song không?
=> Đường thẳng $AB$ cắt hai đường thẳng $Ax$ và $BC$.
=> Hai góc $\widehat{xAB}$ và $\widehat{ABC}$ ở vị trí so le trong và có $\widehat{xAB} = \widehat{ABC}$.
=> Theo dấu hiệu nhận biết hai đường thẳng song song, suy ra $Ax \parallel BC$.
?? Cho hình thang có đáy $AB$ và $CD$, biết cạnh bên $AD$ vuông góc với cả $AB$ và $CD$. Giải thích vì sao $AB \parallel CD$.
=> Ta có $AB \perp AD$ và $CD \perp AD$ (tức là hai đường thẳng $AB$ và $CD$ cùng vuông góc với đường thẳng $AD$).
=> Khi đó cặp góc đồng vị (hoặc so le trong) tạo bởi $AD$ với $AB$ và $CD$ đều bằng $90^\circ$.
=> Vậy $AB \parallel CD$.
### 3. Lỗi hay gặp
x Nhầm vị trí góc so le trong và góc đồng vị khi hình vẽ bị xoay nghiêng. Cần xác định rõ đâu là <b>đường thẳng cắt</b> (cát tuyến) rồi mới xét hai phía của nó.
x Kết luận $a \parallel b$ chỉ vì thấy hai góc bằng nhau mà quên kiểm tra xem chúng có đúng vị trí so le trong hoặc đồng vị hay không.
x Nhầm lẫn: thấy cặp góc trong cùng phía <b>bằng nhau</b> (ví dụ cùng bằng $70^\circ$) liền kết luận $a \parallel b$. Sai! Hai góc trong cùng phía phải <b>bù nhau</b> (tổng bằng $180^\circ$) thì mới suy ra $a \parallel b$.
### 4. Mẹo nhớ
> Nhận dạng nhanh bằng chữ cái: <b>So le trong → chữ Z</b>; <b>Đồng vị → chữ F</b>.
> Muốn chứng minh $a \parallel b$: "tìm 1 cặp so le trong bằng nhau, HOẶC 1 cặp đồng vị bằng nhau, HOẶC cùng vuông góc với đường thứ ba".

## Bài 10. Tiên đề Euclid. Tính chất của hai đường thẳng song song
### 1. Lý thuyết trọng tâm
! <b>Tiên đề Euclid về đường thẳng song song:</b> Qua một điểm ở ngoài một đường thẳng, chỉ có <b>một</b> đường thẳng song song với đường thẳng đó.
- Từ tiên đề Euclid suy ra: Nếu điểm $M$ nằm ngoài đường thẳng $a$ thì đường thẳng $b$ đi qua $M$ và song song với $a$ là <b>duy nhất</b>.
- Hệ quả: Nếu một đường thẳng cắt một trong hai đường thẳng song song thì nó cũng cắt đường thẳng kia.
! <b>Tính chất của hai đường thẳng song song:</b> Nếu một đường thẳng cắt hai đường thẳng song song thì:
  - Hai góc <b>so le trong</b> bằng nhau;
  - Hai góc <b>đồng vị</b> bằng nhau.
- Các nhận xét suy ra trực tiếp từ tính chất trên:
  - Nếu một đường thẳng cắt hai đường thẳng song song thì hai góc <b>trong cùng phía bù nhau</b> (tổng bằng $180^\circ$).
  - Một đường thẳng vuông góc với một trong hai đường thẳng song song thì nó cũng vuông góc với đường thẳng kia: $a \parallel b$ và $c \perp a \Rightarrow c \perp b$.
  - Hai đường thẳng phân biệt cùng song song với một đường thẳng thứ ba thì chúng song song với nhau: $a \parallel c$ và $b \parallel c \Rightarrow a \parallel b$.
- Phân biệt rõ <b>Bài 9 (Dấu hiệu nhận biết)</b> và <b>Bài 10 (Tính chất)</b>:
| Nội dung | Giả thiết (đã biết) | Kết luận (suy ra) |
| Dấu hiệu nhận biết (Bài 9) | Cặp góc so le trong (hoặc đồng vị) bằng nhau | Hai đường thẳng song song ($a \parallel b$) |
| Tính chất (Bài 10) | Hai đường thẳng song song ($a \parallel b$) | Các cặp góc so le trong bằng nhau, đồng vị bằng nhau |
### 2. Ví dụ minh hoạ
?? Cho hai đường thẳng $a \parallel b$. Đường thẳng $c$ cắt $a$ tại $A$ và cắt $b$ tại $B$ sao cho một góc tại $A$ là $\widehat{A_1} = 55^\circ$. Tính số đo góc so le trong $\widehat{B_3}$, góc đồng vị $\widehat{B_1}$ và góc trong cùng phía $\widehat{B_2}$ với $\widehat{A_1}$.
=> Vì $a \parallel b$ nên theo tính chất hai đường thẳng song song:
=> Góc so le trong: $\widehat{B_3} = \widehat{A_1} = 55^\circ$.
=> Góc đồng vị: $\widehat{B_1} = \widehat{A_1} = 55^\circ$.
=> Góc trong cùng phía $\widehat{B_2}$ kề bù với $\widehat{B_1}$ nên $\widehat{B_2} = 180^\circ - 55^\circ = 125^\circ$.
?? Cho hai đường thẳng $a \parallel b$ và đường thẳng $c \perp a$ tại $A$. Hỏi $c$ có vuông góc với $b$ không? Giải thích.
=> Vì $c$ cắt $a$ và $a \parallel b$ nên theo hệ quả tiên đề Euclid, $c$ cũng cắt $b$ tại một điểm $B$.
=> Vì $a \parallel b$ nên cặp góc đồng vị tại $A$ và $B$ bằng nhau.
=> Mà $c \perp a$ nên góc tại $A$ bằng $90^\circ$, suy ra góc đồng vị tại $B$ cũng bằng $90^\circ$.
=> Vậy $c \perp b$.
?? Cho $Ax \parallel By$, $\widehat{xAO} = 40^\circ$, $\widehat{yBO} = 50^\circ$ (điểm $O$ nằm giữa hai đường thẳng $Ax$ và $By$, tạo đường gấp khúc $AOB$). Tính số đo $\widehat{AOB}$.
=> Qua điểm $O$, vẽ tia $Oz \parallel Ax$ (nằm giữa hai tia $OA$ và $OB$).
=> Vì $Oz \parallel Ax$ nên $\widehat{AOz} = \widehat{xAO} = 40^\circ$ (hai góc so le trong).
=> Vì $Oz \parallel Ax$ và $By \parallel Ax$ nên $Oz \parallel By$, suy ra $\widehat{zOB} = \widehat{yBO} = 50^\circ$ (hai góc so le trong).
=> Vậy $\widehat{AOB} = \widehat{AOz} + \widehat{zOB} = 40^\circ + 50^\circ = 90^\circ$.
?? Cho ba điểm $A, B, C$ và đường thẳng $d$ không đi qua $A, B, C$. Biết đường thẳng $AB \parallel d$ và đường thẳng $BC \parallel d$. Chứng tỏ ba điểm $A, B, C$ thẳng hàng.
=> Qua điểm $B$ nằm ngoài đường thẳng $d$, ta có hai đường thẳng $AB$ và $BC$ cùng song song với $d$.
=> Theo tiên đề Euclid, qua điểm $B$ ở ngoài $d$ chỉ có <b>duy nhất một</b> đường thẳng song song với $d$.
=> Do đó đường thẳng $AB$ và đường thẳng $BC$ phải trùng nhau, suy ra ba điểm $A, B, C$ thẳng hàng.
### 3. Lỗi hay gặp
x Dùng tính chất "góc so le trong bằng nhau" khi đề bài <b>chưa cho</b> $a \parallel b$ (ngược lại còn đang yêu cầu chứng minh $a \parallel b$).
x Quên nêu căn cứ "vì $a \parallel b$" khi suy ra hai góc so le trong hoặc đồng vị bằng nhau.
x Trong bài toán đường gấp khúc (Ví dụ 3), quên vẽ đường phụ song song qua đỉnh $O$ nên không liên kết được hai góc ở hai đường song song.
### 4. Mẹo nhớ
> Bài 9 là chiều <b>"Góc bằng nhau → Song song"</b>; Bài 10 là chiều ngược lại <b>"Song song → Góc bằng nhau"</b>.
> Gặp bài toán đường gấp khúc giữa hai đường song song: <b>kẻ thêm đường song song qua đỉnh góc gấp khúc</b> (nhờ tiên đề Euclid) để chia góc thành các góc so le trong!

## Bài 11. Định lí và chứng minh định lí
### 1. Lý thuyết trọng tâm
! <b>Định lí</b> là một khẳng định được suy ra từ những khẳng định đúng đã biết.
- Một định lí thường được phát biểu dưới dạng: <b>"Nếu ... thì ..."</b>.
  - Phần nằm giữa từ "Nếu" và từ "thì" là <b>giả thiết</b> (viết tắt <b>GT</b>): những điều đã cho trước.
  - Phần nằm sau từ "thì" là <b>kết luận</b> (viết tắt <b>KL</b>): điều cần suy ra.
- Đôi khi định lí được phát biểu gọn (không có chữ "Nếu ... thì ..."), khi đó ta cần diễn đạt lại sang dạng "Nếu ... thì ..." để xác định đúng GT và KL. Ví dụ: "Hai góc đối đỉnh thì bằng nhau" $\to$ "Nếu hai góc đối đỉnh thì chúng bằng nhau".
! <b>Chứng minh định lí</b> là dùng lập luận để từ giả thiết và những khẳng định đúng đã biết suy ra kết luận của định lí.
- Quy trình $3$ bước chuẩn khi trình bày chứng minh một định lí hình học:
| Bước | Công việc cần làm | Lưu ý |
| Bước 1 | Vẽ hình minh hoạ | Vẽ đúng giả thiết, tổng quát (tránh vẽ trường hợp đặc biệt nếu đề không cho) |
| Bước 2 | Viết GT và KL bằng kí hiệu | Tách rõ 2 phần GT và KL dựa trên tên điểm, đường thẳng, góc trên hình |
| Bước 3 | Lập luận chứng minh | Mỗi bước suy luận phải có căn cứ rõ ràng (GT, định nghĩa, tính chất, định lí đã biết) |
### 2. Ví dụ minh hoạ
?? Xác định giả thiết và kết luận của định lí: "Nếu một đường thẳng cắt hai đường thẳng song song thì hai góc đồng vị bằng nhau".
=> Giả thiết (GT): Một đường thẳng cắt hai đường thẳng song song.
=> Kết luận (KL): Hai góc đồng vị tạo thành bằng nhau.
?? Phát biểu định lí sau dưới dạng "Nếu ... thì ..." rồi viết GT, KL bằng kí hiệu: "Hai đường thẳng phân biệt cùng vuông góc với một đường thẳng thứ ba thì chúng song song với nhau".
=> Phát biểu: "Nếu hai đường thẳng phân biệt cùng vuông góc với một đường thẳng thứ ba thì chúng song song với nhau".
=> Vẽ hai đường thẳng phân biệt $a, b$ cùng vuông góc với đường thẳng $c$ tại $A$ và $B$.
=> GT: $a, b$ phân biệt; $a \perp c$ tại $A$; $b \perp c$ tại $B$.
=> KL: $a \parallel b$.
?? Chứng minh định lí: "Hai góc đối đỉnh thì bằng nhau".
=> Vẽ hai đường thẳng $xx'$ và $yy'$ cắt nhau tại $O$.
=> GT: $\widehat{O_1}$ và $\widehat{O_3}$ là hai góc đối đỉnh (gọi $\widehat{O_2}$ là góc kề bù với cả $\widehat{O_1}$ và $\widehat{O_3}$).
=> KL: $\widehat{O_1} = \widehat{O_3}$.
=> Chứng minh: Vì $\widehat{O_1}$ và $\widehat{O_2}$ kề bù nên $\widehat{O_1} + \widehat{O_2} = 180^\circ \Rightarrow \widehat{O_1} = 180^\circ - \widehat{O_2}$ (1).
=> Vì $\widehat{O_3}$ và $\widehat{O_2}$ kề bù nên $\widehat{O_3} + \widehat{O_2} = 180^\circ \Rightarrow \widehat{O_3} = 180^\circ - \widehat{O_2}$ (2).
=> Từ (1) và (2) suy ra $\widehat{O_1} = \widehat{O_3}$ (điều phải chứng minh).
?? Chứng minh định lí: "Nếu hai góc cùng bù với một góc thứ ba thì hai góc đó bằng nhau".
=> GT: $\widehat{A} + \widehat{C} = 180^\circ$ và $\widehat{B} + \widehat{C} = 180^\circ$.
=> KL: $\widehat{A} = \widehat{B}$.
=> Chứng minh: Từ $\widehat{A} + \widehat{C} = 180^\circ$ suy ra $\widehat{A} = 180^\circ - \widehat{C}$.
=> Từ $\widehat{B} + \widehat{C} = 180^\circ$ suy ra $\widehat{B} = 180^\circ - \widehat{C}$.
=> Do đó $\widehat{A} = \widehat{B}$ (vì cùng bằng $180^\circ - \widehat{C}$).
### 3. Lỗi hay gặp
x Dùng chính kết luận (hoặc lấy kết quả đo đạc trên hình vẽ) để chứng minh định lí. Đo đạc chỉ giúp dự đoán, <b>không phải</b> là chứng minh toán học.
x Viết GT và KL lẫn lộn nhau, hoặc ghi thiếu điều kiện quan trọng (ví dụ thiếu chữ "phân biệt" trong "hai đường thẳng phân biệt cùng vuông góc với đường thẳng thứ ba").
x Suy luận nhảy bước mà không ghi căn cứ (ví dụ viết $\widehat{A_1} = \widehat{B_1}$ mà không nêu "vì là hai góc đồng vị và $a \parallel b$").
### 4. Mẹo nhớ
> Tìm GT và KL nhanh: đưa câu về dạng <b>"Nếu [GT] thì [KL]"</b>.
> Chứng minh hình học là xây cầu từ <b>GT</b> sang <b>KL</b>: mỗi viên gạch đều phải có lí do "(theo GT)", "(hai góc kề bù)", "(so le trong)"…
`});