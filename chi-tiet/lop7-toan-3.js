(window.DETAIL_SRC = window.DETAIL_SRC || []).push({
  key: '7|Toán',
  order: 3,
  text: String.raw`
# Chương VII. Biểu thức đại số và đa thức một biến
## Bài 24. Biểu thức đại số
### 1. Lý thuyết trọng tâm
- <b>Biểu thức số</b> là biểu thức chỉ gồm các số được nối với nhau bởi dấu các phép tính (cộng, trừ, nhân, chia, nâng lên lũy thừa) và dấu ngoặc. Ví dụ: $3 + 5 \cdot 2$; $\dfrac{4^2 - 1}{3}$.
! <b>Biểu thức đại số</b> là biểu thức ngoài các số, dấu các phép tính và dấu ngoặc còn có các chữ (đại diện cho các số). Những chữ đó gọi là <b>biến số</b> (hay gọi tắt là <b>biến</b>).
- Một biểu thức số cũng được coi là một biểu thức đại số (không chứa biến).
- Quy ước viết gọn trong biểu thức đại số:
- Không viết dấu nhân giữa chữ và số, hoặc giữa chữ và chữ: viết $4x$ thay cho $4 \cdot x$, viết $xy$ thay cho $x \cdot y$.
- Không viết thừa số $1$ và thay $(-1)x$ bằng $-x$: viết $x$ thay cho $1 \cdot x$, viết $-xy$ thay cho $(-1) \cdot xy$.
- Trong biểu thức đại số, ta vẫn dùng dấu ngoặc để chỉ thứ tự thực hiện các phép tính và áp dụng đầy đủ các tính chất giao hoán, kết hợp, phân phối như đối với các số.
! <b>Giá trị của biểu thức đại số:</b> Muốn tính giá trị của một biểu thức đại số tại những giá trị cho trước của các biến, ta thay các giá trị cho trước đó vào biểu thức rồi thực hiện các phép tính.
| Biểu thức đại số | Các biến | Ví dụ tính giá trị |
| $2x + 5$ | $x$ | Tại $x = 3$: $2 \cdot 3 + 5 = 11$ |
| $a^2 - 3b$ | $a,\ b$ | Tại $a = -2,\ b = 1$: $(-2)^2 - 3 \cdot 1 = 1$ |
| $\dfrac{1}{2}(a + b)h$ | $a,\ b,\ h$ | Diện tích hình thang đáy $a, b$, chiều cao $h$ |
### 2. Ví dụ minh hoạ
?? Viết biểu thức đại số biểu thị: a) Tổng của $x$ và bình phương của $y$; b) Chu vi hình chữ nhật có chiều dài $a$ (cm) và chiều rộng $b$ (cm); c) Quãng đường đi được của một ô tô chạy với vận tốc $v$ (km/h) trong thời gian $t$ (giờ).
=> a) Bình phương của $y$ là $y^2$, nên tổng cần tìm là $x + y^2$.
=> b) Chu vi hình chữ nhật bằng 2 lần tổng chiều dài và chiều rộng: $2(a + b)$ (cm).
=> c) Quãng đường bằng vận tốc nhân thời gian: $vt$ (km).
?? Tính giá trị của biểu thức $A = 3x^2 - 5x + 1$ tại $x = -2$.
=> Thay $x = -2$ vào biểu thức $A$, ta được:
=> $A = 3 \cdot (-2)^2 - 5 \cdot (-2) + 1 = 3 \cdot 4 + 10 + 1$.
=> $= 12 + 10 + 1 = 23$.
?? Tính giá trị của biểu thức $B = 2x^2y - 3xy + 4$ tại $x = \dfrac{1}{2}$ và $y = -4$.
=> Thay $x = \dfrac{1}{2}$ và $y = -4$ vào $B$:
=> $B = 2 \cdot \left(\dfrac{1}{2}\right)^2 \cdot (-4) - 3 \cdot \dfrac{1}{2} \cdot (-4) + 4$.
=> $= 2 \cdot \dfrac{1}{4} \cdot (-4) + 6 + 4 = -2 + 6 + 4 = 8$.
?? Một cửa hàng bán táo với giá $35\,000$ đồng/kg và cam với giá $28\,000$ đồng/kg. Viết biểu thức đại số biểu thị tổng số tiền phải trả khi mua $x$ kg táo và $y$ kg cam. Tính số tiền khi mua $2$ kg táo và $3$ kg cam.
=> Số tiền mua $x$ kg táo là $35\,000x$ (đồng); mua $y$ kg cam là $28\,000y$ (đồng).
=> Biểu thức tổng số tiền: $T = 35\,000x + 28\,000y$ (đồng).
=> Tại $x = 2,\ y = 3$: $T = 35\,000 \cdot 2 + 28\,000 \cdot 3 = 70\,000 + 84\,000 = 154\,000$ (đồng).
### 3. Lỗi hay gặp
x Khi thay số âm vào biến có lũy thừa mà quên dấu ngoặc: thay $x = -2$ vào $x^2$ lại viết $-2^2 = -4$. Đúng: $(-2)^2 = 4$.
x Viết $3x$ khi $x = 5$ thành $35$ thay vì $3 \cdot 5 = 15$. Phải khôi phục dấu nhân khi thay số.
x Nhầm "tổng các bình phương" ($x^2 + y^2$) với "bình phương của một tổng" ($(x + y)^2$).
### 4. Mẹo nhớ
> Thay số âm vào biến: <b>luôn bọc trong dấu ngoặc tròn</b> trước khi tính!
> Đọc kĩ cụm từ: "tổng của ... và ..." là phép cộng ở ngoài cùng; "bình phương của ..." là mũ 2 ở ngoài cùng.

## Bài 25. Đa thức một biến
### 1. Lý thuyết trọng tâm
! <b>Đơn thức một biến</b> (gọi tắt là đơn thức) là biểu thức đại số có dạng tích của một số thực với một lũy thừa của biến: $ax^n$ (với $a$ là số thực gọi là <b>hệ số</b>, $n \in \mathbb{N}$ gọi là <b>bậc</b> của đơn thức nếu $a \ne 0$).
- Số thực khác 0 là đơn thức bậc 0 (ví dụ $5 = 5x^0$). Số $0$ cũng là đơn thức nhưng <b>không có bậc</b>.
- Phép toán với đơn thức một biến:
- Cộng, trừ hai đơn thức cùng bậc: $ax^n \pm bx^n = (a \pm b)x^n$.
- Nhân hai đơn thức: $(ax^m)(bx^n) = (ab)x^{m+n}$.
! <b>Đa thức một biến</b> (gọi tắt là đa thức) là tổng của những đơn thức của cùng một biến; mỗi đơn thức trong tổng gọi là một <b>hạng tử</b> của đa thức đó.
- Mỗi đơn thức cũng là một đa thức. Số $0$ gọi là <b>đa thức không</b>.
- Thường kí hiệu đa thức biến $x$ là $P(x),\ Q(x),\ A(x),\ \ldots$
- <b>Đa thức thu gọn</b> là đa thức không chứa hai hạng tử nào cùng bậc. Để thu gọn đa thức, ta nhóm và cộng các hạng tử cùng bậc.
- Thường sắp xếp đa thức thu gọn theo lũy thừa <b>giảm dần</b> (hoặc tăng dần) của biến.
! Với đa thức khác đa thức không đã thu gọn:
- <b>Bậc của đa thức</b> là số mũ lớn nhất của biến trong đa thức đó. Đa thức không thì không có bậc.
- <b>Hệ số cao nhất</b> là hệ số của hạng tử có bậc cao nhất.
- <b>Hệ số tự do</b> là hệ số của hạng tử bậc 0 (hạng tử không chứa biến).
! <b>Nghiệm của đa thức:</b> Nếu tại $x = a$, đa thức $P(x)$ có giá trị bằng $0$, tức $P(a) = 0$, thì ta nói $a$ (hoặc $x = a$) là một <b>nghiệm</b> của đa thức $P(x)$.
| Khái niệm | Ví dụ với $P(x) = -4x^3 + 2x^2 - x + 7$ |
| Bậc của đa thức | $3$ |
| Hệ số cao nhất | $-4$ |
| Hệ số tự do | $7$ |
| Các hạng tử | $-4x^3;\ 2x^2;\ -x;\ 7$ |
### 2. Ví dụ minh hoạ
?? Thu gọn và sắp xếp đa thức $P(x) = 3x^2 - 5x^3 + 2x - x^2 + 4x^3 - 7 + 5x$ theo lũy thừa giảm dần của biến. Tìm bậc, hệ số cao nhất và hệ số tự do của $P(x)$.
=> Nhóm các hạng tử cùng bậc:
=> $P(x) = (-5x^3 + 4x^3) + (3x^2 - x^2) + (2x + 5x) - 7$.
=> $P(x) = -x^3 + 2x^2 + 7x - 7$.
=> Đa thức $P(x)$ có: bậc là $3$, hệ số cao nhất là $-1$, hệ số tự do là $-7$.
?? Tính giá trị của đa thức $Q(x) = 2x^3 - 3x^2 + x - 6$ tại $x = 2$ và $x = -1$. Số nào là nghiệm của $Q(x)$?
=> Tại $x = 2$: $Q(2) = 2 \cdot 2^3 - 3 \cdot 2^2 + 2 - 6 = 16 - 12 + 2 - 6 = 0$.
=> Tại $x = -1$: $Q(-1) = 2 \cdot (-1)^3 - 3 \cdot (-1)^2 + (-1) - 6 = -2 - 3 - 1 - 6 = -12 \ne 0$.
=> Vậy $x = 2$ là nghiệm của $Q(x)$, còn $x = -1$ không phải là nghiệm.
?? Tìm nghiệm của các đa thức: a) $A(x) = 3x - 12$; b) $B(x) = x^2 - 9$; c) $C(x) = x^2 + 4$.
=> a) Cho $A(x) = 0 \Rightarrow 3x - 12 = 0 \Rightarrow 3x = 12 \Rightarrow x = 4$. Nghiệm là $x = 4$.
=> b) Cho $B(x) = 0 \Rightarrow x^2 - 9 = 0 \Rightarrow x^2 = 9 \Rightarrow x = 3$ hoặc $x = -3$. Nghiệm là $x = 3$ và $x = -3$.
=> c) Với mọi số thực $x$, ta luôn có $x^2 \ge 0$ nên $x^2 + 4 \ge 4 > 0$. Vậy $C(x)$ <b>không có nghiệm</b>.
?? Cho đa thức $M(x) = ax^2 + 5x - 6$. Tìm $a$ biết $x = -2$ là một nghiệm của $M(x)$.
=> Vì $x = -2$ là nghiệm của $M(x)$ nên $M(-2) = 0$.
=> $a \cdot (-2)^2 + 5 \cdot (-2) - 6 = 0 \Rightarrow 4a - 10 - 6 = 0 \Rightarrow 4a = 16 \Rightarrow a = 4$.
### 3. Lỗi hay gặp
x Tìm bậc, hệ số cao nhất khi <b>chưa thu gọn</b> đa thức. Ví dụ $2x^3 - 2x^3 + 5x + 1$ có bậc là $1$ (không phải $3$) vì $2x^3 - 2x^3 = 0$.
x Quên dấu trừ đi kèm với hệ số: trong $-x^3 + 2x - 7$, hệ số cao nhất là $-1$ (không phải $1$) và hệ số tự do là $-7$ (không phải $7$).
x Cho rằng số $0$ có bậc $0$. Đúng: số thực <b>khác 0</b> mới có bậc $0$; số $0$ không có bậc.
### 4. Mẹo nhớ
> Trước khi tìm bậc và hệ số: <b>bắt buộc thu gọn</b> đa thức trước!
> Muốn kiểm tra $a$ có là nghiệm của $P(x)$ hay không: thay $x = a$ vào, nếu ra $0$ thì đúng là nghiệm.

## Bài 26. Phép cộng và phép trừ đa thức một biến
### 1. Lý thuyết trọng tâm
! Để cộng (hoặc trừ) hai đa thức một biến $P(x)$ và $Q(x)$, ta có hai cách thực hiện:
- <b>Cách 1 (Cộng, trừ theo hàng ngang):</b>
- Bước 1: Viết tổng $P(x) + Q(x)$ hoặc hiệu $P(x) - Q(x)$ trong dấu ngoặc.
- Bước 2: Bỏ dấu ngoặc (lưu ý: trước ngoặc là dấu "$-$" thì phải <b>đổi dấu</b> tất cả các hạng tử trong ngoặc).
- Bước 3: Nhóm các hạng tử cùng bậc rồi cộng, trừ hệ số của chúng.
- <b>Cách 2 (Cộng, trừ theo cột dọc):</b>
- Bước 1: Thu gọn và sắp xếp cả hai đa thức theo cùng một thứ tự (thường là lũy thừa giảm dần của biến).
- Bước 2: Đặt hai đa thức sao cho các hạng tử cùng bậc thẳng cột với nhau (bậc nào khuyết thì để trống).
- Bước 3: Cộng (hoặc trừ) theo từng cột.
! Phép cộng đa thức cũng có các tính chất:
- Giao hoán: $A(x) + B(x) = B(x) + A(x)$.
- Kết hợp: $[A(x) + B(x)] + C(x) = A(x) + [B(x) + C(x)]$.
- Cộng với đa thức không: $A(x) + 0 = 0 + A(x) = A(x)$.
- <b>Chú ý:</b> Để tìm $M(x)$ biết $M(x) + A(x) = B(x)$, ta tính $M(x) = B(x) - A(x)$. Nếu $A(x) - M(x) = B(x)$ thì $M(x) = A(x) - B(x)$.
### 2. Ví dụ minh hoạ
?? Cho $P(x) = 3x^3 - 2x^2 + 5x - 1$ và $Q(x) = -x^3 + 4x^2 - 5x + 6$. Tính $P(x) + Q(x)$ theo hàng ngang.
=> $P(x) + Q(x) = (3x^3 - 2x^2 + 5x - 1) + (-x^3 + 4x^2 - 5x + 6)$.
=> Bỏ ngoặc và nhóm các hạng tử cùng bậc:
=> $= (3x^3 - x^3) + (-2x^2 + 4x^2) + (5x - 5x) + (-1 + 6)$.
=> $= 2x^3 + 2x^2 + 5$.
?? Với $P(x)$ và $Q(x)$ ở Ví dụ 1, tính $P(x) - Q(x)$.
=> $P(x) - Q(x) = (3x^3 - 2x^2 + 5x - 1) - (-x^3 + 4x^2 - 5x + 6)$.
=> Đổi dấu toàn bộ hạng tử trong ngoặc thứ hai:
=> $= 3x^3 - 2x^2 + 5x - 1 + x^3 - 4x^2 + 5x - 6$.
=> Nhóm cùng bậc: $(3x^3 + x^3) + (-2x^2 - 4x^2) + (5x + 5x) + (-1 - 6) = 4x^3 - 6x^2 + 10x - 7$.
?? Cho $A(x) = 5x^4 - 3x^2 + 2x - 4$ và $B(x) = 2x^4 + x^3 - 3x^2 + 7$. Tính $A(x) - B(x)$ (chú ý các bậc khuyết).
=> $A(x)$ khuyết bậc 3, $B(x)$ khuyết bậc 1.
=> $A(x) - B(x) = (5x^4 - 3x^2 + 2x - 4) - (2x^4 + x^3 - 3x^2 + 7)$.
=> $= 5x^4 - 3x^2 + 2x - 4 - 2x^4 - x^3 + 3x^2 - 7$.
=> $= (5x^4 - 2x^4) - x^3 + (-3x^2 + 3x^2) + 2x + (-4 - 7) = 3x^4 - x^3 + 2x - 11$.
?? Tìm đa thức $M(x)$ biết $M(x) + (2x^2 - 3x + 5) = 5x^2 + x - 1$.
=> $M(x) = (5x^2 + x - 1) - (2x^2 - 3x + 5)$.
=> $= 5x^2 + x - 1 - 2x^2 + 3x - 5 = 3x^2 + 4x - 6$.
### 3. Lỗi hay gặp
x Quên đổi dấu các hạng tử phía sau khi bỏ dấu ngoặc có dấu "$-$" đằng trước. Ví dụ $-(x^2 - 3x + 1)$ viết sai thành $-x^2 - 3x + 1$ (đúng phải là $-x^2 + 3x - 1$).
x Đặt cột dọc không thẳng bậc khi một trong hai đa thức bị khuyết bậc (ví dụ đặt $x^3$ thẳng cột với $x^2$).
x Cộng cả số mũ của biến khi cộng hai hạng tử cùng bậc: $2x^2 + 3x^2 = 5x^4$ là <b>sai</b>; đúng là $5x^2$.
### 4. Mẹo nhớ
> Cộng, trừ đa thức: <b>giữ nguyên phần biến, chỉ cộng trừ hệ số</b> của các hạng tử cùng bậc.
> Trừ đa thức $Q(x)$ chính là cộng với đa thức đối $-Q(x)$ (đổi dấu mọi hạng tử của $Q(x)$).

## Bài 27. Phép nhân đa thức một biến
### 1. Lý thuyết trọng tâm
! <b>Nhân đơn thức với đa thức:</b> Muốn nhân một đơn thức với một đa thức, ta nhân đơn thức với từng hạng tử của đa thức rồi cộng các tích với nhau:
! $A \cdot (B + C) = A \cdot B + A \cdot C$
! <b>Nhân đa thức với đa thức:</b> Muốn nhân một đa thức với một đa thức, ta nhân mỗi hạng tử của đa thức này với từng hạng tử của đa thức kia rồi cộng các tích với nhau:
! $(A + B)(C + D) = AC + AD + BC + BD$
- Nhắc lại quy tắc nhân hai đơn thức: $(ax^m)(bx^n) = (ab)x^{m+n}$ (nhân hệ số với hệ số, cộng số mũ của biến $x$).
- Ngoài cách nhân theo hàng ngang, có thể đặt tính nhân hai đa thức theo cột dọc (sắp xếp theo lũy thừa giảm dần của biến, nhân từng hạng tử của đa thức dưới với đa thức trên, đặt thẳng cột các hạng tử cùng bậc rồi cộng lại).
- Tính chất của phép nhân đa thức:
| Tính chất | Công thức |
| Giao hoán | $A(x) \cdot B(x) = B(x) \cdot A(x)$ |
| Kết hợp | $[A(x) \cdot B(x)] \cdot C(x) = A(x) \cdot [B(x) \cdot C(x)]$ |
| Phân phối với phép cộng | $A(x) \cdot [B(x) + C(x)] = A(x)B(x) + A(x)C(x)$ |
- <b>Nhận xét về bậc:</b> Nếu $A(x)$ bậc $m$ và $B(x)$ bậc $n$ (đều khác đa thức không) thì tích $A(x) \cdot B(x)$ có bậc bằng $m + n$.
### 2. Ví dụ minh hoạ
?? Thực hiện phép nhân đơn thức với đa thức: a) $2x^2(3x^2 - 5x + 4)$; b) $-3x(x^3 - 2x^2 + 6)$.
=> a) $2x^2(3x^2 - 5x + 4) = 2x^2 \cdot 3x^2 + 2x^2 \cdot (-5x) + 2x^2 \cdot 4 = 6x^4 - 10x^3 + 8x^2$.
=> b) $-3x(x^3 - 2x^2 + 6) = (-3x) \cdot x^3 + (-3x) \cdot (-2x^2) + (-3x) \cdot 6 = -3x^4 + 6x^3 - 18x$.
?? Tính tích hai đa thức: $(2x - 3)(x^2 + 4x - 1)$.
=> Nhân từng hạng tử của $(2x - 3)$ với $(x^2 + 4x - 1)$:
=> $= 2x(x^2 + 4x - 1) - 3(x^2 + 4x - 1)$.
=> $= (2x^3 + 8x^2 - 2x) + (-3x^2 - 12x + 3)$.
=> Thu gọn: $= 2x^3 + (8x^2 - 3x^2) + (-2x - 12x) + 3 = 2x^3 + 5x^2 - 14x + 3$.
?? Rút gọn biểu thức: $E = (x - 2)(x + 5) - x(x + 3)$.
=> Khai triển từng tích:
=> $(x - 2)(x + 5) = x^2 + 5x - 2x - 10 = x^2 + 3x - 10$.
=> $x(x + 3) = x^2 + 3x$.
=> Do đó $E = (x^2 + 3x - 10) - (x^2 + 3x) = x^2 + 3x - 10 - x^2 - 3x = -10$.
=> (Giá trị của $E$ không phụ thuộc vào biến $x$.)
?? Tìm $x$, biết: $(2x + 1)(x - 3) - 2x(x - 4) = 9$.
=> Khai triển vế trái: $(2x^2 - 6x + x - 3) - (2x^2 - 8x) = 9$.
=> $2x^2 - 5x - 3 - 2x^2 + 8x = 9$.
=> $3x - 3 = 9 \Rightarrow 3x = 12 \Rightarrow x = 4$.
### 3. Lỗi hay gặp
x Nhân thiếu hạng tử khi nhân đa thức với đa thức: $(x + 2)(x + 3)$ viết sai thành $x^2 + 6$ (quên $3x + 2x$).
x Sai dấu khi có dấu trừ trước tích: $A - (x - 1)(x + 2)$ phải tính tích $(x - 1)(x + 2)$ trong dấu ngoặc trước rồi mới đổi dấu toàn bộ.
x Quên cộng số mũ của biến khi nhân: $2x^2 \cdot 3x = 6x^2$ là sai; đúng là $6x^3$ (vì $x = x^1$).
### 4. Mẹo nhớ
> Đa thức có $m$ hạng tử nhân đa thức có $n$ hạng tử thì trước khi thu gọn phải có đúng $m \cdot n$ tích con — hãy đếm để tránh bỏ sót!
> Trước tích có dấu "$-$": <b>giữ ngoặc</b> khi khai triển, sau đó mới phá ngoặc đổi dấu.

## Bài 28. Phép chia đa thức một biến
### 1. Lý thuyết trọng tâm
! <b>Chia đơn thức cho đơn thức:</b> Cho $a \ne 0,\ b \ne 0$ và $m, n \in \mathbb{N}$ với $m \ge n$:
! $(ax^m) : (bx^n) = \dfrac{a}{b} x^{m-n}$
- <b>Chia đa thức cho đơn thức:</b> Nếu mọi hạng tử của đa thức $A(x)$ đều có bậc lớn hơn hoặc bằng bậc của đơn thức $B(x)$ ($B(x) \ne 0$) thì chia từng hạng tử của $A(x)$ cho $B(x)$ rồi cộng các kết quả.
! <b>Phép chia hai đa thức một biến (chia có dư và chia hết):</b> Với hai đa thức $A(x)$ và $B(x)$ ($B(x) \ne 0$), tồn tại duy nhất hai đa thức $Q(x)$ (thương) và $R(x)$ (dư) sao cho:
! $A(x) = B(x) \cdot Q(x) + R(x)$
- Trong đó $R(x) = 0$ hoặc <b>bậc của $R(x)$ nhỏ hơn bậc của $B(x)$</b>.
- Khi $R(x) = 0$, ta nói $A(x)$ <b>chia hết</b> cho $B(x)$, viết $A(x) : B(x) = Q(x)$.
- <b>Quy trình đặt tính chia $A(x)$ cho $B(x)$:</b>
- Bước 1: Sắp xếp cả $A(x)$ và $B(x)$ theo lũy thừa giảm dần của biến (nếu $A(x)$ khuyết bậc nào thì chừa chỗ trống ở cột đó).
- Bước 2: Chia hạng tử bậc cao nhất của đa thức bị chia cho hạng tử bậc cao nhất của đa thức chia, được hạng tử đầu tiên của thương.
- Bước 3: Nhân hạng tử vừa tìm được với đa thức chia $B(x)$, rồi lấy đa thức bị chia trừ đi tích đó để được dư thứ nhất.
- Bước 4: Lặp lại bước 2 và bước 3 với dư vừa tìm được cho đến khi dư bằng $0$ hoặc có bậc nhỏ hơn bậc của $B(x)$.
### 2. Ví dụ minh hoạ
?? Tính: a) $(12x^5) : (4x^2)$; b) $(6x^4 - 9x^3 + 3x^2) : (3x^2)$.
=> a) $(12x^5) : (4x^2) = (12 : 4) \cdot x^{5-2} = 3x^3$.
=> b) Chia từng hạng tử cho $3x^2$:
=> $(6x^4 : 3x^2) + (-9x^3 : 3x^2) + (3x^2 : 3x^2) = 2x^2 - 3x + 1$.
?? Thực hiện phép chia: $(2x^3 - 5x^2 + 5x - 3) : (2x - 3)$.
=> Lần 1: $2x^3 : (2x) = x^2$. Nhân ngược: $x^2(2x - 3) = 2x^3 - 3x^2$.
=> Trừ: $(2x^3 - 5x^2 + 5x - 3) - (2x^3 - 3x^2) = -2x^2 + 5x - 3$.
=> Lần 2: $(-2x^2) : (2x) = -x$. Nhân ngược: $-x(2x - 3) = -2x^2 + 3x$.
=> Trừ: $(-2x^2 + 5x - 3) - (-2x^2 + 3x) = 2x - 3$.
=> Lần 3: $(2x) : (2x) = 1$. Nhân ngược: $1 \cdot (2x - 3) = 2x - 3$. Trừ được dư $0$.
=> Kết quả: $(2x^3 - 5x^2 + 5x - 3) : (2x - 3) = x^2 - x + 1$ (phép chia hết).
?? Tìm thương $Q(x)$ và đa thức dư $R(x)$ khi chia $A(x) = x^3 - 3x + 5$ cho $B(x) = x - 2$.
=> Chú ý $A(x) = x^3 + 0x^2 - 3x + 5$ (khuyết bậc 2).
=> Lần 1: $x^3 : x = x^2$. Tích $x^2(x - 2) = x^3 - 2x^2$. Dư 1: $(x^3 - 3x + 5) - (x^3 - 2x^2) = 2x^2 - 3x + 5$.
=> Lần 2: $2x^2 : x = 2x$. Tích $2x(x - 2) = 2x^2 - 4x$. Dư 2: $(2x^2 - 3x + 5) - (2x^2 - 4x) = x + 5$.
=> Lần 3: $x : x = 1$. Tích $1(x - 2) = x - 2$. Dư 3: $(x + 5) - (x - 2) = 7$.
=> Bậc của $7$ là $0 < 1$ (bậc của $x - 2$) nên dừng.
=> Vậy $Q(x) = x^2 + 2x + 1$, $R(x) = 7$, tức $x^3 - 3x + 5 = (x - 2)(x^2 + 2x + 1) + 7$.
?? Tìm số thực $a$ để đa thức $P(x) = x^3 - 2x^2 + x + a$ chia hết cho $x - 1$.
=> Thực hiện phép chia $P(x)$ cho $x - 1$:
=> $x^3 - 2x^2 + x + a = x^2(x - 1) - x(x - 1) + a = (x - 1)(x^2 - x) + a$.
=> Đa thức dư là $R(x) = a$.
=> Để $P(x)$ chia hết cho $x - 1$ thì $R(x) = 0$, suy ra $a = 0$.
### 3. Lỗi hay gặp
x Quên chừa chỗ cho hạng tử khuyết bậc khi đặt tính chia, dẫn đến trừ nhầm cột.
x Sai dấu khi thực hiện phép trừ giữa các dòng trong bảng chia (đặc biệt khi trừ một số âm: $-3x - (-4x) = +x$, không phải $-7x$).
x Dừng phép chia khi bậc của đa thức dư vẫn còn <b>bằng</b> bậc của đa thức chia. Bắt buộc bậc dư phải <b>nhỏ hơn hẳn</b> bậc đa thức chia.
### 4. Mẹo nhớ
> Chia xong luôn thử lại nhanh bằng công thức: $B(x) \cdot Q(x) + R(x) = A(x)$.
> Chia đa thức giống hệt chia số tự nhiên: <b>Sắp xếp → Chia đầu cho đầu → Nhân ngược → Trừ → Hạ xuống</b>.

# Chương VIII. Làm quen với biến cố và xác suất của biến cố
## Bài 29. Làm quen với biến cố
### 1. Lý thuyết trọng tâm
- Các hiện tượng, sự kiện xảy ra trong tự nhiên, cuộc sống hay trong một phép thử (như tung đồng xu, gieo xúc xắc, rút thẻ…) được gọi là các <b>biến cố</b>.
- Người ta thường dùng các chữ cái in hoa $A, B, C, \ldots$ để kí hiệu biến cố.
! Có <b>3 loại biến cố</b> cơ bản:
| Loại biến cố | Định nghĩa | Ví dụ (khi gieo 1 con xúc xắc 6 mặt) |
| <b>Biến cố chắc chắn</b> | Biến cố biết trước <b>luôn xảy ra</b> | "Số chấm xuất hiện nhỏ hơn 7" |
| <b>Biến cố không thể</b> | Biến cố biết trước <b>không bao giờ xảy ra</b> | "Số chấm xuất hiện bằng 8" |
| <b>Biến cố ngẫu nhiên</b> | Biến cố <b>không thể biết trước</b> có xảy ra hay không | "Số chấm xuất hiện là số chẵn" |
- Khi thực hiện phép thử, ta có thể liệt kê tất cả các <b>kết quả có thể xảy ra</b>, từ đó xác định biến cố thuộc loại nào và những kết quả nào làm cho biến cố xảy ra (gọi là các <b>kết quả thuận lợi</b> cho biến cố).
### 2. Ví dụ minh hoạ
?? Trong một hộp có $5$ quả bóng màu đỏ được đánh số $1; 2; 3; 4; 5$. Lấy ngẫu nhiên một quả bóng. Xác định mỗi biến cố sau là chắc chắn, không thể hay ngẫu nhiên: a) $A$: "Lấy được quả bóng màu đỏ"; b) $B$: "Lấy được quả bóng màu xanh"; c) $C$: "Lấy được quả bóng ghi số chẵn".
=> a) Trong hộp chỉ có bóng màu đỏ nên kiểu gì cũng lấy được bóng đỏ $\Rightarrow A$ là <b>biến cố chắc chắn</b>.
=> b) Trong hộp không có bóng màu xanh $\Rightarrow B$ là <b>biến cố không thể</b>.
=> c) Quả bóng lấy ra có thể ghi số chẵn ($2; 4$) hoặc lẻ ($1; 3; 5$), không biết trước $\Rightarrow C$ là <b>biến cố ngẫu nhiên</b>.
?? Gieo một con xúc xắc cân đối 6 mặt (ghi số chấm từ 1 đến 6). Xét các biến cố: $M$: "Số chấm xuất hiện là số nguyên tố"; $N$: "Số chấm xuất hiện chia hết cho 7"; $K$: "Số chấm xuất hiện là ước của 60". Phân loại $M, N, K$ và liệt kê kết quả thuận lợi của $M$.
=> Tập các kết quả có thể xảy ra là $\{1; 2; 3; 4; 5; 6\}$.
=> $M$: các số nguyên tố trong tập là $2; 3; 5$ (còn $1; 4; 6$ không phải) $\Rightarrow M$ là <b>biến cố ngẫu nhiên</b>, có 3 kết quả thuận lợi: $2; 3; 5$.
=> $N$: không có số nào từ 1 đến 6 chia hết cho 7 $\Rightarrow N$ là <b>biến cố không thể</b>.
=> $K$: mọi số $1; 2; 3; 4; 5; 6$ đều là ước của $60$ $\Rightarrow K$ là <b>biến cố chắc chắn</b>.
?? Viết ngẫu nhiên một số tự nhiên có hai chữ số. Xét biến cố $E$: "Số viết ra nhỏ hơn 100" và biến cố $F$: "Số viết ra có tổng hai chữ số bằng 19". Phân loại $E$ và $F$.
=> Số tự nhiên có hai chữ số nằm từ $10$ đến $99$, tất cả đều nhỏ hơn $100$ $\Rightarrow E$ là <b>biến cố chắc chắn</b>.
=> Tổng hai chữ số lớn nhất có thể là $9 + 9 = 18 < 19$, nên không có số nào có tổng chữ số bằng $19$ $\Rightarrow F$ là <b>biến cố không thể</b>.
### 3. Lỗi hay gặp
x Nhầm số $1$ là số nguyên tố khi liệt kê kết quả thuận lợi (các số nguyên tố trên xúc xắc chỉ có $2; 3; 5$).
x Cho rằng sự kiện "rất hiếm xảy ra" (như trúng xổ số) là biến cố không thể. Thực tế nó vẫn có thể xảy ra nên là <b>biến cố ngẫu nhiên</b>.
x Không đọc kĩ điều kiện không gian mẫu (ví dụ: lấy bóng có hoàn lại hay không hoàn lại, số có hai chữ số khác nhau hay tuỳ ý).
### 4. Mẹo nhớ
> Chắc chắn = <b>100% xảy ra</b>; Không thể = <b>0% xảy ra</b>; Ngẫu nhiên = <b>có thể xảy ra, có thể không</b>.

## Bài 30. Làm quen với xác suất của biến cố
### 1. Lý thuyết trọng tâm
- Để đánh giá khả năng xảy ra nhiều hay ít của một biến cố $A$, người ta dùng một số gọi là <b>xác suất của biến cố $A$</b>, kí hiệu là $P(A)$.
! Giá trị xác suất của mọi biến cố $A$ luôn thoả mãn: $0 \le P(A) \le 1$.
! - Xác suất của <b>biến cố chắc chắn</b> bằng $1$.
! - Xác suất của <b>biến cố không thể</b> bằng $0$.
- Biến cố có khả năng xảy ra càng cao thì xác suất càng gần $1$; khả năng xảy ra càng thấp thì xác suất càng gần $0$.
! <b>Xác suất trong trò chơi có các kết quả đồng khả năng:</b> Khi tất cả các kết quả của một phép thử có khả năng xảy ra như nhau (đồng khả năng), nếu có $n$ kết quả có thể xảy ra và có $k$ kết quả thuận lợi cho biến cố $A$ thì xác suất của biến cố $A$ là:
! $P(A) = \dfrac{k}{n}$
- <b>Chú ý:</b> Nếu phép thử chỉ có $n$ kết quả đồng khả năng và $A$ là biến cố "xảy ra một kết quả cụ thể nào đó" thì $P(A) = \dfrac{1}{n}$.
| Đặc điểm | Công thức / Giá trị |
| Tổng số kết quả đồng khả năng | $n$ |
| Số kết quả thuận lợi cho biến cố $A$ | $k$ ($0 \le k \le n$) |
| Xác suất của biến cố $A$ | $P(A) = \dfrac{k}{n}$ |
| Biến cố không thể / Biến cố chắc chắn | $P = 0$ / $P = 1$ |
### 2. Ví dụ minh hoạ
?? Gieo một con xúc xắc cân đối và đồng chất 6 mặt. Tính xác suất của các biến cố: a) $A$: "Xuất hiện mặt 4 chấm"; b) $B$: "Xuất hiện mặt có số chấm lẻ"; c) $C$: "Xuất hiện mặt có số chấm chia hết cho 3".
=> Có $n = 6$ kết quả đồng khả năng: $1; 2; 3; 4; 5; 6$.
=> a) Biến cố $A$ có $1$ kết quả thuận lợi (mặt 4) $\Rightarrow P(A) = \dfrac{1}{6}$.
=> b) Biến cố $B$ có $3$ kết quả thuận lợi ($1; 3; 5$) $\Rightarrow P(B) = \dfrac{3}{6} = \dfrac{1}{2}$.
=> c) Biến cố $C$ có $2$ kết quả thuận lợi ($3; 6$) $\Rightarrow P(C) = \dfrac{2}{6} = \dfrac{1}{3}$.
?? Một hộp có $12$ chiếc thẻ cùng loại, mỗi thẻ ghi một trong các số $1; 2; 3; \ldots; 12$ (hai thẻ khác nhau ghi hai số khác nhau). Rút ngẫu nhiên một thẻ. Tính xác suất của biến cố $M$: "Số ghi trên thẻ là số chia hết cho 4" và $N$: "Số ghi trên thẻ là số có hai chữ số".
=> Tổng số kết quả đồng khả năng là $n = 12$.
=> Các số chia hết cho $4$ từ $1$ đến $12$ là $4; 8; 12$ (có $3$ số) $\Rightarrow P(M) = \dfrac{3}{12} = \dfrac{1}{4}$.
=> Các số có hai chữ số từ $1$ đến $12$ là $10; 11; 12$ (có $3$ số) $\Rightarrow P(N) = \dfrac{3}{12} = \dfrac{1}{4}$.
?? Một đội văn nghệ có $4$ học sinh nam và $6$ học sinh nữ. Chọn ngẫu nhiên một bạn để hát đơn ca. Tính xác suất để chọn được một bạn nữ.
=> Tổng số học sinh trong đội là $4 + 6 = 10$ (nên có $10$ kết quả đồng khả năng).
=> Số kết quả thuận lợi để chọn được bạn nữ là $6$.
=> Xác suất cần tìm là $P = \dfrac{6}{10} = \dfrac{3}{5}$ (hoặc $0{,}6$).
?? Quay một tấm bìa hình tròn chia thành $8$ hình quạt bằng nhau, ghi các số $1; 2; 3; 4; 5; 6; 7; 8$. Tính xác suất để mũi tên chỉ vào: a) Số lớn hơn 8; b) Số là ước của 8.
=> Có $8$ kết quả đồng khả năng.
=> a) Không có số nào lớn hơn $8$ (biến cố không thể) $\Rightarrow P = 0$.
=> b) Các ước của $8$ trong các số từ $1$ đến $8$ là $1; 2; 4; 8$ (có $4$ số) $\Rightarrow P = \dfrac{4}{8} = \dfrac{1}{2}$.
### 3. Lỗi hay gặp
x Tính ra xác suất lớn hơn $1$ hoặc nhỏ hơn $0$ (do chia ngược $\dfrac{n}{k}$ thay vì $\dfrac{k}{n}$). Luôn kiểm tra $0 \le P(A) \le 1$.
x Áp dụng công thức $P(A) = \dfrac{k}{n}$ khi các kết quả <b>không đồng khả năng</b> (ví dụ các hình quạt trên vòng quay có diện tích không bằng nhau).
x Đếm thiếu hoặc đếm trùng kết quả thuận lợi (như quên số $1$ là ước của mọi số tự nhiên).
### 4. Mẹo nhớ
> Xác suất = <b>Số kết quả thuận lợi chia cho Tổng số kết quả đồng khả năng</b> ($P = \dfrac{k}{n}$).
> Rút gọn phân số kết quả tối giản và kiểm tra chắc chắn phân số nằm trong đoạn từ $0$ đến $1$.

# Chương IX. Quan hệ giữa các yếu tố trong một tam giác
## Bài 31. Quan hệ giữa góc và cạnh đối diện trong một tam giác
### 1. Lý thuyết trọng tâm
- Trong một tam giác $ABC$, cạnh $BC$ gọi là <b>cạnh đối diện</b> với góc $A$; góc $A$ gọi là <b>góc đối diện</b> với cạnh $BC$ (tương tự cho các đỉnh và cạnh còn lại).
! <b>Định lí 1 (Góc đối diện với cạnh lớn hơn):</b> Trong một tam giác, góc đối diện với cạnh lớn hơn là góc lớn hơn.
- Trong $\triangle ABC$: nếu $AC > AB$ thì $\widehat{B} > \widehat{C}$.
! <b>Định lí 2 (Cạnh đối diện với góc lớn hơn):</b> Trong một tam giác, cạnh đối diện với góc lớn hơn là cạnh lớn hơn.
- Trong $\triangle ABC$: nếu $\widehat{B} > \widehat{C}$ thì $AC > AB$.
- <b>Hệ quả quan trọng:</b>
- Trong một tam giác, hai cạnh bằng nhau khi và chỉ khi hai góc đối diện bằng nhau (tính chất tam giác cân).
! Trong tam giác vuông, <b>cạnh huyền là cạnh lớn nhất</b> (vì đối diện với góc vuông $90^\circ$ là góc lớn nhất).
! Trong tam giác tù, <b>cạnh đối diện với góc tù là cạnh lớn nhất</b>.
| Quan hệ cạnh trong $\triangle ABC$ | Quan hệ góc đối diện |
| $BC > AC > AB$ | $\widehat{A} > \widehat{B} > \widehat{C}$ |
| $AB = AC$ | $\widehat{C} = \widehat{B}$ |
| $\widehat{A} \ge 90^\circ$ | $BC$ là cạnh lớn nhất |
### 2. Ví dụ minh hoạ
?? Cho $\triangle ABC$ có $AB = 4\text{ cm},\ BC = 6\text{ cm},\ CA = 5\text{ cm}$. So sánh các góc của $\triangle ABC$.
=> Ta có $AB < CA < BC$ (vì $4 < 5 < 6$).
=> Góc đối diện với các cạnh $AB,\ CA,\ BC$ lần lượt là $\widehat{C},\ \widehat{B},\ \widehat{A}$.
=> Theo định lí về góc đối diện với cạnh lớn hơn, ta suy ra $\widehat{C} < \widehat{B} < \widehat{A}$.
?? Cho $\triangle MNP$ có $\widehat{M} = 55^\circ,\ \widehat{N} = 75^\circ$. So sánh các cạnh của $\triangle MNP$.
=> Áp dụng định lí tổng ba góc trong một tam giác: $\widehat{P} = 180^\circ - (\widehat{M} + \widehat{N}) = 180^\circ - (55^\circ + 75^\circ) = 50^\circ$.
=> So sánh các góc: $\widehat{P} < \widehat{M} < \widehat{N}$ (vì $50^\circ < 55^\circ < 75^\circ$).
=> Suy ra thứ tự các cạnh đối diện: $MN < NP < MP$.
?? Cho $\triangle ABC$ cân tại $A$ có $\widehat{A} = 100^\circ$. So sánh cạnh $BC$ và cạnh $AB$.
=> Trong $\triangle ABC$, $\widehat{A} = 100^\circ > 90^\circ$ là góc tù, nên $\widehat{A}$ là góc lớn nhất của tam giác.
=> Do đó cạnh đối diện với góc $A$ là cạnh lớn nhất, tức $BC > AB$.
=> (Hoặc tính trực tiếp $\widehat{B} = \widehat{C} = \dfrac{180^\circ - 100^\circ}{2} = 40^\circ < 100^\circ \Rightarrow AB < BC$.)
?? Cho $\triangle ABC$ vuông tại $A$. Lấy điểm $D$ nằm giữa $A$ và $C$. Chứng minh rằng $BD < BC$.
=> Xét $\triangle ABD$ vuông tại $A$, ta có $\widehat{ADB} < 90^\circ$ (vì góc nhọn trong tam giác vuông).
=> Mà $\widehat{ADB} + \widehat{BDC} = 180^\circ$ (hai góc kề bù), suy ra $\widehat{BDC} > 90^\circ$ (góc tù).
=> Trong $\triangle BDC$, góc $\widehat{BDC}$ là góc tù nên cạnh đối diện với nó là $BC$ là cạnh lớn nhất.
=> Vậy $BD < BC$.
### 3. Lỗi hay gặp
x Xác định nhầm cạnh đối diện và góc đối diện (ví dụ trong $\triangle ABC$, góc đối diện với cạnh $AB$ là góc $\widehat{C}$, không phải $\widehat{A}$ hay $\widehat{B}$).
x Quên tính góc thứ ba trước khi so sánh ba cạnh của tam giác khi đề chỉ cho 2 góc.
x Áp dụng định lí cho hai cạnh và hai góc nằm ở <b>hai tam giác khác nhau</b>. Định lí chỉ đúng trong <b>cùng một tam giác</b>!
### 4. Mẹo nhớ
> Tên cạnh và tên góc đối diện <b>không trùng chữ cái</b>: trong $\triangle ABC$, cạnh $AB$ đối diện góc $C$, cạnh $BC$ đối diện góc $A$, cạnh $CA$ đối diện góc $B$.
> "Góc càng mở rộng → cạnh đối diện càng dài".

## Bài 32. Quan hệ giữa đường vuông góc và đường xiên
### 1. Lý thuyết trọng tâm
- Cho điểm $A$ không nằm trên đường thẳng $d$. Kẻ đường thẳng qua $A$ vuông góc với $d$ tại $H$, lấy điểm $B \in d$ ($B \ne H$):
- Đoạn thẳng $AH$ gọi là <b>đoạn vuông góc</b> (hay <b>đường vuông góc</b>) kẻ từ $A$ đến $d$. Điểm $H$ gọi là <b>chân đường vuông góc</b> (hoặc hình chiếu của $A$ trên $d$).
- Đoạn thẳng $AB$ gọi là <b>đường xiên</b> kẻ từ $A$ đến $d$.
- <b>Khoảng cách từ điểm $A$ đến đường thẳng $d$</b> chính là độ dài đoạn vuông góc $AH$.
! <b>Định lí (Quan hệ giữa đường vuông góc và đường xiên):</b> Trong các đường xiên và đường vuông góc kẻ từ một điểm nằm ngoài một đường thẳng đến đường thẳng đó thì <b>đường vuông góc là đường ngắn nhất</b>.
- Tức là với $AH \perp d$ tại $H$ và $B \in d\ (B \ne H)$, ta luôn có $AH < AB$.
- <b>Chứng minh nhanh:</b> $\triangle AHB$ vuông tại $H$ nên cạnh huyền $AB$ lớn hơn cạnh góc vuông $AH$, suy ra $AH < AB$.
- <b>Nhận xét mở rộng (so sánh hai đường xiên):</b> Nếu $B, C$ nằm cùng phía đối với $H$ trên $d$ và $HB < HC$ thì $AB < AC$ (chân đường xiên càng xa chân đường vuông góc thì đường xiên càng dài).
### 2. Ví dụ minh hoạ
?? Cho $\triangle ABC$ vuông tại $A$, trên cạnh $AC$ lấy điểm $M$ khác $A$. So sánh $AB$ và $BM$.
=> Xét điểm $B$ nằm ngoài đường thẳng $AC$: $BA \perp AC$ tại $A$ nên $BA$ là đường vuông góc, còn $BM$ là đường xiên kẻ từ $B$ đến đường thẳng $AC$.
=> Theo quan hệ giữa đường vuông góc và đường xiên, ta có $AB < BM$.
?? Từ nhà ở vị trí $A$, bạn An muốn đi ra con đường thẳng $d$ để bắt xe buýt. Có 3 điểm dừng trên $d$ là $H, B, C$ sao cho $AH \perp d$ tại $H$ và $AH = 120\text{ m},\ AB = 150\text{ m},\ AC = 135\text{ m}$. Bạn An nên ra điểm nào để quãng đường ngắn nhất? Khoảng cách từ nhà An đến con đường $d$ là bao nhiêu?
=> Vì $AH \perp d$ nên $AH$ là đường vuông góc ngắn nhất từ $A$ đến $d$ ($120\text{ m} < 135\text{ m} < 150\text{ m}$).
=> Bạn An nên đi ra điểm $H$. Khoảng cách từ nhà An đến con đường $d$ là $AH = 120\text{ m}$.
?? Cho $\triangle ABC$ nhọn, kẻ đường cao $AH$ ($H \in BC$). Chứng minh rằng $AH < \dfrac{AB + AC}{2}$.
=> Xét đường vuông góc $AH$ và hai đường xiên $AB, AC$ kẻ từ $A$ đến đường thẳng $BC$:
=> Ta có $AH < AB$ và $AH < AC$.
=> Cộng vế theo vế: $2AH < AB + AC \Rightarrow AH < \dfrac{AB + AC}{2}$.
?? Cho $\triangle ABC$ có đường cao $AH$ và $BD$ (với $H \in BC,\ D \in AC$). Chứng minh rằng $AH + BD < AB + BC$ (biết $\triangle ABC$ không vuông tại $A$ và $B$).
=> Từ $A$ kẻ đường vuông góc $AH$ và đường xiên $AB$ đến đường thẳng $BC$ nên $AH < AB$.
=> Từ $B$ kẻ đường vuông góc $BD$ và đường xiên $BC$ đến đường thẳng $AC$ nên $BD < BC$.
=> Cộng vế theo vế, ta được $AH + BD < AB + BC$.
### 3. Lỗi hay gặp
x Nhầm khoảng cách từ một điểm đến một đường thẳng là độ dài một đường xiên bất kì. Khoảng cách <b>bắt buộc phải là độ dài đoạn vuông góc</b>.
x Không kiểm tra điều kiện vuông góc trước khi khẳng định $AH < AB$.
### 4. Mẹo nhớ
> "Đường thẳng ngắn nhất từ một điểm đến một bờ tường là đi <b>vuông góc</b> thẳng vào tường".
> Muốn chứng minh $a < b$ trong bài có đường cao: hãy coi $a$ là đường vuông góc, $b$ là đường xiên!

## Bài 33. Quan hệ giữa ba cạnh của một tam giác
### 1. Lý thuyết trọng tâm
! <b>Định lí (Bất đẳng thức tam giác):</b> Trong một tam giác, độ dài của một cạnh bất kì luôn <b>nhỏ hơn tổng</b> độ dài hai cạnh còn lại và <b>lớn hơn hiệu</b> độ dài hai cạnh còn lại.
- Với $\triangle ABC$ có độ dài ba cạnh là $a = BC,\ b = CA,\ c = AB$:
! $b - c < a < b + c$ (tương tự với $b$ và $c$; hoặc viết đầy đủ $|b - c| < a < b + c$).
- Cụ thể hơn:
- Tổng hai cạnh lớn hơn cạnh thứ ba: $AB + AC > BC$, $AB + BC > AC$, $AC + BC > AB$.
- Hiệu hai cạnh nhỏ hơn cạnh thứ ba: $AB - AC < BC$ (khi $AB \ge AC$).
! <b>Điều kiện để 3 đoạn thẳng tạo thành một tam giác:</b> Để kiểm tra ba độ dài dương $a, b, c$ có là độ dài ba cạnh của một tam giác hay không, ta chỉ cần so sánh <b>cạnh lớn nhất</b> với <b>tổng hai cạnh còn lại</b>: nếu cạnh lớn nhất nhỏ hơn tổng hai cạnh kia thì ba đoạn thẳng đó lập thành một tam giác.
| Bộ 3 độ dài | Kiểm tra cạnh lớn nhất với tổng 2 cạnh kia | Kết luận |
| $3\text{ cm},\ 4\text{ cm},\ 5\text{ cm}$ | $5 < 3 + 4$ (đúng) | Lập thành tam giác |
| $2\text{ cm},\ 3\text{ cm},\ 5\text{ cm}$ | $5 = 2 + 3$ (không nhỏ hơn) | Không lập thành tam giác |
| $2\text{ cm},\ 4\text{ cm},\ 7\text{ cm}$ | $7 > 2 + 4$ (sai) | Không lập thành tam giác |
### 2. Ví dụ minh hoạ
?? Bộ ba độ dài nào sau đây có thể là độ dài ba cạnh của một tam giác? a) $5\text{ cm},\ 7\text{ cm},\ 10\text{ cm}$; b) $4\text{ cm},\ 6\text{ cm},\ 11\text{ cm}$; c) $6\text{ cm},\ 6\text{ cm},\ 12\text{ cm}$.
=> a) Cạnh lớn nhất là $10$. Vì $10 < 5 + 7 = 12$ nên bộ ba này <b>có thể</b> là độ dài ba cạnh của một tam giác.
=> b) Cạnh lớn nhất là $11$. Vì $11 > 4 + 6 = 10$ nên <b>không thể</b> lập thành tam giác.
=> c) Cạnh lớn nhất là $12$. Vì $12 = 6 + 6$ (không nhỏ hơn) nên <b>không thể</b> lập thành tam giác.
?? Cho $\triangle ABC$ có $AB = 3\text{ cm},\ BC = 8\text{ cm}$. Tìm độ dài cạnh $AC$, biết độ dài $AC$ (tính bằng cm) là một số nguyên chẵn.
=> Áp dụng bất đẳng thức tam giác cho $\triangle ABC$:
=> $BC - AB < AC < BC + AB \Rightarrow 8 - 3 < AC < 8 + 3 \Rightarrow 5 < AC < 11$.
=> Vì $AC$ là số nguyên chẵn nên $AC \in \{6; 8; 10\}$.
=> Vậy độ dài cạnh $AC$ có thể là $6\text{ cm}$, $8\text{ cm}$ hoặc $10\text{ cm}$.
?? Tìm chu vi của một tam giác cân biết độ dài hai cạnh của nó là $3\text{ cm}$ và $7\text{ cm}$.
=> Tam giác cân có hai cạnh bằng nhau nên cạnh thứ ba chỉ có thể bằng $3\text{ cm}$ hoặc $7\text{ cm}$.
=> Trường hợp 1: Ba cạnh là $3; 3; 7$. Vì $3 + 3 = 6 < 7$ (vi phạm bất đẳng thức tam giác) $\Rightarrow$ Loại.
=> Trường hợp 2: Ba cạnh là $7; 7; 3$. Vì $7 < 7 + 3 = 10$ (thoả mãn) $\Rightarrow$ Nhận.
=> Chu vi tam giác cân là $7 + 7 + 3 = 17\text{ (cm)}$.
?? Cho điểm $M$ nằm bên trong $\triangle ABC$. Chứng minh rằng $MB + MC < AB + AC$.
=> Kéo dài tia $BM$ cắt cạnh $AC$ tại $D$.
=> Trong $\triangle MDC$, ta có $MC < MD + DC$, suy ra $MB + MC < MB + MD + DC = BD + DC$.
=> Trong $\triangle ABD$, ta có $BD < AB + AD$, suy ra $BD + DC < AB + AD + DC = AB + AC$.
=> Từ hai bất đẳng thức trên, suy ra $MB + MC < AB + AC$ (điều phải chứng minh).
### 3. Lỗi hay gặp
x Cho rằng bộ ba có tổng hai cạnh <b>bằng</b> cạnh thứ ba (như $3; 4; 7$) tạo thành tam giác. Khi $a + b = c$, ba điểm thẳng hàng nên không tạo thành tam giác.
x Quên kiểm tra điều kiện bất đẳng thức tam giác khi giải bài toán tìm cạnh của tam giác cân (dẫn đến nhận cả trường hợp không tồn tại như $3; 3; 7$).
x Chỉ kiểm tra $a < b + c$ với cạnh nhỏ thay vì kiểm tra với <b>cạnh lớn nhất</b>.
### 4. Mẹo nhớ
> "Hiệu hai cạnh $<$ Cạnh thứ ba $<$ Tổng hai cạnh".
> Kiểm tra nhanh 3 đoạn có lập thành tam giác không: <b>lấy hai đoạn ngắn nhất cộng lại, phải lớn hơn hẳn đoạn dài nhất</b>!

## Bài 34. Sự đồng quy của ba đường trung tuyến, ba đường phân giác trong một tam giác
### 1. Lý thuyết trọng tâm
- <b>Đường trung tuyến của tam giác:</b> là đoạn thẳng nối một đỉnh với trung điểm của cạnh đối diện. Mỗi tam giác có 3 đường trung tuyến.
! <b>Định lí 1 (Sự đồng quy của ba đường trung tuyến):</b> Ba đường trung tuyến của một tam giác cùng đi qua một điểm (đồng quy tại một điểm). Điểm đó gọi là <b>trọng tâm</b> của tam giác.
! <b>Tính chất trọng tâm:</b> Trọng tâm của một tam giác cách mỗi đỉnh một khoảng bằng $\dfrac{2}{3}$ độ dài đường trung tuyến đi qua đỉnh ấy.
- Nếu $\triangle ABC$ có 3 đường trung tuyến $AM, BN, CP$ đồng quy tại trọng tâm $G$ thì:
! $\dfrac{GA}{AM} = \dfrac{GB}{BN} = \dfrac{GC}{CP} = \dfrac{2}{3}$
- Suy ra: $GM = \dfrac{1}{3}AM = \dfrac{1}{2}GA$ (tương tự cho $GN, GP$).
- <b>Đường phân giác của tam giác:</b> Trong $\triangle ABC$, tia phân giác của góc $A$ cắt cạnh $BC$ tại $D$ thì đoạn thẳng $AD$ gọi là đường phân giác (xuất phát từ đỉnh $A$) của $\triangle ABC$. Mỗi tam giác có 3 đường phân giác.
! <b>Định lí 2 (Sự đồng quy của ba đường phân giác):</b> Ba đường phân giác của một tam giác cùng đi qua một điểm. Điểm này <b>cách đều ba cạnh</b> của tam giác đó.
- Giao điểm $I$ của ba đường phân giác gọi là <b>tâm đường tròn nội tiếp</b> tam giác (luôn nằm bên trong tam giác). Nếu kẻ $ID \perp BC,\ IE \perp CA,\ IF \perp AB$ thì $ID = IE = IF$.
| Đường trong tam giác | Giao điểm đồng quy | Tính chất đặc trưng |
| Ba đường trung tuyến | <b>Trọng tâm $G$</b> | $GA = \dfrac{2}{3}AM$, $GM = \dfrac{1}{3}AM$, $GA = 2GM$ |
| Ba đường phân giác | <b>Tâm nội tiếp $I$</b> | Cách đều 3 cạnh ($ID = IE = IF$) |
### 2. Ví dụ minh hoạ
?? Cho $\triangle ABC$ có đường trung tuyến $AM = 12\text{ cm}$ và $G$ là trọng tâm. Tính độ dài các đoạn thẳng $GA$ và $GM$.
=> Vì $G$ là trọng tâm $\triangle ABC$ và $AM$ là đường trung tuyến nên:
=> $GA = \dfrac{2}{3}AM = \dfrac{2}{3} \cdot 12 = 8\text{ (cm)}$.
=> $GM = AM - GA = 12 - 8 = 4\text{ (cm)}$ (hoặc $GM = \dfrac{1}{3}AM = 4\text{ cm}$).
?? Cho $\triangle ABC$ có trọng tâm $G$, đường trung tuyến $BN$. Biết $GN = 3{,}5\text{ cm}$, tính độ dài $GB$ và $BN$.
=> Theo tính chất trọng tâm, ta có $GB = 2GN$ và $BN = 3GN$.
=> Do đó $GB = 2 \cdot 3{,}5 = 7\text{ (cm)}$ và $BN = 3 \cdot 3{,}5 = 10{,}5\text{ (cm)}$.
?? Cho $\triangle ABC$ cân tại $A$ có $AB = AC$. Chứng minh rằng hai đường trung tuyến $BM$ và $CN$ bằng nhau và $GB = GC$ (với $G$ là trọng tâm).
=> Vì $M, N$ lần lượt là trung điểm của $AC, AB$ và $AB = AC$ nên $AN = AM = BN = CM$.
=> Xét $\triangle BMC$ và $\triangle CNB$: $BC$ chung, $\widehat{MCB} = \widehat{NBC}$ (vì $\triangle ABC$ cân tại $A$), $CM = BN$.
=> Suy ra $\triangle BMC = \triangle CNB$ (c.g.c) $\Rightarrow BM = CN$.
=> Vì $G$ là trọng tâm nên $GB = \dfrac{2}{3}BM$ và $GC = \dfrac{2}{3}CN$. Do $BM = CN$ nên $GB = GC$.
?? Cho $\triangle ABC$ có $\widehat{A} = 70^\circ$. Hai đường phân giác của góc $B$ và góc $C$ cắt nhau tại $I$. Tính số đo $\widehat{BIC}$ và $\widehat{BAI}$.
=> Trong $\triangle ABC$: $\widehat{B} + \widehat{C} = 180^\circ - \widehat{A} = 180^\circ - 70^\circ = 110^\circ$.
=> Vì $BI, CI$ là phân giác góc $B, C$ nên $\widehat{IBC} + \widehat{ICB} = \dfrac{\widehat{B} + \widehat{C}}{2} = \dfrac{110^\circ}{2} = 55^\circ$.
=> Trong $\triangle IBC$: $\widehat{BIC} = 180^\circ - (\widehat{IBC} + \widehat{ICB}) = 180^\circ - 55^\circ = 125^\circ$.
=> Vì ba đường phân giác đồng quy tại $I$ nên $AI$ là tia phân giác góc $A \Rightarrow \widehat{BAI} = \dfrac{70^\circ}{2} = 35^\circ$.
### 3. Lỗi hay gặp
x Nhầm tỉ số trọng tâm: viết $GA = \dfrac{1}{3}AM$ và $GM = \dfrac{2}{3}AM$. Đúng phải là đoạn <b>từ đỉnh đến trọng tâm dài gấp đôi</b> đoạn từ trọng tâm đến trung điểm ($GA = 2GM$).
x Nhầm giao điểm ba đường phân giác "cách đều 3 đỉnh" thay vì "cách đều 3 cạnh".
x Khi chứng minh $G$ là trọng tâm, quên điều kiện phải có <b>hai đường trung tuyến</b> cắt nhau (hoặc một điểm nằm trên trung tuyến chia theo tỉ lệ $2:1$ từ đỉnh).
### 4. Mẹo nhớ
> Trọng tâm $G$: "<b>Từ đỉnh xuống 2 phần, từ trung điểm lên 1 phần</b>" ($GA : GM : AM = 2 : 1 : 3$).
> "Phân giác – cách đều 3 <b>cạnh</b>" (vì mọi điểm trên tia phân giác của một góc đều cách đều hai cạnh của góc đó).

## Bài 35. Sự đồng quy của ba đường trung trực, ba đường cao trong một tam giác
### 1. Lý thuyết trọng tâm
- <b>Đường trung trực của tam giác:</b> là đường trung trực của mỗi cạnh của tam giác đó (đi qua trung điểm và vuông góc với cạnh ấy). Mỗi tam giác có 3 đường trung trực.
! <b>Định lí 1 (Sự đồng quy của ba đường trung trực):</b> Ba đường trung trực của một tam giác cùng đi qua một điểm. Điểm này <b>cách đều ba đỉnh</b> của tam giác đó.
- Giao điểm $O$ của ba đường trung trực gọi là <b>tâm đường tròn ngoại tiếp</b> tam giác: $OA = OB = OC$.
- Vị trí của $O$: nằm <b>trong</b> tam giác nhọn, là <b>trung điểm cạnh huyền</b> của tam giác vuông, nằm <b>ngoài</b> tam giác tù.
- <b>Đường cao của tam giác:</b> là đoạn vuông góc kẻ từ một đỉnh đến đường thẳng chứa cạnh đối diện (hoặc đường thẳng chứa đoạn vuông góc đó). Mỗi tam giác có 3 đường cao.
! <b>Định lí 2 (Sự đồng quy của ba đường cao):</b> Ba đường cao của một tam giác cùng đi qua một điểm. Điểm đó gọi là <b>trực tâm</b> của tam giác.
- Vị trí trực tâm $H$: nằm <b>trong</b> tam giác nhọn, <b>trùng với đỉnh góc vuông</b> trong tam giác vuông, nằm <b>ngoài</b> tam giác tù.
! <b>Tính chất đặc biệt trong tam giác cân và tam giác đều:</b>
- Trong tam giác cân, đường trung tuyến, đường phân giác, đường trung trực và đường cao ứng với <b>cạnh đáy</b> trùng nhau.
- Trong tam giác đều, <b>trọng tâm, trực tâm, tâm nội tiếp và tâm ngoại tiếp trùng nhau</b> tại một điểm.
| Loại đường (3 đường) | Tên giao điểm | Tính chất nổi bật |
| Đường trung tuyến | Trọng tâm ($G$) | $GA = \dfrac{2}{3}AM$ |
| Đường phân giác | Tâm nội tiếp ($I$) | Cách đều 3 <b>cạnh</b> |
| Đường trung trực | Tâm ngoại tiếp ($O$) | Cách đều 3 <b>đỉnh</b> ($OA = OB = OC$) |
| Đường cao | Trực tâm ($H$) | $AH \perp BC,\ BH \perp CA,\ CH \perp AB$ |
### 2. Ví dụ minh hoạ
?? Ba ngôi làng nằm ở ba vị trí $A, B, C$ không thẳng hàng. Người ta muốn xây một trạm y tế tại vị trí $O$ sao cho khoảng cách từ trạm đến ba ngôi làng bằng nhau. Hãy xác định vị trí điểm $O$.
=> Điểm $O$ cần thoả mãn $OA = OB = OC$, tức là điểm cách đều ba đỉnh của $\triangle ABC$.
=> Theo định lí sự đồng quy của ba đường trung trực, $O$ chính là giao điểm các đường trung trực của $\triangle ABC$.
=> Cách vẽ: chỉ cần vẽ hai đường trung trực của cạnh $AB$ và cạnh $BC$, giao điểm của chúng là vị trí $O$ cần tìm.
?? Cho $\triangle ABC$ vuông tại $A$. Xác định trực tâm $H$ và tâm đường tròn ngoại tiếp $O$ của $\triangle ABC$.
=> Vì $AB \perp AC$ tại $A$ nên $AB$ là đường cao ứng với cạnh $AC$, còn $AC$ là đường cao ứng với cạnh $AB$. Hai đường cao này cắt nhau tại $A$ $\Rightarrow$ Trực tâm $H$ trùng với đỉnh góc vuông $A$.
=> Trong tam giác vuông, giao điểm ba đường trung trực (tâm đường tròn ngoại tiếp $O$) là <b>trung điểm của cạnh huyền $BC$</b> (khi đó $OA = OB = OC = \dfrac{1}{2}BC$).
?? Cho $\triangle ABC$ nhọn, hai đường cao $BD$ và $CE$ cắt nhau tại $H$. Chứng minh rằng $AH \perp BC$.
=> Trong $\triangle ABC$, $BD$ là đường cao ứng với $AC$ ($BD \perp AC$) và $CE$ là đường cao ứng với $AB$ ($CE \perp AB$).
=> Do $BD$ và $CE$ cắt nhau tại $H$ nên $H$ là <b>trực tâm</b> của $\triangle ABC$.
=> Vì ba đường cao của một tam giác đồng quy tại trực tâm nên đường thẳng $AH$ chính là đường cao thứ ba, suy ra $AH \perp BC$.
?? Cho $\triangle ABC$ cân tại $A$, vẽ đường cao $AH$ ($H \in BC$). Chứng minh $H$ là trung điểm của $BC$ và $AH$ là tia phân giác của $\widehat{BAC}$.
=> Xét $\triangle AHB$ và $\triangle AHC$ cùng vuông tại $H$:
=> Có $AB = AC$ (vì $\triangle ABC$ cân tại $A$) và cạnh góc vuông $AH$ chung.
=> Suy ra $\triangle AHB = \triangle AHC$ (cạnh huyền – cạnh góc vuông).
=> Do đó $HB = HC$ ($H$ là trung điểm $BC$) và $\widehat{BAH} = \widehat{CAH}$ ($AH$ là tia phân giác góc $A$).
### 3. Lỗi hay gặp
x Nhầm lẫn giữa <b>trung trực</b> (cách đều 3 <b>đỉnh</b>) và <b>phân giác</b> (cách đều 3 <b>cạnh</b>).
x Cho rằng trực tâm $H$ và tâm ngoại tiếp $O$ luôn nằm bên trong tam giác (sai với tam giác tù và tam giác vuông).
x Vẽ đường trung trực của cạnh $BC$ đi qua đỉnh $A$ trong tam giác thường. Đường trung trực của một cạnh <b>chỉ đi qua đỉnh đối diện khi tam giác cân</b> tại đỉnh đó!
### 4. Mẹo nhớ
> Phân biệt 4 tâm: <b>Tuyến – Trọng</b> ($2/3$); <b>Phân – Cạnh</b> (cách đều 3 cạnh); <b>Trung trực – Đỉnh</b> (cách đều 3 đỉnh); <b>Cao – Trực tâm</b> (vuông góc).
> Muốn chứng minh hai đường thẳng vuông góc ($AH \perp BC$): hãy thử chứng minh $H$ là trực tâm của $\triangle ABC$!

# Chương X. Một số hình khối trong thực tiễn
## Bài 36. Hình hộp chữ nhật và hình lập phương
### 1. Lý thuyết trọng tâm
- <b>Hình hộp chữ nhật</b> có: $6$ mặt (đều là hình chữ nhật, các mặt đối diện bằng nhau), $8$ đỉnh, $12$ cạnh (chia làm 3 nhóm 4 cạnh bằng nhau: chiều dài $a$, chiều rộng $b$, chiều cao $c$) và $4$ đường chéo.
- <b>Hình lập phương</b> là trường hợp đặc biệt của hình hộp chữ nhật có tất cả các cạnh bằng nhau ($a = b = c$): gồm $6$ mặt đều là hình vuông bằng nhau, $8$ đỉnh, $12$ cạnh bằng nhau và $4$ đường chéo.
! <b>Công thức tính cho hình hộp chữ nhật</b> (kích thước đáy $a, b$; chiều cao $h$):
! - Diện tích xung quanh: $S_{xq} = 2(a + b)h$ (chu vi đáy $\times$ chiều cao).
! - Diện tích toàn phần: $S_{tp} = S_{xq} + 2ab = 2(a + b)h + 2ab$.
! - Thể tích: $V = a \cdot b \cdot h$ (diện tích đáy $\times$ chiều cao).
! <b>Công thức tính cho hình lập phương</b> (cạnh $a$):
! - Diện tích xung quanh: $S_{xq} = 4a^2$.
! - Diện tích toàn phần: $S_{tp} = 6a^2$.
! - Thể tích: $V = a^3$.
| Đại lượng | Hình hộp chữ nhật ($a, b, h$) | Hình lập phương (cạnh $a$) |
| Số mặt / đỉnh / cạnh | $6$ / $8$ / $12$ | $6$ / $8$ / $12$ |
| Diện tích xung quanh ($S_{xq}$) | $2(a + b)h$ | $4a^2$ |
| Diện tích toàn phần ($S_{tp}$) | $2(a + b)h + 2ab$ | $6a^2$ |
| Thể tích ($V$) | $abh$ | $a^3$ |
- <b>Đổi đơn vị thể tích thường dùng:</b> $1\text{ m}^3 = 1000\text{ dm}^3 = 1000\text{ lít}$; $\ 1\text{ dm}^3 = 1000\text{ cm}^3 = 1\text{ lít}$.
### 2. Ví dụ minh hoạ
?? Một chiếc hộp dạng hình hộp chữ nhật có chiều dài $8\text{ cm}$, chiều rộng $5\text{ cm}$ và chiều cao $4\text{ cm}$. Tính diện tích xung quanh, diện tích toàn phần và thể tích của chiếc hộp.
=> Diện tích xung quanh: $S_{xq} = 2(8 + 5) \cdot 4 = 2 \cdot 13 \cdot 4 = 104\text{ (cm}^2\text{)}$.
=> Diện tích hai đáy: $2 \cdot 8 \cdot 5 = 80\text{ (cm}^2\text{)}$.
=> Diện tích toàn phần: $S_{tp} = 104 + 80 = 184\text{ (cm}^2\text{)}$.
=> Thể tích: $V = 8 \cdot 5 \cdot 4 = 160\text{ (cm}^3\text{)}$.
?? Một khối rubik dạng hình lập phương có cạnh $6\text{ cm}$. Tính diện tích xung quanh, diện tích toàn phần và thể tích của khối rubik đó.
=> Diện tích xung quanh: $S_{xq} = 4 \cdot 6^2 = 4 \cdot 36 = 144\text{ (cm}^2\text{)}$.
=> Diện tích toàn phần: $S_{tp} = 6 \cdot 6^2 = 6 \cdot 36 = 216\text{ (cm}^2\text{)}$.
=> Thể tích: $V = 6^3 = 216\text{ (cm}^3\text{)}$.
?? Một bể cá cảnh hình hộp chữ nhật không nắp bằng kính có chiều dài $1{,}2\text{ m}$, chiều rộng $0{,}5\text{ m}$, chiều cao $0{,}6\text{ m}$. Tính: a) Diện tích kính dùng làm bể; b) Lượng nước tối đa bể chứa được (theo đơn vị lít).
=> a) Vì bể <b>không có nắp</b> nên diện tích kính gồm diện tích xung quanh và 1 mặt đáy:
=> $S_{\text{kính}} = 2(1{,}2 + 0{,}5) \cdot 0{,}6 + 1{,}2 \cdot 0{,}5 = 2 \cdot 1{,}7 \cdot 0{,}6 + 0{,}6 = 2{,}04 + 0{,}6 = 2{,}64\text{ (m}^2\text{)}$.
=> b) Thể tích bể: $V = 1{,}2 \cdot 0{,}5 \cdot 0{,}6 = 0{,}36\text{ (m}^3\text{)}$.
=> Đổi đơn vị: $0{,}36\text{ m}^3 = 0{,}36 \cdot 1000 = 360\text{ dm}^3 = 360\text{ (lít)}$.
?? Một căn phòng hình hộp chữ nhật dài $6\text{ m}$, rộng $4\text{ m}$, cao $3{,}5\text{ m}$. Người ta sơn bốn bức tường bên trong và trần nhà, biết diện tích các cửa là $8\text{ m}^2$. Tính diện tích cần sơn.
=> Diện tích 4 bức tường (diện tích xung quanh): $S_{xq} = 2(6 + 4) \cdot 3{,}5 = 70\text{ (m}^2\text{)}$.
=> Diện tích trần nhà: $S_{\text{trần}} = 6 \cdot 4 = 24\text{ (m}^2\text{)}$.
=> Diện tích cần sơn (trừ diện tích các cửa): $S = 70 + 24 - 8 = 86\text{ (m}^2\text{)}$.
### 3. Lỗi hay gặp
x Quên đổi các kích thước về <b>cùng một đơn vị đo</b> trước khi tính (ví dụ chiều dài tính theo m, chiều cao tính theo cm).
x Bài toán thực tế làm bể cá không nắp hoặc sơn phòng (chỉ sơn trần, không sơn nền) nhưng vẫn dùng $S_{tp}$ cộng cả <b>2 đáy</b>.
x Nhầm $1\text{ m}^3 = 100\text{ lít}$. Đúng: $1\text{ m}^3 = 1000\text{ dm}^3 = 1000\text{ lít}$.
### 4. Mẹo nhớ
> $S_{xq} = \text{Chu vi đáy} \times \text{Chiều cao}$; $\ V = \text{Diện tích đáy} \times \text{Chiều cao}$.
> Hình lập phương cạnh $a$: xung quanh $4$ mặt vuông ($4a^2$), toàn phần $6$ mặt vuông ($6a^2$), thể tích lập phương ($a^3$).

## Bài 37. Hình lăng trụ đứng tam giác và hình lăng trụ đứng tứ giác
### 1. Lý thuyết trọng tâm
- <b>Hình lăng trụ đứng tam giác</b> có:
- $2$ mặt đáy là hai tam giác bằng nhau và nằm trên hai mặt phẳng song song.
- $3$ mặt bên là các <b>hình chữ nhật</b>.
- $6$ đỉnh, $9$ cạnh (trong đó $3$ cạnh bên song song và bằng nhau; độ dài cạnh bên gọi là <b>chiều cao</b> của hình lăng trụ đứng).
- <b>Hình lăng trụ đứng tứ giác</b> có:
- $2$ mặt đáy là hai tứ giác bằng nhau và nằm trên hai mặt phẳng song song.
- $4$ mặt bên là các <b>hình chữ nhật</b>.
- $8$ đỉnh, $12$ cạnh (trong đó $4$ cạnh bên song song và bằng nhau; độ dài cạnh bên gọi là <b>chiều cao</b>).
- <b>Chú ý:</b> Hình hộp chữ nhật và hình lập phương là những trường hợp đặc biệt của hình lăng trụ đứng tứ giác.
! <b>Công thức chung cho hình lăng trụ đứng</b> (tam giác hoặc tứ giác):
! - Diện tích xung quanh: $S_{xq} = C_{\text{đáy}} \cdot h$ (trong đó $C_{\text{đáy}}$ là chu vi đáy, $h$ là chiều cao).
! - Diện tích toàn phần: $S_{tp} = S_{xq} + 2 S_{\text{đáy}}$.
! - Thể tích: $V = S_{\text{đáy}} \cdot h$ (trong đó $S_{\text{đáy}}$ là diện tích một mặt đáy, $h$ là chiều cao).
| Đặc điểm | Lăng trụ đứng tam giác | Lăng trụ đứng tứ giác |
| Hình dạng mặt đáy | Tam giác (2 đáy bằng nhau) | Tứ giác (2 đáy bằng nhau) |
| Hình dạng mặt bên | 3 hình chữ nhật | 4 hình chữ nhật |
| Số mặt / đỉnh / cạnh | $5$ / $6$ / $9$ | $6$ / $8$ / $12$ |
| $S_{xq}$ và $V$ | $S_{xq} = C_{\text{đáy}} \cdot h$;\ $V = S_{\text{đáy}} \cdot h$ | $S_{xq} = C_{\text{đáy}} \cdot h$;\ $V = S_{\text{đáy}} \cdot h$ |
### 2. Ví dụ minh hoạ
?? Cho hình lăng trụ đứng tam giác $ABC.A'B'C'$ có đáy $ABC$ là tam giác vuông tại $A$ với $AB = 3\text{ cm},\ AC = 4\text{ cm},\ BC = 5\text{ cm}$ và chiều cao $AA' = 10\text{ cm}$. Tính diện tích xung quanh và thể tích của hình lăng trụ đứng.
=> Chu vi đáy: $C_{\text{đáy}} = 3 + 4 + 5 = 12\text{ (cm)}$.
=> Diện tích xung quanh: $S_{xq} = C_{\text{đáy}} \cdot h = 12 \cdot 10 = 120\text{ (cm}^2\text{)}$.
=> Diện tích đáy (tam giác vuông tại $A$): $S_{\text{đáy}} = \dfrac{1}{2} \cdot 3 \cdot 4 = 6\text{ (cm}^2\text{)}$.
=> Thể tích hình lăng trụ đứng: $V = S_{\text{đáy}} \cdot h = 6 \cdot 10 = 60\text{ (cm}^3\text{)}$.
?? Một chiếc lều trại có dạng hình lăng trụ đứng tam giác (nằm ngang) với đáy là tam giác cân có cạnh đáy $2{,}4\text{ m}$, hai cạnh bên mỗi cạnh $2\text{ m}$, chiều cao của tam giác đáy là $1{,}6\text{ m}$; chiều dài chiếc lều (chiều cao lăng trụ) là $3\text{ m}$. Tính thể tích không gian bên trong lều.
=> Diện tích mặt đáy (hình tam giác): $S_{\text{đáy}} = \dfrac{1}{2} \cdot 2{,}4 \cdot 1{,}6 = 1{,}92\text{ (m}^2\text{)}$.
=> Chiều cao của hình lăng trụ đứng là $h = 3\text{ m}$.
=> Thể tích không gian bên trong lều: $V = S_{\text{đáy}} \cdot h = 1{,}92 \cdot 3 = 5{,}76\text{ (m}^3\text{)}$.
?? Cho hình lăng trụ đứng tứ giác có đáy là hình thang cân có đáy nhỏ $4\text{ cm}$, đáy lớn $10\text{ cm}$, hai cạnh bên mỗi cạnh $5\text{ cm}$, chiều cao của hình thang là $4\text{ cm}$. Chiều cao của hình lăng trụ đứng là $12\text{ cm}$. Tính diện tích xung quanh và thể tích của hình lăng trụ.
=> Chu vi đáy: $C_{\text{đáy}} = 4 + 10 + 5 + 5 = 24\text{ (cm)}$.
=> Diện tích xung quanh: $S_{xq} = 24 \cdot 12 = 288\text{ (cm}^2\text{)}$.
=> Diện tích đáy (hình thang): $S_{\text{đáy}} = \dfrac{(4 + 10) \cdot 4}{2} = 28\text{ (cm}^2\text{)}$.
=> Thể tích: $V = S_{\text{đáy}} \cdot h = 28 \cdot 12 = 336\text{ (cm}^3\text{)}$.
?? Một thanh gỗ dạng hình lăng trụ đứng tam giác có thể tích $240\text{ cm}^3$ và chiều dài (chiều cao lăng trụ) là $20\text{ cm}$. Biết tam giác đáy có một cạnh dài $6\text{ cm}$, tính chiều cao ứng với cạnh đó của tam giác đáy.
=> Diện tích mặt đáy của thanh gỗ là: $S_{\text{đáy}} = \dfrac{V}{h} = \dfrac{240}{20} = 12\text{ (cm}^2\text{)}$.
=> Gọi $h_a$ là chiều cao ứng với cạnh $6\text{ cm}$ của tam giác đáy: $\dfrac{1}{2} \cdot 6 \cdot h_a = 12$.
=> $3h_a = 12 \Rightarrow h_a = 4\text{ (cm)}$.
### 3. Lỗi hay gặp
x Khi hình lăng trụ đứng nằm ngang (như chiếc lều trại, mái nhà, miếng bánh), nhầm mặt tiếp xúc với mặt đất là "mặt đáy". <b>Hai mặt đáy</b> luôn là hai mặt song song bằng nhau (hai tam giác hoặc hai tứ giác đáy), còn các mặt bên luôn là hình chữ nhật.
x Nhầm <b>chiều cao của tam giác đáy</b> với <b>chiều cao của hình lăng trụ đứng</b> khi tính thể tích.
x Quên hệ số $\dfrac{1}{2}$ khi tính diện tích đáy là hình tam giác hoặc hình thang.
### 4. Mẹo nhớ
> Mọi hình lăng trụ đứng (kể cả hình hộp chữ nhật, lập phương) đều dùng chung 2 công thức vàng:
> $S_{xq} = \text{Chu vi đáy} \times \text{Chiều cao lăng trụ}$; $\ V = \text{Diện tích đáy} \times \text{Chiều cao lăng trụ}$.
`});
