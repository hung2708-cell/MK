(window.DETAIL_SRC = window.DETAIL_SRC || []).push({
  key: '8|Toán',
  order: 1,
  text: String.raw`
# Chương I. Đa thức
## Bài 1. Đơn thức
### 1. Lý thuyết trọng tâm
! <b>Đơn thức</b> là biểu thức đại số chỉ gồm một số hoặc một biến, hoặc có dạng tích của những số và biến.
- Ví dụ đơn thức: $-5;\ 0;\ x;\ \dfrac{2}{3}x^2y;\ -3xy^3z$. Các biểu thức như $x + y$, $2x - 1$, $\dfrac{x}{y}$ (biến ở mẫu) hay $\sqrt{x}$ <b>không phải</b> là đơn thức.
! <b>Đơn thức thu gọn</b> là đơn thức chỉ gồm một số, hoặc có dạng tích của một số với những biến, mà mỗi biến chỉ xuất hiện một lần và đã được nâng lên lũy thừa với số mũ nguyên dương.
- Trong một đơn thức thu gọn (khác 0), ta phân biệt hai phần:
- <b>Hệ số</b>: phần số đứng trước.
- <b>Phần biến</b>: phần gồm các biến cùng số mũ của chúng.
! <b>Bậc của một đơn thức</b> có hệ số khác 0 là tổng số mũ của tất cả các biến có trong đơn thức đó.
- Một số khác 0 là đơn thức có <b>bậc 0</b>. Số $0$ được coi là đơn thức <b>không có bậc</b>.
! <b>Hai đơn thức đồng dạng</b> là hai đơn thức với hệ số khác 0 và có <b>phần biến giống nhau</b>.
- Hai số khác 0 bất kì cũng là hai đơn thức đồng dạng (ví dụ $-3$ và $\dfrac{1}{2}$).
! <b>Cộng, trừ đơn thức đồng dạng:</b> Muốn cộng (hay trừ) các đơn thức đồng dạng, ta cộng (hay trừ) các <b>hệ số</b> với nhau và <b>giữ nguyên phần biến</b>.
| Khái niệm | Ví dụ | Nhận xét |
| Đơn thức chưa thu gọn | $2x^2y \cdot (-3)xy^3$ | Biến $x, y$ lặp lại |
| Đơn thức thu gọn | $-6x^3y^4$ | Hệ số $-6$, phần biến $x^3y^4$, bậc $3 + 4 = 7$ |
| Đơn thức đồng dạng | $5x^2y$ và $-\dfrac{1}{2}x^2y$ | Cùng phần biến $x^2y$, khác bậc ở $5xy^2$ |
### 2. Ví dụ minh hoạ
?? Trong các biểu thức sau, biểu thức nào là đơn thức? Vì sao? $A = -\dfrac{3}{4}x^2yz^3$; $B = 2x + y$; $C = 5$; $D = \dfrac{3x^2}{y}$.
=> $A = -\dfrac{3}{4}x^2yz^3$ là đơn thức (tích của số và các biến).
=> $B = 2x + y$ không phải đơn thức vì có phép cộng giữa các biến.
=> $C = 5$ là đơn thức (chỉ gồm một số, bậc 0).
=> $D = \dfrac{3x^2}{y}$ không phải đơn thức vì có phép chia cho biến $y$.
?? Thu gọn đơn thức $M = 2x^2y \cdot (-3)xy^2z \cdot \dfrac{1}{2}x$. Chỉ ra hệ số, phần biến và bậc của $M$.
=> Nhóm các hệ số với nhau và các lũy thừa cùng biến với nhau:
=> $M = \left[2 \cdot (-3) \cdot \dfrac{1}{2}\right] \cdot (x^2 \cdot x \cdot x) \cdot (y \cdot y^2) \cdot z = -3x^4y^3z$.
=> Hệ số: $-3$; phần biến: $x^4y^3z$.
=> Bậc của $M$: $4 + 3 + 1 = 8$ (lưu ý $z = z^1$).
?? Tính tổng và hiệu của các đơn thức đồng dạng: $P = 4x^2y^3 - 7x^2y^3 + \dfrac{1}{2}x^2y^3$.
=> Các đơn thức đều có chung phần biến $x^2y^3$ nên đồng dạng.
=> Cộng, trừ các hệ số: $4 - 7 + \dfrac{1}{2} = -3 + \dfrac{1}{2} = -\dfrac{5}{2}$.
=> Vậy $P = -\dfrac{5}{2}x^2y^3$.
?? Tính giá trị của đơn thức $Q = -\dfrac{2}{3}x^2y^3$ tại $x = 3$ và $y = -1$.
=> Thay $x = 3$, $y = -1$ vào $Q$:
=> $Q = -\dfrac{2}{3} \cdot 3^2 \cdot (-1)^3 = -\dfrac{2}{3} \cdot 9 \cdot (-1)$.
=> $Q = (-6) \cdot (-1) = 6$.
### 3. Lỗi hay gặp
x Quên tính số mũ $1$ của biến khi tìm bậc: cho rằng bậc của $5x^2yz$ là $2$ thay vì $2 + 1 + 1 = 4$.
x Nhầm hai đơn thức có cùng các chữ cái nhưng khác số mũ là đồng dạng, ví dụ $3x^2y$ và $3xy^2$ <b>không</b> đồng dạng.
x Cộng cả phần biến khi cộng đơn thức đồng dạng: viết $2x^2 + 3x^2 = 5x^4$. Đúng: $5x^2$.
### 4. Mẹo nhớ
> Thu gọn đơn thức: "số nhân số, chữ nào gom theo chữ đó rồi cộng mũ".
> Cộng trừ đơn thức đồng dạng giống như đếm đồ vật: $4$ táo $- 7$ táo $= -3$ táo (táo chính là phần biến, giữ nguyên).

## Bài 2. Đa thức
### 1. Lý thuyết trọng tâm
! <b>Đa thức</b> là tổng của những đơn thức; mỗi đơn thức trong tổng gọi là một <b>hạng tử</b> của đa thức đó.
- Chú ý: Mỗi đơn thức cũng được coi là một đa thức (đa thức gồm 1 hạng tử).
- Ví dụ: $A = 3x^2y - 2xy + 5x - 7 = 3x^2y + (-2xy) + 5x + (-7)$ có 4 hạng tử là $3x^2y;\ -2xy;\ 5x;\ -7$.
! <b>Đa thức thu gọn</b> là đa thức không có hai hạng tử nào đồng dạng.
- <b>Cách thu gọn đa thức:</b>
- Bước 1: Nhóm các hạng tử đồng dạng với nhau.
- Bước 2: Cộng (hoặc trừ) các hạng tử đồng dạng trong từng nhóm.
! <b>Bậc của một đa thức</b> là bậc của hạng tử có <b>bậc cao nhất</b> trong <b>dạng thu gọn</b> của đa thức đó.
- Một số khác 0 tuỳ ý được coi là một đa thức bậc 0.
- Số $0$ là <b>đa thức không</b>, và nó <b>không có bậc</b>.
- Khi tìm bậc của một đa thức, <b>bắt buộc phải thu gọn đa thức trước</b> vì hạng tử có bậc cao nhất ban đầu có thể bị triệt tiêu sau khi thu gọn.
### 2. Ví dụ minh hoạ
?? Chỉ ra các hạng tử của đa thức $P = 2x^3 - 5x^2y + xy^2 - 4$.
=> Viết dưới dạng tổng: $P = 2x^3 + (-5x^2y) + xy^2 + (-4)$.
=> Các hạng tử của $P$ là: $2x^3$; $-5x^2y$; $xy^2$; $-4$.
?? Thu gọn và tìm bậc của đa thức $A = 3x^2y - 2xy + 5x^2y + 4xy - 7$.
=> Nhóm các hạng tử đồng dạng: $A = (3x^2y + 5x^2y) + (-2xy + 4xy) - 7$.
=> Cộng các hạng tử đồng dạng: $A = 8x^2y + 2xy - 7$.
=> Xét bậc từng hạng tử: $8x^2y$ bậc $2 + 1 = 3$; $2xy$ bậc $1 + 1 = 2$; $-7$ bậc $0$.
=> Vậy bậc của đa thức $A$ là $3$.
?? Tìm bậc của đa thức $B = 4x^4 - 2x^2y + 3y^2 - 4x^4 + 5x^2y$.
=> Thu gọn trước: $B = (4x^4 - 4x^4) + (-2x^2y + 5x^2y) + 3y^2 = 3x^2y + 3y^2$.
=> Hạng tử $4x^4$ đã bị triệt tiêu!
=> Trong dạng thu gọn, $3x^2y$ có bậc $3$, $3y^2$ có bậc $2$. Vậy bậc của $B$ là $3$.
?? Tính giá trị của đa thức $C = 2x^2 - 3xy + y^2$ tại $x = -2$ và $y = 1$.
=> Thay $x = -2$, $y = 1$ vào $C$:
=> $C = 2 \cdot (-2)^2 - 3 \cdot (-2) \cdot 1 + 1^2$.
=> $C = 2 \cdot 4 + 6 + 1 = 8 + 6 + 1 = 15$.
### 3. Lỗi hay gặp
x Quên dấu trừ đi kèm hạng tử khi liệt kê hoặc nhóm: trong $x^2 - 3xy + 1$, hạng tử thứ hai là $-3xy$ chứ không phải $3xy$.
x Tìm bậc đa thức khi <b>chưa thu gọn</b>: thấy $4x^4$ trong $4x^4 + 3x^2y - 4x^4$ liền kết luận bậc 4 (sai, đúng là bậc 3).
x Cộng bậc của tất cả các hạng tử lại với nhau để làm bậc đa thức. Đúng: lấy <b>bậc lớn nhất</b> trong các hạng tử.
### 4. Mẹo nhớ
> Tìm bậc đa thức: "<b>Thu gọn trước, chọn bậc lớn nhất sau</b>".
> Khi đổi chỗ hạng tử để nhóm, luôn mang theo dấu đứng ngay trước nó.

## Bài 3. Phép cộng và phép trừ đa thức
### 1. Lý thuyết trọng tâm
! <b>Cộng hai đa thức $A$ và $B$:</b>
- Bước 1: Viết $A + B$ bằng cách nối các hạng tử của $A$ và $B$ (đặt trong ngoặc rồi bỏ ngoặc).
- Bước 2: Nhóm các hạng tử đồng dạng rồi thu gọn.
! <b>Trừ hai đa thức $A$ và $B$:</b>
- Bước 1: Viết $A - B$ (bắt buộc đặt $B$ trong dấu ngoặc).
- Bước 2: Bỏ dấu ngoặc theo <b>quy tắc dấu ngoặc</b>: trước ngoặc có dấu "$-$" thì phải <b>đổi dấu tất cả</b> các hạng tử trong ngoặc ($+$ thành $-$, $-$ thành $+$).
- Bước 3: Nhóm các hạng tử đồng dạng rồi thu gọn.
- Tính chất của phép cộng đa thức:
| Tính chất | Biểu thức |
| Giao hoán | $A + B = B + A$ |
| Kết hợp | $(A + B) + C = A + (B + C)$ |
| Cộng với đa thức 0 | $A + 0 = 0 + A = A$ |
- Liên hệ cộng và trừ: nếu $A + B = C$ thì $A = C - B$; nếu $A - B = C$ thì $A = C + B$ và $B = A - C$.
### 2. Ví dụ minh hoạ
?? Cho $M = 2x^2y - 3xy + 5$ và $N = -x^2y + 4xy - 2$. Tính $M + N$ và $M - N$.
=> $M + N = (2x^2y - 3xy + 5) + (-x^2y + 4xy - 2)$
=> $= 2x^2y - 3xy + 5 - x^2y + 4xy - 2 = (2x^2y - x^2y) + (-3xy + 4xy) + (5 - 2) = x^2y + xy + 3$.
=> $M - N = (2x^2y - 3xy + 5) - (-x^2y + 4xy - 2)$
=> Đổi dấu mọi hạng tử của $N$: $= 2x^2y - 3xy + 5 + x^2y - 4xy + 2$
=> $= (2x^2y + x^2y) + (-3xy - 4xy) + (5 + 2) = 3x^2y - 7xy + 7$.
?? Tìm đa thức $P$ biết $P + (3x^2 - 2xy + y^2) = 5x^2 + xy - 2y^2$.
=> Chuyển vế: $P = (5x^2 + xy - 2y^2) - (3x^2 - 2xy + y^2)$.
=> Bỏ ngoặc (đổi dấu vế bị trừ): $P = 5x^2 + xy - 2y^2 - 3x^2 + 2xy - y^2$.
=> Thu gọn: $P = (5x^2 - 3x^2) + (xy + 2xy) + (-2y^2 - y^2) = 2x^2 + 3xy - 3y^2$.
?? Tìm đa thức $Q$ biết $(4x^3 - 2x + 1) - Q = x^3 + 3x^2 - 2x + 5$.
=> $Q$ là đa thức trừ nên $Q = (4x^3 - 2x + 1) - (x^3 + 3x^2 - 2x + 5)$.
=> Bỏ ngoặc: $Q = 4x^3 - 2x + 1 - x^3 - 3x^2 + 2x - 5$.
=> Thu gọn: $Q = (4x^3 - x^3) - 3x^2 + (-2x + 2x) + (1 - 5) = 3x^3 - 3x^2 - 4$.
?? Chứng tỏ giá trị của biểu thức $S = (3x^2 - 5xy + 2y^2) - (x^2 - 5xy + 2y^2) - 2x^2 + 7$ không phụ thuộc vào giá trị của $x$ và $y$.
=> Bỏ ngoặc: $S = 3x^2 - 5xy + 2y^2 - x^2 + 5xy - 2y^2 - 2x^2 + 7$.
=> Nhóm đồng dạng: $S = (3x^2 - x^2 - 2x^2) + (-5xy + 5xy) + (2y^2 - 2y^2) + 7$.
=> $S = 0 + 0 + 0 + 7 = 7$.
=> Vì $S = 7$ là hằng số nên giá trị của $S$ không phụ thuộc vào $x$ và $y$.
### 3. Lỗi hay gặp
x Khi tính $A - B$, chỉ đổi dấu hạng tử đầu tiên của $B$ mà quên đổi dấu các hạng tử phía sau: viết $-(x^2 - 2x + 1) = -x^2 - 2x + 1$. Đúng: $-x^2 + 2x - 1$.
x Không đặt dấu ngoặc quanh $B$ khi thay biểu thức vào $A - B$.
x Bỏ sót hạng tử khi gom nhóm dài. Nên gạch nhẹ hoặc đếm số hạng tử trước và sau khi nhóm.
### 4. Mẹo nhớ
> Trước ngoặc có dấu "$-$" thì <b>tất cả đổi dấu</b>, không chừa một hạng tử nào.
> Luôn viết dấu ngoặc khi thế đa thức vào phép trừ: $A - B = (\ldots) - (\ldots)$.

## Bài 4. Phép nhân đa thức
### 1. Lý thuyết trọng tâm
! <b>Nhân hai đơn thức:</b> Muốn nhân hai đơn thức, ta nhân hai <b>hệ số</b> với nhau và nhân hai <b>phần biến</b> với nhau (nhân các lũy thừa cùng biến bằng cách cộng số mũ).
! <b>Nhân đơn thức với đa thức:</b> Muốn nhân một đơn thức với một đa thức, ta nhân đơn thức với <b>từng hạng tử</b> của đa thức rồi cộng các tích với nhau:
! $A(B + C) = AB + AC$
! <b>Nhân đa thức với đa thức:</b> Muốn nhân một đa thức với một đa thức, ta nhân <b>mỗi hạng tử</b> của đa thức này với <b>từng hạng tử</b> của đa thức kia rồi cộng các tích với nhau:
! $(A + B)(C + D) = AC + AD + BC + BD$
- Chú ý: Phép nhân đa thức có tính chất giao hoán $P \cdot Q = Q \cdot P$, kết hợp $(P \cdot Q) \cdot R = P \cdot (Q \cdot R)$ và phân phối đối với phép cộng $P(Q + R) = PQ + PR$.
- Sau khi nhân, luôn <b>thu gọn</b> đa thức kết quả (cộng các hạng tử đồng dạng).
- Lưu ý dấu khi nhân: cùng dấu ra "$+$", khác dấu ra "$-$".
### 2. Ví dụ minh hoạ
?? Thực hiện phép nhân: $-3x^2y \cdot (2xy^2 - 5x^3 + 4y)$.
=> Nhân $-3x^2y$ với từng hạng tử trong ngoặc:
=> $= (-3x^2y)(2xy^2) + (-3x^2y)(-5x^3) + (-3x^2y)(4y)$.
=> $= -6x^3y^3 + 15x^5y - 12x^2y^2$.
?? Thực hiện phép nhân: $(2x - 3)(x^2 - 4x + 5)$.
=> Nhân từng hạng tử của $(2x - 3)$ với $(x^2 - 4x + 5)$:
=> $= 2x(x^2 - 4x + 5) - 3(x^2 - 4x + 5)$
=> $= 2x^3 - 8x^2 + 10x - 3x^2 + 12x - 15$.
=> Thu gọn: $= 2x^3 + (-8x^2 - 3x^2) + (10x + 12x) - 15 = 2x^3 - 11x^2 + 22x - 15$.
?? Rút gọn biểu thức: $E = (x - 2)(x + 5) - x(x + 3)$.
=> Khai triển từng tích: $(x - 2)(x + 5) = x^2 + 5x - 2x - 10 = x^2 + 3x - 10$.
=> Và $-x(x + 3) = -x^2 - 3x$.
=> Cộng lại: $E = x^2 + 3x - 10 - x^2 - 3x = -10$.
?? Tìm $x$, biết: $(2x + 1)(x - 3) - 2x(x - 1) = 7$.
=> Khai triển vế trái: $(2x^2 - 6x + x - 3) - (2x^2 - 2x) = 7$.
=> $2x^2 - 5x - 3 - 2x^2 + 2x = 7$.
=> Thu gọn: $-3x - 3 = 7 \Rightarrow -3x = 10 \Rightarrow x = -\dfrac{10}{3}$.
### 3. Lỗi hay gặp
x Quên nhân dấu trừ của hạng tử phía trước: trong $(x - 2)(x - 3)$, tính $(-2)(-3) = -6$ (sai, phải là $+6$).
x Bỏ quên dấu ngoặc khi trừ một tích đa thức: viết $A - (x + 1)(x - 2) = A - x^2 - x - 2$. Đúng: phải giữ ngoặc $A - (x^2 - x - 2) = A - x^2 + x + 2$.
x Nhân thiếu cặp hạng tử khi nhân hai đa thức dài (nếu đa thức thứ nhất có $m$ hạng tử, đa thức thứ hai có $n$ hạng tử thì trước khi thu gọn phải có đúng $m \cdot n$ tích).
### 4. Mẹo nhớ
> Đếm số tích trước khi thu gọn: đa thức $2$ hạng tử nhân đa thức $3$ hạng tử phải ra đúng $2 \cdot 3 = 6$ hạng tử rồi mới thu gọn.
> Gặp dấu trừ trước tích: "<b>nhân trong ngoặc trước, phá ngoặc đổi dấu sau</b>".

## Bài 5. Phép chia đa thức cho đơn thức
### 1. Lý thuyết trọng tâm
! <b>Điều kiện chia hết của đơn thức $A$ cho đơn thức $B$ ($B \ne 0$):</b> Đơn thức $A$ chia hết cho đơn thức $B$ khi mỗi biến của $B$ đều là biến của $A$ với số mũ <b>không lớn hơn</b> số mũ của nó trong $A$.
! <b>Quy tắc chia đơn thức $A$ cho đơn thức $B$ (trường hợp chia hết):</b>
- Chia <b>hệ số</b> của $A$ cho hệ số của $B$.
- Chia <b>lũy thừa của từng biến</b> trong $A$ cho lũy thừa của cùng biến đó trong $B$ (trừ số mũ: $x^m : x^n = x^{m-n}$ với $m \ge n$; quy ước $x^0 = 1$).
- Nhân các kết quả tìm được với nhau.
! <b>Điều kiện chia hết của đa thức $A$ cho đơn thức $B$ ($B \ne 0$):</b> Đa thức $A$ chia hết cho đơn thức $B$ nếu <b>mọi hạng tử</b> của $A$ đều chia hết cho $B$.
! <b>Quy tắc chia đa thức $A$ cho đơn thức $B$ (trường hợp chia hết):</b> Muốn chia đa thức $A$ cho đơn thức $B$, ta chia <b>từng hạng tử</b> của $A$ cho $B$ rồi cộng các kết quả với nhau:
! $(A_1 + A_2 + \ldots + A_k) : B = A_1 : B + A_2 : B + \ldots + A_k : B$
| Phép chia | Kiểm tra chia hết | Kết quả |
| $12x^4y^2 : 3x^2y$ | Mũ $x$: $4 \ge 2$; mũ $y$: $2 \ge 1$ → Chia hết | $4x^2y$ |
| $6x^2y : 2x^3$ | Mũ $x$: $2 < 3$ → Không chia hết | Không phải đơn thức |
| $8x^3y^2 : 4xyz$ | $B$ có biến $z$ nhưng $A$ không có → Không chia hết | Không phải đơn thức |
### 2. Ví dụ minh hoạ
?? Thực hiện phép chia đơn thức: a) $15x^4y^3z : (-5x^2y^3)$; b) $\dfrac{3}{4}x^5y^2 : \dfrac{1}{2}x^2y$.
=> a) Chia hệ số: $15 : (-5) = -3$. Chia biến: $x^4 : x^2 = x^2$; $y^3 : y^3 = 1$; giữ nguyên $z$.
=> Kết quả: $-3x^2z$.
=> b) Chia hệ số: $\dfrac{3}{4} : \dfrac{1}{2} = \dfrac{3}{4} \cdot 2 = \dfrac{3}{2}$. Chia biến: $x^5 : x^2 = x^3$; $y^2 : y = y$.
=> Kết quả: $\dfrac{3}{2}x^3y$.
?? Thực hiện phép chia đa thức cho đơn thức: $(6x^4y^2 - 9x^3y^3 + 12x^2y^2) : (3x^2y^2)$.
=> Chia từng hạng tử cho $3x^2y^2$:
=> $6x^4y^2 : (3x^2y^2) = 2x^2$.
=> $(-9x^3y^3) : (3x^2y^2) = -3xy$.
=> $12x^2y^2 : (3x^2y^2) = 4$.
=> Cộng các kết quả: $2x^2 - 3xy + 4$.
?? Tính: $(4x^3y^2 - 8x^2y + 2xy^2) : (-2xy)$.
=> Chia từng hạng tử cho $-2xy$ (chú ý dấu âm):
=> $4x^3y^2 : (-2xy) = -2x^2y$.
=> $(-8x^2y) : (-2xy) = +4x$.
=> $2xy^2 : (-2xy) = -y$.
=> Kết quả: $-2x^2y + 4x - y$.
?? Tìm số tự nhiên $n$ để đa thức $A = 5x^4y^3 - 3x^3y^n + 2x^2y^2$ chia hết cho đơn thức $B = 2x^2y^2$.
=> Để $A$ chia hết cho $B$, mọi hạng tử của $A$ phải chia hết cho $2x^2y^2$.
=> Hạng tử $5x^4y^3$ chia hết cho $2x^2y^2$ (vì $4 \ge 2$ và $3 \ge 2$); hạng tử $2x^2y^2$ chia hết cho $2x^2y^2$.
=> Hạng tử $-3x^3y^n$ chia hết cho $2x^2y^2$ khi $3 \ge 2$ (đúng) và $n \ge 2$.
=> Vậy $n \in \mathbb{N}$ và $n \ge 2$.
### 3. Lỗi hay gặp
x Chia hai đơn thức giống nhau ra $0$ thay vì $1$: viết $(3x^2y^2) : (3x^2y^2) = 0$. Đúng: bằng $1$.
x Quên đổi dấu khi chia cho đơn thức có hệ số âm: $(-8x^2y) : (-2xy)$ phải ra $+4x$, không phải $-4x$.
x Chia số mũ thay vì trừ số mũ: viết $x^6 : x^2 = x^3$. Đúng: $x^{6-2} = x^4$.
### 4. Mẹo nhớ
> Chia đơn thức: "hệ số chia hệ số, biến giống nhau thì <b>trừ số mũ</b>, biến chỉ có ở số bị chia thì giữ nguyên".
> Thử lại nhanh: lấy thương nhân ngược lại với đơn thức chia, phải ra đúng đa thức ban đầu.

# Chương II. Hằng đẳng thức đáng nhớ và ứng dụng
## Bài 6. Hiệu hai bình phương. Bình phương của một tổng hay một hiệu
### 1. Lý thuyết trọng tâm
! <b>Hằng đẳng thức</b> là đẳng thức mà hai vế luôn cùng nhận một giá trị khi thay các chữ trong đẳng thức bằng các số tuỳ ý.
- Ví dụ: $a(b + c) = ab + ac$ là một hằng đẳng thức; còn $2x - 1 = 3$ <b>không phải</b> là hằng đẳng thức (chỉ đúng khi $x = 2$).
- Với $A$, $B$ là hai biểu thức tuỳ ý, ta có ba hằng đẳng thức đáng nhớ đầu tiên:
! 1) <b>Hiệu hai bình phương:</b> $A^2 - B^2 = (A - B)(A + B)$
! 2) <b>Bình phương của một tổng:</b> $(A + B)^2 = A^2 + 2AB + B^2$
! 3) <b>Bình phương của một hiệu:</b> $(A - B)^2 = A^2 - 2AB + B^2$
- Chú ý quan trọng: $(A - B)^2 = (B - A)^2$ và $(-A - B)^2 = (A + B)^2$.
- Hệ quả hay dùng trong rút gọn và đánh giá biểu thức:
- $A^2 \ge 0$ với mọi $A$; suy ra $(A \pm B)^2 \ge 0$ với mọi $A, B$ (dấu "$=$" xảy ra khi $A \pm B = 0$).
| Hằng đẳng thức | Chiều khai triển (từ tích/lũy thừa → tổng) | Chiều viết gọn (tổng → tích/lũy thừa) |
| Hiệu hai bình phương | $(x - 3)(x + 3) = x^2 - 9$ | $4x^2 - 25 = (2x - 5)(2x + 5)$ |
| Bình phương của tổng | $(x + 2)^2 = x^2 + 4x + 4$ | $x^2 + 6x + 9 = (x + 3)^2$ |
| Bình phương của hiệu | $(2x - 1)^2 = 4x^2 - 4x + 1$ | $9x^2 - 6xy + y^2 = (3x - y)^2$ |
### 2. Ví dụ minh hoạ
?? Khai triển các biểu thức sau: a) $(2x + 3y)^2$; b) $(3x - 5)^2$; c) $(4x - y)(4x + y)$.
=> a) Áp dụng $(A + B)^2$ với $A = 2x$, $B = 3y$:
=> $(2x + 3y)^2 = (2x)^2 + 2 \cdot 2x \cdot 3y + (3y)^2 = 4x^2 + 12xy + 9y^2$.
=> b) Áp dụng $(A - B)^2$ với $A = 3x$, $B = 5$:
=> $(3x - 5)^2 = (3x)^2 - 2 \cdot 3x \cdot 5 + 5^2 = 9x^2 - 30x + 25$.
=> c) Áp dụng hiệu hai bình phương: $(4x - y)(4x + y) = (4x)^2 - y^2 = 16x^2 - y^2$.
?? Tính nhanh: a) $101^2$; b) $98^2$; c) $53 \cdot 47$.
=> a) $101^2 = (100 + 1)^2 = 100^2 + 2 \cdot 100 \cdot 1 + 1^2 = 10\,000 + 200 + 1 = 10\,201$.
=> b) $98^2 = (100 - 2)^2 = 100^2 - 2 \cdot 100 \cdot 2 + 2^2 = 10\,000 - 400 + 4 = 9604$.
=> c) $53 \cdot 47 = (50 + 3)(50 - 3) = 50^2 - 3^2 = 2500 - 9 = 2491$.
?? Viết các biểu thức sau dưới dạng bình phương của một tổng hoặc một hiệu: a) $x^2 + 10x + 25$; b) $4x^2 - 12xy + 9y^2$.
=> a) $x^2 + 10x + 25 = x^2 + 2 \cdot x \cdot 5 + 5^2 = (x + 5)^2$.
=> b) $4x^2 - 12xy + 9y^2 = (2x)^2 - 2 \cdot (2x) \cdot (3y) + (3y)^2 = (2x - 3y)^2$.
?? Chứng minh rằng $x^2 - 4x + 5 > 0$ với mọi số thực $x$.
=> Tách $5 = 4 + 1$ để tạo bình phương của một hiệu:
=> $x^2 - 4x + 5 = (x^2 - 4x + 4) + 1 = (x - 2)^2 + 1$.
=> Vì $(x - 2)^2 \ge 0$ với mọi $x$, nên $(x - 2)^2 + 1 \ge 1 > 0$ với mọi $x$.
### 3. Lỗi hay gặp
x Quên số hạng ở giữa $2AB$: viết $(x + 3)^2 = x^2 + 9$ hoặc $(x - 2)^2 = x^2 - 4$. Đúng: $(x + 3)^2 = x^2 + 6x + 9$.
x Quên bình phương hệ số: viết $(2x)^2 = 2x^2$. Đúng: $(2x)^2 = 4x^2$.
x Nhầm dấu hạng tử cuối của bình phương một hiệu: viết $(A - B)^2 = A^2 - 2AB - B^2$. Đúng: $+ B^2$.
### 4. Mẹo nhớ
> Bình phương tổng/hiệu luôn có <b>3 hạng tử</b>; hai đầu đều mang dấu "$+$", chỉ có số hạng giữa $2AB$ mang dấu theo đề bài.
> Hiệu hai bình phương: "hiệu nhân tổng" — nhớ viết đủ ngoặc khi $A$ hoặc $B$ có hệ số khác $1$.

## Bài 7. Lập phương của một tổng hay một hiệu
### 1. Lý thuyết trọng tâm
- Với $A$, $B$ là hai biểu thức tuỳ ý, ta có hai hằng đẳng thức về lập phương:
! 4) <b>Lập phương của một tổng:</b> $(A + B)^3 = A^3 + 3A^2B + 3AB^2 + B^3$
! 5) <b>Lập phương của một hiệu:</b> $(A - B)^3 = A^3 - 3A^2B + 3AB^2 - B^3$
- Nhận xét quy luật khai triển:
- Cả hai công thức đều có <b>4 hạng tử</b>, hệ số lần lượt là $1,\ 3,\ 3,\ 1$.
- Số mũ của $A$ giảm dần từ $3$ về $0$ ($A^3, A^2, A^1, A^0$); số mũ của $B$ tăng dần từ $0$ lên $3$ ($B^0, B^1, B^2, B^3$). Tổng số mũ của $A$ và $B$ ở mỗi hạng tử luôn bằng $3$.
- Với $(A + B)^3$: tất cả các dấu đều là "$+$".
- Với $(A - B)^3$: các dấu <b>đan xen</b> $+,\ -,\ +,\ -$.
- Chú ý đổi dấu: $(B - A)^3 = -(A - B)^3$ (khác với bình phương, lũy thừa bậc lẻ đổi dấu khi đảo vị trí!).
- Dạng thu gọn hay dùng trong bài toán nâng cao:
- $(A + B)^3 = A^3 + B^3 + 3AB(A + B)$.
- $(A - B)^3 = A^3 - B^3 - 3AB(A - B)$.
### 2. Ví dụ minh hoạ
?? Khai triển: a) $(x + 2)^3$; b) $(2x - y)^3$.
=> a) Áp dụng $(A + B)^3$ với $A = x$, $B = 2$:
=> $(x + 2)^3 = x^3 + 3 \cdot x^2 \cdot 2 + 3 \cdot x \cdot 2^2 + 2^3 = x^3 + 6x^2 + 12x + 8$.
=> b) Áp dụng $(A - B)^3$ với $A = 2x$, $B = y$:
=> $(2x - y)^3 = (2x)^3 - 3(2x)^2 y + 3(2x)y^2 - y^3 = 8x^3 - 12x^2y + 6xy^2 - y^3$.
?? Viết các biểu thức sau dưới dạng lập phương của một tổng hoặc một hiệu: a) $x^3 + 9x^2 + 27x + 27$; b) $8x^3 - 12x^2 + 6x - 1$.
=> a) Nhận thấy $27 = 3^3$, kiểm tra hai hạng tử giữa: $3 \cdot x^2 \cdot 3 = 9x^2$ và $3 \cdot x \cdot 3^2 = 27x$.
=> Vậy $x^3 + 9x^2 + 27x + 27 = (x + 3)^3$.
=> b) Nhận thấy $8x^3 = (2x)^3$, $1 = 1^3$, dấu đan xen $+, -, +, -$:
=> $8x^3 - 12x^2 + 6x - 1 = (2x)^3 - 3(2x)^2 \cdot 1 + 3(2x) \cdot 1^2 - 1^3 = (2x - 1)^3$.
?? Tính giá trị của biểu thức $P = x^3 - 6x^2 + 12x - 8$ tại $x = 102$.
=> Viết gọn $P = x^3 - 3 \cdot x^2 \cdot 2 + 3 \cdot x \cdot 2^2 - 2^3 = (x - 2)^3$.
=> Thay $x = 102$: $P = (102 - 2)^3 = 100^3 = 1\,000\,000$.
?? Rút gọn biểu thức: $Q = (x + 1)^3 - (x - 1)^3 - 6x^2$.
=> Khai triển: $(x + 1)^3 = x^3 + 3x^2 + 3x + 1$.
=> $(x - 1)^3 = x^3 - 3x^2 + 3x - 1$.
=> $Q = (x^3 + 3x^2 + 3x + 1) - (x^3 - 3x^2 + 3x - 1) - 6x^2$
=> $= x^3 + 3x^2 + 3x + 1 - x^3 + 3x^2 - 3x + 1 - 6x^2 = 2$.
### 3. Lỗi hay gặp
x Nhầm $(A + B)^3 = A^3 + B^3$ (bỏ mất hai hạng tử $3A^2B + 3AB^2$).
x Sai dấu ở $(A - B)^3$: viết $A^3 - 3A^2B - 3AB^2 - B^3$. Đúng: hạng tử thứ ba là $+3AB^2$ (vì $(-B)^2 = +B^2$).
x Quên lũy thừa hệ số khi tính $(2x)^3$ hoặc $(2x)^2$: viết $(2x)^3 = 2x^3$ (sai, đúng là $8x^3$).
### 4. Mẹo nhớ
> Bộ hệ số "<b>1 – 3 – 3 – 1</b>", mũ $A$ đi xuống ($3, 2, 1, 0$), mũ $B$ đi lên ($0, 1, 2, 3$).
> Dấu của lập phương hiệu: "<b>cộng – trừ – cộng – trừ</b>" đan xen đều nhau.

## Bài 8. Tổng và hiệu hai lập phương
### 1. Lý thuyết trọng tâm
- Với $A$, $B$ là hai biểu thức tuỳ ý, ta có hai hằng đẳng thức cuối cùng trong bộ 7 hằng đẳng thức đáng nhớ:
! 6) <b>Tổng hai lập phương:</b> $A^3 + B^3 = (A + B)(A^2 - AB + B^2)$
! 7) <b>Hiệu hai lập phương:</b> $A^3 - B^3 = (A - B)(A^2 + AB + B^2)$
- Quy ước gọi tên:
- Biểu thức $A^2 - AB + B^2$ gọi là <b>bình phương thiếu của hiệu</b> $A - B$ (thiếu hệ số $2$ trước $AB$).
- Biểu thức $A^2 + AB + B^2$ gọi là <b>bình phương thiếu của tổng</b> $A + B$.
- Tổng hợp nhanh cả 7 hằng đẳng thức đáng nhớ:
| STT | Tên hằng đẳng thức | Công thức |
| 1 | Hiệu hai bình phương | $A^2 - B^2 = (A - B)(A + B)$ |
| 2 | Bình phương của một tổng | $(A + B)^2 = A^2 + 2AB + B^2$ |
| 3 | Bình phương của một hiệu | $(A - B)^2 = A^2 - 2AB + B^2$ |
| 4 | Lập phương của một tổng | $(A + B)^3 = A^3 + 3A^2B + 3AB^2 + B^3$ |
| 5 | Lập phương của một hiệu | $(A - B)^3 = A^3 - 3A^2B + 3AB^2 - B^3$ |
| 6 | Tổng hai lập phương | $A^3 + B^3 = (A + B)(A^2 - AB + B^2)$ |
| 7 | Hiệu hai lập phương | $A^3 - B^3 = (A - B)(A^2 + AB + B^2)$ |
### 2. Ví dụ minh hoạ
?? Viết các biểu thức sau dưới dạng tích: a) $x^3 + 8$; b) $27x^3 - 64y^3$.
=> a) $x^3 + 8 = x^3 + 2^3 = (x + 2)(x^2 - 2x + 4)$.
=> b) $27x^3 - 64y^3 = (3x)^3 - (4y)^3 = (3x - 4y)\left[(3x)^2 + (3x)(4y) + (4y)^2\right]$
=> $= (3x - 4y)(9x^2 + 12xy + 16y^2)$.
?? Viết các tích sau dưới dạng tổng hoặc hiệu hai lập phương: a) $(x - 3)(x^2 + 3x + 9)$; b) $(2x + 1)(4x^2 - 2x + 1)$.
=> a) Nhận dạng $A = x$, $B = 3$: $x^2 + 3x + 9 = A^2 + AB + B^2$.
=> Vậy $(x - 3)(x^2 + 3x + 9) = x^3 - 3^3 = x^3 - 27$.
=> b) Nhận dạng $A = 2x$, $B = 1$: $4x^2 - 2x + 1 = (2x)^2 - (2x) \cdot 1 + 1^2$.
=> Vậy $(2x + 1)(4x^2 - 2x + 1) = (2x)^3 + 1^3 = 8x^3 + 1$.
?? Rút gọn biểu thức: $M = (x + 2)(x^2 - 2x + 4) - (x - 2)(x^2 + 2x + 4)$.
=> Áp dụng tổng và hiệu hai lập phương:
=> $(x + 2)(x^2 - 2x + 4) = x^3 + 8$.
=> $(x - 2)(x^2 + 2x + 4) = x^3 - 8$.
=> $M = (x^3 + 8) - (x^3 - 8) = x^3 + 8 - x^3 + 8 = 16$.
?? Tính giá trị biểu thức $N = x^3 + y^3$ biết $x + y = 5$ và $xy = 6$.
=> Biến đổi: $x^3 + y^3 = (x + y)(x^2 - xy + y^2) = (x + y)\left[(x + y)^2 - 3xy\right]$.
=> Thay $x + y = 5$, $xy = 6$:
=> $N = 5 \cdot (5^2 - 3 \cdot 6) = 5 \cdot (25 - 18) = 5 \cdot 7 = 35$.
### 3. Lỗi hay gặp
x Nhầm bình phương thiếu $A^2 \mp AB + B^2$ thành bình phương đủ $A^2 \mp 2AB + B^2$ (thêm thừa số $2$ trước $AB$).
x Nhầm dấu trong ngoặc thứ hai: viết $A^3 + B^3 = (A + B)(A^2 + AB + B^2)$ (sai, dấu trước $AB$ phải <b>trái ngược</b> với dấu ở ngoặc đầu).
x Phân biệt sai giữa "tổng hai lập phương" $A^3 + B^3$ và "lập phương của một tổng" $(A + B)^3$.
### 4. Mẹo nhớ
> Quy tắc dấu của $A^3 \pm B^3$: ngoặc đầu <b>cùng dấu</b> với đề bài, dấu trước $AB$ ở ngoặc sau <b>ngược dấu</b> với đề bài, còn $B^2$ luôn mang dấu "$+$".
> Nhớ chữ "<b>thiếu</b>": trong công thức $A^3 \pm B^3$ KHÔNG có số $2$ trước $AB$.

## Bài 9. Phân tích đa thức thành nhân tử
### 1. Lý thuyết trọng tâm
! <b>Phân tích đa thức thành nhân tử</b> (hay thừa số) là biến đổi đa thức đó thành một <b>tích</b> của những đa thức.
- Ba phương pháp cơ bản trong SGK:
! 1) <b>Đặt nhân tử chung:</b> $AB + AC = A(B + C)$.
- Cách tìm nhân tử chung: lấy ƯCLN của các hệ số (nếu là số nguyên) nhân với các biến <b>có mặt ở mọi hạng tử</b> với <b>số mũ nhỏ nhất</b>.
- Khi cần, dùng quy tắc đổi dấu $A - B = -(B - A)$ để làm xuất hiện nhân tử chung.
! 2) <b>Sử dụng hằng đẳng thức:</b> vận dụng 7 hằng đẳng thức đáng nhớ theo chiều từ tổng sang tích (đặc biệt là $A^2 - B^2$, $(A \pm B)^2$, $(A \pm B)^3$, $A^3 \pm B^3$).
! 3) <b>Nhóm hạng tử:</b> nhóm các hạng tử một cách thích hợp để mỗi nhóm có thể đặt nhân tử chung hoặc áp dụng hằng đẳng thức, sau đó tiếp tục xuất hiện nhân tử chung toàn bài hoặc hằng đẳng thức mới.
- <b>Quy trình vàng (phối hợp nhiều phương pháp):</b>
- Bước 1: Luôn kiểm tra xem có <b>nhân tử chung</b> cho toàn bộ đa thức hay không — nếu có, đặt ra ngoài trước!
- Bước 2: Quan sát phần còn lại xem có dạng <b>hằng đẳng thức</b> nào không.
- Bước 3: Nếu chưa có, thử <b>nhóm hạng tử</b> (nhóm 2–2, hoặc nhóm 3–1 tạo thành $A^2 - B^2$).
- Bước 4: Kiểm tra từng nhân tử trong kết quả xem còn phân tích tiếp được nữa không (phải phân tích triệt để).
### 2. Ví dụ minh hoạ
?? Phân tích thành nhân tử bằng cách đặt nhân tử chung: a) $6x^3y - 9x^2y^2 + 3x^2y$; b) $x(x - 3) + 2(3 - x)$.
=> a) Nhân tử chung: ƯCLN$(6, 9, 3) = 3$; biến chung $x^2y$.
=> $6x^3y - 9x^2y^2 + 3x^2y = 3x^2y(2x - 3y + 1)$.
=> b) Đổi dấu $(3 - x) = -(x - 3)$ để xuất hiện nhân tử chung $(x - 3)$:
=> $x(x - 3) + 2(3 - x) = x(x - 3) - 2(x - 3) = (x - 3)(x - 2)$.
?? Phân tích thành nhân tử bằng hằng đẳng thức: a) $4x^2 - 9y^2$; b) $x^2 - 6x + 9$; c) $x^3 - 27$.
=> a) $4x^2 - 9y^2 = (2x)^2 - (3y)^2 = (2x - 3y)(2x + 3y)$.
=> b) $x^2 - 6x + 9 = x^2 - 2 \cdot x \cdot 3 + 3^2 = (x - 3)^2$.
=> c) $x^3 - 27 = x^3 - 3^3 = (x - 3)(x^2 + 3x + 9)$.
?? Phân tích thành nhân tử bằng phương pháp nhóm hạng tử: a) $x^2 - xy + 3x - 3y$; b) $x^2 - 2xy + y^2 - 16$.
=> a) Nhóm 2–2: $(x^2 - xy) + (3x - 3y) = x(x - y) + 3(x - y) = (x - y)(x + 3)$.
=> b) Nhóm 3–1 để tạo hằng đẳng thức: $(x^2 - 2xy + y^2) - 16 = (x - y)^2 - 4^2$.
=> Áp dụng hiệu hai bình phương: $= (x - y - 4)(x - y + 4)$.
?? Phân tích triệt để thành nhân tử và tìm $x$: a) $2x^3 - 8x$; b) Tìm $x$ biết $x^2 - 5x = 0$.
=> a) Bước 1 đặt nhân tử chung $2x$: $2x^3 - 8x = 2x(x^2 - 4)$.
=> Bước 2 dùng hiệu hai bình phương: $= 2x(x - 2)(x + 2)$.
=> b) Phân tích vế trái: $x^2 - 5x = 0 \Rightarrow x(x - 5) = 0$.
=> Suy ra $x = 0$ hoặc $x - 5 = 0 \Rightarrow x = 0$ hoặc $x = 5$.
### 3. Lỗi hay gặp
x Đặt nhân tử chung xong bỏ mất số $1$: viết $3x^2y + 6x^3y = 3x^2y(2x)$. Đúng: $3x^2y(1 + 2x)$.
x Phân tích chưa triệt để: dừng lại ở $2x(x^2 - 4)$ mà quên phân tích tiếp $x^2 - 4 = (x - 2)(x + 2)$.
x Khi tìm $x$ từ $x^2 - 5x = 0$, chia cả hai vế cho $x$ dẫn đến mất nghiệm $x = 0$. Phải đưa về tích $x(x - 5) = 0$.
### 4. Mẹo nhớ
> Thứ tự ưu tiên bất di bất dịch: "<b>Chung trước → Hằng sau → Nhóm cuối</b>" (đặt nhân tử chung, rồi hằng đẳng thức, rồi nhóm hạng tử).
> Gặp 4 hạng tử: thử nhóm 2–2 (nếu có nhân tử chung) hoặc nhóm 3–1 (nếu thấy 3 hạng tử tạo thành $(A \pm B)^2$ và hạng tử còn lại là $-C^2$).

# Chương III. Tứ giác
## Bài 10. Tứ giác
### 1. Lý thuyết trọng tâm
! <b>Tứ giác $ABCD$</b> là hình gồm bốn đoạn thẳng $AB,\ BC,\ CD,\ DA$, trong đó không có hai đoạn thẳng nào cùng nằm trên một đường thẳng.
! <b>Tứ giác lồi</b> là tứ giác mà hai đỉnh thuộc một cạnh bất kì luôn nằm về <b>một phía</b> của đường thẳng đi qua hai đỉnh còn lại. (Từ đây về sau, khi nói đến tứ giác mà không chú thích gì thêm, ta hiểu đó là tứ giác lồi.)
- Các yếu tố cơ bản của tứ giác $ABCD$:
- Bốn đỉnh: $A,\ B,\ C,\ D$. Hai đỉnh không cùng thuộc một cạnh gọi là hai <b>đỉnh đối nhau</b> ($A$ và $C$; $B$ và $D$).
- Bốn cạnh: $AB,\ BC,\ CD,\ DA$. Hai cạnh không có chung đỉnh gọi là hai <b>cạnh đối nhau</b> ($AB$ và $CD$; $BC$ và $AD$).
- Hai <b>đường chéo</b>: $AC$ và $BD$ (nối hai đỉnh đối nhau).
- Bốn góc: $\widehat{A},\ \widehat{B},\ \widehat{C},\ \widehat{D}$. Hai góc tại hai đỉnh đối nhau gọi là hai <b>góc đối nhau</b> ($\widehat{A}$ và $\widehat{C}$; $\widehat{B}$ và $\widehat{D}$).
! <b>Định lí tổng các góc của một tứ giác:</b> Tổng các góc của một tứ giác bằng $360^\circ$:
! $\widehat{A} + \widehat{B} + \widehat{C} + \widehat{D} = 360^\circ$
- Chứng minh nhanh: Kẻ đường chéo $AC$ chia tứ giác $ABCD$ thành hai tam giác $ABC$ và $ADC$, mỗi tam giác có tổng ba góc bằng $180^\circ$, nên tổng bốn góc của tứ giác bằng $180^\circ + 180^\circ = 360^\circ$.
- <b>Góc ngoài của tứ giác</b> là góc kề bù với một góc trong tại cùng một đỉnh. Tổng bốn góc ngoài tại bốn đỉnh của một tứ giác (mỗi đỉnh lấy một góc ngoài) cũng bằng $360^\circ$.
### 2. Ví dụ minh hoạ
?? Cho tứ giác $ABCD$ biết $\widehat{A} = 110^\circ$, $\widehat{B} = 85^\circ$, $\widehat{C} = 75^\circ$. Tính số đo góc $D$.
=> Theo định lí tổng các góc của tứ giác $ABCD$: $\widehat{A} + \widehat{B} + \widehat{C} + \widehat{D} = 360^\circ$.
=> Thay số: $110^\circ + 85^\circ + 75^\circ + \widehat{D} = 360^\circ$.
=> $270^\circ + \widehat{D} = 360^\circ \Rightarrow \widehat{D} = 360^\circ - 270^\circ = 90^\circ$.
?? Tìm $x$ trong tứ giác $MNPQ$ biết $\widehat{M} = x$, $\widehat{N} = 2x$, $\widehat{P} = 3x$, $\widehat{Q} = 4x$.
=> Tổng bốn góc bằng $360^\circ$: $x + 2x + 3x + 4x = 360^\circ$.
=> $10x = 360^\circ \Rightarrow x = 36^\circ$.
=> Suy ra $\widehat{M} = 36^\circ$; $\widehat{N} = 72^\circ$; $\widehat{P} = 108^\circ$; $\widehat{Q} = 144^\circ$.
?? Tứ giác $ABCD$ có góc ngoài tại đỉnh $A$ là $65^\circ$, góc ngoài tại đỉnh $B$ là $95^\circ$, góc ngoài tại đỉnh $C$ là $110^\circ$. Tính góc trong tại đỉnh $D$.
=> Tổng bốn góc ngoài tại bốn đỉnh bằng $360^\circ$, nên góc ngoài tại đỉnh $D$ là:
=> $360^\circ - (65^\circ + 95^\circ + 110^\circ) = 360^\circ - 270^\circ = 90^\circ$.
=> Góc trong $\widehat{D}$ kề bù với góc ngoài tại $D$, nên $\widehat{D} = 180^\circ - 90^\circ = 90^\circ$.
?? Có tồn tại một tứ giác có cả bốn góc đều nhọn hoặc cả bốn góc đều tù hay không? Vì sao?
=> Nếu cả bốn góc đều nhọn (mỗi góc $< 90^\circ$) thì tổng bốn góc $< 4 \cdot 90^\circ = 360^\circ$ (vô lí).
=> Nếu cả bốn góc đều tù (mỗi góc $> 90^\circ$) thì tổng bốn góc $> 4 \cdot 90^\circ = 360^\circ$ (vô lí).
=> Vậy không tồn tại tứ giác có cả bốn góc đều nhọn hoặc cả bốn góc đều tù.
### 3. Lỗi hay gặp
x Đọc sai thứ tự đỉnh tứ giác: viết tứ giác $ACBD$ thay vì $ABCD$ (các đỉnh phải đọc liên tiếp theo một vòng khép kín cùng chiều hoặc ngược chiều kim đồng hồ).
x Nhầm tổng các góc tứ giác là $180^\circ$ (nhầm với tam giác). Đúng: $360^\circ$.
### 4. Mẹo nhớ
> Tứ giác ghép từ $2$ tam giác → tổng góc bằng $2 \cdot 180^\circ = 360^\circ$.
> Đọc tên tứ giác: đi một vòng quanh chu vi, không "nhảy cóc" qua đường chéo.

## Bài 11. Hình thang cân
### 1. Lý thuyết trọng tâm
! <b>Hình thang</b> là tứ giác có <b>hai cạnh đối song song</b>.
- Hai cạnh song song gọi là <b>hai cạnh đáy</b> (đáy lớn, đáy nhỏ); hai cạnh còn lại gọi là <b>hai cạnh bên</b>.
- Tính chất góc của hình thang: hai góc kề một cạnh bên bù nhau (tổng bằng $180^\circ$, vì hai góc trong cùng phía tạo bởi hai đáy song song).
- <b>Hình thang vuông</b> là hình thang có một góc vuông.
! <b>Hình thang cân</b> là hình thang có <b>hai góc kề một đáy bằng nhau</b>.
- Nếu $ABCD$ là hình thang cân có đáy $AB \parallel CD$ thì $\widehat{C} = \widehat{D}$ và $\widehat{A} = \widehat{B}$.
! <b>Tính chất của hình thang cân:</b> Trong hình thang cân:
- 1) Hai cạnh bên <b>bằng nhau</b> ($AD = BC$).
- 2) Hai đường chéo <b>bằng nhau</b> ($AC = BD$).
! <b>Dấu hiệu nhận biết hình thang cân:</b>
- 1) Hình thang có <b>hai góc kề một đáy bằng nhau</b> là hình thang cân.
- 2) Hình thang có <b>hai đường chéo bằng nhau</b> là hình thang cân.
- Chú ý cực quan trọng: Hình thang có hai cạnh bên bằng nhau <b>chưa chắc</b> là hình thang cân! (Nó có thể là hình bình hành.)
| Dấu hiệu kiểm tra trên hình thang $ABCD$ ($AB \parallel CD$) | Có suy ra hình thang cân? |
| $\widehat{C} = \widehat{D}$ (hoặc $\widehat{A} = \widehat{B}$) | Có (định nghĩa) |
| $AC = BD$ (hai đường chéo bằng nhau) | Có (dấu hiệu 2) |
| $AD = BC$ (hai cạnh bên bằng nhau) | <b>Không chắc</b> (có thể là hình bình hành) |
### 2. Ví dụ minh hoạ
?? Cho hình thang cân $ABCD$ ($AB \parallel CD$) có $\widehat{D} = 70^\circ$. Tính số đo các góc còn lại của hình thang.
=> Vì $ABCD$ là hình thang cân đáy $AB \parallel CD$ nên hai góc kề đáy bằng nhau: $\widehat{C} = \widehat{D} = 70^\circ$.
=> Vì $AB \parallel CD$ nên $\widehat{A}$ và $\widehat{D}$ là hai góc trong cùng phía, suy ra $\widehat{A} = 180^\circ - \widehat{D} = 180^\circ - 70^\circ = 110^\circ$.
=> Tương tự (hoặc do hai góc kề đáy $AB$ bằng nhau): $\widehat{B} = \widehat{A} = 110^\circ$.
?? Cho tam giác $ABC$ cân tại $A$. Trên các cạnh bên $AB,\ AC$ lấy tương ứng các điểm $D,\ E$ sao cho $AD = AE$. Chứng minh $BDEC$ là hình thang cân.
=> Xét $\triangle ADE$ cân tại $A$ ($AD = AE$), ta có $\widehat{ADE} = \dfrac{180^\circ - \widehat{A}}{2}$.
=> Xét $\triangle ABC$ cân tại $A$, ta có $\widehat{ABC} = \dfrac{180^\circ - \widehat{A}}{2}$.
=> Suy ra $\widehat{ADE} = \widehat{ABC}$, mà hai góc này ở vị trí đồng vị nên $DE \parallel BC$.
=> Vậy $BDEC$ là hình thang; lại có $\widehat{B} = \widehat{C}$ (do $\triangle ABC$ cân tại $A$) nên $BDEC$ là hình thang cân.
?? Cho hình thang cân $ABCD$ ($AB \parallel CD$, $AB < CD$). Kẻ hai đường cao $AE$ và $BF$ xuống đáy $CD$. Chứng minh $DE = CF = \dfrac{CD - AB}{2}$.
=> Xét hai tam giác vuông $\triangle AED$ và $\triangle BFC$ (vuông tại $E$ và $F$):
=> Có $AD = BC$ (hai cạnh bên hình thang cân) và $\widehat{D} = \widehat{C}$ (hai góc kề đáy).
=> Suy ra $\triangle AED = \triangle BFC$ (cạnh huyền – góc nhọn) $\Rightarrow DE = CF$.
=> Mặt khác, tứ giác $ABFE$ có $AB \parallel EF$ và $AE \parallel BF$ (cùng vuông góc $CD$) nên $EF = AB$.
=> Do $DE + EF + FC = CD$ và $DE = CF$, ta có $2DE + AB = CD \Rightarrow DE = CF = \dfrac{CD - AB}{2}$.
### 3. Lỗi hay gặp
x Dùng "hình thang có hai cạnh bên bằng nhau" để kết luận hình thang cân. Điều này <b>sai</b> vì hình bình hành cũng là hình thang có hai cạnh bên bằng nhau nhưng không cân (trừ khi là hình chữ nhật).
x Nhầm hai góc bằng nhau là hai góc kề cạnh bên thay vì kề đáy: trong hình thang cân $AB \parallel CD$, $\widehat{A} = \widehat{B}$ và $\widehat{C} = \widehat{D}$, còn $\widehat{A} + \widehat{D} = 180^\circ$.
### 4. Mẹo nhớ
> Hình thang cân: "<b>Đáy song song – Góc đáy bằng – Cạnh bên bằng – Chéo cũng bằng</b>".
> Chứng minh hình thang cân: chỉ dùng <b>góc đáy bằng nhau</b> hoặc <b>đường chéo bằng nhau</b>; TUYỆT ĐỐI không dùng cạnh bên bằng nhau!

## Bài 12. Hình bình hành
### 1. Lý thuyết trọng tâm
! <b>Hình bình hành</b> là tứ giác có <b>các cạnh đối song song</b>.
- Tứ giác $ABCD$ là hình bình hành $\Leftrightarrow AB \parallel CD$ và $AD \parallel BC$.
- Lưu ý: Hình bình hành là một dạng đặc biệt của hình thang (có cả hai cặp cạnh đối song song).
! <b>Tính chất của hình bình hành:</b> Trong hình bình hành:
- 1) Các <b>cạnh đối bằng nhau</b> ($AB = CD$, $AD = BC$).
- 2) Các <b>góc đối bằng nhau</b> ($\widehat{A} = \widehat{C}$, $\widehat{B} = \widehat{D}$). (Ngoài ra, hai góc kề một cạnh bù nhau: $\widehat{A} + \widehat{B} = 180^\circ$.)
- 3) Hai đường chéo <b>cắt nhau tại trung điểm của mỗi đường</b> (nếu $O = AC \cap BD$ thì $OA = OC$ và $OB = OD$).
! <b>5 dấu hiệu nhận biết hình bình hành:</b> Một tứ giác là hình bình hành nếu có một trong các điều kiện sau:
- 1) Các cạnh đối <b>song song</b> (định nghĩa).
- 2) Các cạnh đối <b>bằng nhau</b> ($AB = CD$ và $AD = BC$).
- 3) <b>Một cặp cạnh đối song song và bằng nhau</b> ($AB \parallel CD$ và $AB = CD$).
- 4) Các góc đối <b>bằng nhau</b> ($\widehat{A} = \widehat{C}$ và $\widehat{B} = \widehat{D}$).
- 5) Hai đường chéo <b>cắt nhau tại trung điểm của mỗi đường</b>.
### 2. Ví dụ minh hoạ
?? Cho hình bình hành $ABCD$ có $\widehat{A} = 115^\circ$ và chu vi bằng $30\text{ cm}$, biết $AB = 9\text{ cm}$. Tính các góc còn lại và độ dài các cạnh còn lại.
=> Vì $ABCD$ là hình bình hành nên các góc đối bằng nhau: $\widehat{C} = \widehat{A} = 115^\circ$.
=> Hai góc kề bù nhau: $\widehat{B} = 180^\circ - \widehat{A} = 180^\circ - 115^\circ = 65^\circ$; suy ra $\widehat{D} = \widehat{B} = 65^\circ$.
=> Các cạnh đối bằng nhau: $CD = AB = 9\text{ cm}$, $AD = BC$.
=> Chu vi: $2(AB + BC) = 30 \Rightarrow AB + BC = 15 \Rightarrow BC = 15 - 9 = 6\text{ cm}$, vậy $AD = BC = 6\text{ cm}$.
?? Cho hình bình hành $ABCD$. Gọi $E,\ F$ lần lượt là trung điểm của $AB$ và $CD$. Chứng minh tứ giác $AECF$ là hình bình hành.
=> Vì $ABCD$ là hình bình hành nên $AB \parallel CD$ và $AB = CD$.
=> Do $E \in AB$, $F \in CD$ nên $AE \parallel CF$.
=> Lại có $AE = \dfrac{1}{2}AB$ và $CF = \dfrac{1}{2}CD$ (vì $E, F$ là trung điểm), mà $AB = CD$ nên $AE = CF$.
=> Tứ giác $AECF$ có một cặp cạnh đối $AE$ và $CF$ vừa song song vừa bằng nhau nên $AECF$ là hình bình hành (dấu hiệu 3).
?? Cho tam giác $ABC$, $M$ là trung điểm của $BC$. Trên tia đối của tia $MA$ lấy điểm $D$ sao cho $MD = MA$. Chứng minh $ABDC$ là hình bình hành.
=> Xét tứ giác $ABDC$ có hai đường chéo là $AD$ và $BC$.
=> Theo giả thiết, $M$ là trung điểm của $BC$ và $MA = MD$ (với $M$ nằm giữa $A$ và $D$) nên $M$ cũng là trung điểm của $AD$.
=> Vậy hai đường chéo $AD$ và $BC$ cắt nhau tại trung điểm $M$ của mỗi đường.
=> Suy ra $ABDC$ là hình bình hành (dấu hiệu 5).
### 3. Lỗi hay gặp
x Nhầm dấu hiệu 3: cho rằng tứ giác có "một cặp cạnh đối song song và <b>cặp cạnh đối kia</b> bằng nhau" là hình bình hành. Điều này <b>sai</b> (đó có thể là hình thang cân!). Phải là <b>cùng một cặp cạnh đối</b> vừa song song vừa bằng nhau.
x Cho rằng hai đường chéo hình bình hành bằng nhau hoặc vuông góc. (Đường chéo hình bình hành chỉ cắt nhau tại trung điểm mỗi đường, KHÔNG nhất thiết bằng nhau hay vuông góc.)
### 4. Mẹo nhớ
> 5 dấu hiệu hình bình hành tóm gọn: <b>Song – Bằng – Vừa song vừa bằng – Góc đối bằng – Chéo trung điểm</b>.
> Trong bài tập chứng minh hình bình hành, dấu hiệu <b>3</b> (1 cặp cạnh song song và bằng nhau) và dấu hiệu <b>5</b> (hai đường chéo cắt nhau tại trung điểm) là hai công cụ dùng nhiều nhất.

## Bài 13. Hình chữ nhật
### 1. Lý thuyết trọng tâm
! <b>Hình chữ nhật</b> là tứ giác có <b>bốn góc vuông</b> ($\widehat{A} = \widehat{B} = \widehat{C} = \widehat{D} = 90^\circ$).
- Nhận xét: Hình chữ nhật vừa là <b>hình bình hành</b>, vừa là <b>hình thang cân</b> nên có đầy đủ mọi tính chất của cả hai hình này.
! <b>Tính chất của hình chữ nhật:</b>
- Các cạnh đối song song và bằng nhau.
- Bốn góc đều bằng $90^\circ$.
- Hai đường chéo <b>bằng nhau và cắt nhau tại trung điểm của mỗi đường</b>: $AC = BD$ và $OA = OB = OC = OD$.
! <b>Ứng dụng vào tam giác vuông (cực kì quan trọng):</b>
- 1) Trong tam giác vuông, <b>đường trung tuyến ứng với cạnh huyền bằng nửa cạnh huyền</b>: nếu $\triangle ABC$ vuông tại $A$ có $AM$ là trung tuyến thì $AM = \dfrac{1}{2}BC = MB = MC$.
- 2) <b>Định lí đảo:</b> Nếu một tam giác có đường trung tuyến ứng với một cạnh bằng nửa cạnh ấy thì tam giác đó là <b>tam giác vuông</b> (vuông tại đỉnh xuất phát đường trung tuyến).
! <b>4 dấu hiệu nhận biết hình chữ nhật:</b>
- 1) Tứ giác có <b>ba góc vuông</b> là hình chữ nhật (góc thứ tư tự động bằng $360^\circ - 270^\circ = 90^\circ$).
- 2) Hình thang cân có <b>một góc vuông</b> là hình chữ nhật.
- 3) Hình bình hành có <b>một góc vuông</b> là hình chữ nhật.
- 4) Hình bình hành có <b>hai đường chéo bằng nhau</b> là hình chữ nhật.
### 2. Ví dụ minh hoạ
?? Cho hình chữ nhật $ABCD$ có $AB = 8\text{ cm}$, $BC = 6\text{ cm}$. Gọi $O$ là giao điểm hai đường chéo. Tính độ dài $AC$, $BD$ và $OA$.
=> Xét $\triangle ABC$ vuông tại $B$, theo định lí Pythagore:
=> $AC^2 = AB^2 + BC^2 = 8^2 + 6^2 = 64 + 36 = 100 \Rightarrow AC = 10\text{ cm}$.
=> Vì $ABCD$ là hình chữ nhật nên hai đường chéo bằng nhau: $BD = AC = 10\text{ cm}$.
=> Hai đường chéo cắt nhau tại trung điểm $O$ nên $OA = \dfrac{1}{2}AC = 5\text{ cm}$.
?? Cho $\triangle ABC$ vuông tại $A$ có $AB = 5\text{ cm}$, $AC = 12\text{ cm}$. Tính độ dài đường trung tuyến $AM$ ứng với cạnh huyền $BC$.
=> Áp dụng định lí Pythagore cho $\triangle ABC$ vuông tại $A$:
=> $BC^2 = AB^2 + AC^2 = 5^2 + 12^2 = 25 + 144 = 169 \Rightarrow BC = 13\text{ cm}$.
=> Vì $AM$ là đường trung tuyến ứng với cạnh huyền $BC$ nên $AM = \dfrac{1}{2}BC = \dfrac{13}{2} = 6{,}5\text{ cm}$.
?? Cho $\triangle ABC$ cân tại $A$, đường cao $AH$. Gọi $I$ là trung điểm của $AC$, lấy điểm $D$ đối xứng với $H$ qua $I$. Chứng minh tứ giác $AHCD$ là hình chữ nhật.
=> Xét tứ giác $AHCD$ có hai đường chéo $AC$ và $HD$.
=> Vì $I$ là trung điểm của $AC$ và $D$ đối xứng $H$ qua $I$ ($I$ cũng là trung điểm $HD$) nên $AHCD$ là hình bình hành.
=> Lại có $AH \perp BC$ nên $\widehat{AHC} = 90^\circ$.
=> Hình bình hành $AHCD$ có một góc vuông nên $AHCD$ là hình chữ nhật (dấu hiệu 3).
### 3. Lỗi hay gặp
x Cho rằng "tứ giác có hai đường chéo bằng nhau là hình chữ nhật" (sai, thiếu điều kiện cắt nhau tại trung điểm mỗi đường — hình thang cân cũng có hai đường chéo bằng nhau!).
x Khi dùng tính chất trung tuyến ứng với cạnh huyền, áp dụng nhầm cho đường trung tuyến ứng với cạnh góc vuông. Chỉ đúng cho <b>cạnh huyền</b>!
### 4. Mẹo nhớ
> Chứng minh hình chữ nhật hay dùng nhất: "<b>Tứ giác + 3 góc vuông</b>" hoặc "<b>Hình bình hành + 1 góc vuông (hoặc 2 đường chéo bằng nhau)</b>".
> Tam giác vuông + trung điểm cạnh huyền → nối lại tạo ngay $3$ đoạn bằng nhau ($MA = MB = MC$).

## Bài 14. Hình thoi và hình vuông
### 1. Lý thuyết trọng tâm
! <b>Hình thoi</b> là tứ giác có <b>bốn cạnh bằng nhau</b> ($AB = BC = CD = DA$).
- Hình thoi cũng là một hình bình hành nên có đủ mọi tính chất của hình bình hành.
! <b>Tính chất đặc trưng của hình thoi:</b> Trong hình thoi, hai đường chéo:
- 1) <b>Vuông góc</b> với nhau ($AC \perp BD$).
- 2) Là các <b>đường phân giác</b> của các góc của hình thoi.
- (Và đương nhiên vẫn cắt nhau tại trung điểm của mỗi đường.)
! <b>4 dấu hiệu nhận biết hình thoi:</b>
- 1) Tứ giác có <b>bốn cạnh bằng nhau</b>.
- 2) Hình bình hành có <b>hai cạnh kề bằng nhau</b>.
- 3) Hình bình hành có <b>hai đường chéo vuông góc</b> với nhau.
- 4) Hình bình hành có <b>một đường chéo là đường phân giác</b> của một góc.
! <b>Hình vuông</b> là tứ giác có <b>bốn góc vuông và bốn cạnh bằng nhau</b>.
- Hình vuông vừa là <b>hình chữ nhật</b>, vừa là <b>hình thoi</b> nên có <b>tất cả các tính chất</b> của hình chữ nhật và hình thoi: bốn cạnh bằng nhau, bốn góc bằng $90^\circ$, hai đường chéo bằng nhau, vuông góc với nhau, cắt nhau tại trung điểm mỗi đường và là đường phân giác các góc (tạo góc $45^\circ$ với mỗi cạnh).
! <b>5 dấu hiệu nhận biết hình vuông:</b>
- Từ hình chữ nhật (thêm 1 yếu tố của hình thoi):
- 1) Hình chữ nhật có <b>hai cạnh kề bằng nhau</b>.
- 2) Hình chữ nhật có <b>hai đường chéo vuông góc</b> với nhau.
- 3) Hình chữ nhật có <b>một đường chéo là đường phân giác</b> của một góc.
- Từ hình thoi (thêm 1 yếu tố của hình chữ nhật):
- 4) Hình thoi có <b>một góc vuông</b>.
- 5) Hình thoi có <b>hai đường chéo bằng nhau</b>.
| Hình | Cạnh | Góc | Hai đường chéo |
| Hình thang cân | Hai đáy song song, 2 cạnh bên bằng nhau | Hai góc kề đáy bằng nhau | Bằng nhau |
| Hình bình hành | Cạnh đối song song và bằng nhau | Góc đối bằng nhau | Cắt nhau tại trung điểm mỗi đường |
| Hình chữ nhật | Cạnh đối song song và bằng nhau | 4 góc vuông | Bằng nhau, cắt nhau tại trung điểm |
| Hình thoi | 4 cạnh bằng nhau | Góc đối bằng nhau | Vuông góc, cắt nhau tại trung điểm, là phân giác |
| Hình vuông | 4 cạnh bằng nhau | 4 góc vuông | Bằng nhau, vuông góc, cắt tại trung điểm, là phân giác |
### 2. Ví dụ minh hoạ
?? Cho hình thoi $ABCD$ có độ dài hai đường chéo là $AC = 16\text{ cm}$ và $BD = 12\text{ cm}$. Tính độ dài cạnh của hình thoi và diện tích hình thoi.
=> Gọi $O$ là giao điểm hai đường chéo. Vì $ABCD$ là hình thoi nên $AC \perp BD$ tại $O$ và $O$ là trung điểm mỗi đường chéo.
=> Suy ra $OA = \dfrac{16}{2} = 8\text{ cm}$ và $OB = \dfrac{12}{2} = 6\text{ cm}$.
=> Xét $\triangle AOB$ vuông tại $O$, theo định lí Pythagore: $AB^2 = OA^2 + OB^2 = 8^2 + 6^2 = 100 \Rightarrow AB = 10\text{ cm}$.
=> Diện tích hình thoi: $S = \dfrac{1}{2}AC \cdot BD = \dfrac{1}{2} \cdot 16 \cdot 12 = 96\text{ cm}^2$.
?? Cho hình vuông $ABCD$ có cạnh bằng $a = 5\text{ cm}$. Tính độ dài đường chéo $AC$.
=> Xét $\triangle ABC$ vuông cân tại $B$ ($AB = BC = 5\text{ cm}$).
=> Theo định lí Pythagore: $AC^2 = AB^2 + BC^2 = 5^2 + 5^2 = 50$.
=> Vậy $AC = \sqrt{50} = 5\sqrt{2}\text{ cm}$ (tổng quát: đường chéo hình vuông cạnh $a$ là $a\sqrt{2}$).
?? Cho $\triangle ABC$ vuông tại $A$, tia phân giác của $\widehat{A}$ cắt $BC$ tại $D$. Từ $D$ kẻ $DE \perp AB$ ($E \in AB$) và $DF \perp AC$ ($F \in AC$). Chứng minh tứ giác $AEDF$ là hình vuông.
=> Xét tứ giác $AEDF$ có $\widehat{A} = 90^\circ$, $\widehat{E} = 90^\circ$, $\widehat{F} = 90^\circ$ (ba góc vuông) nên $AEDF$ là hình chữ nhật.
=> Lại có $AD$ là đường phân giác của $\widehat{EAF}$ (theo giả thiết).
=> Hình chữ nhật $AEDF$ có một đường chéo là đường phân giác của một góc nên $AEDF$ là hình vuông (dấu hiệu 3).
### 3. Lỗi hay gặp
x Nhầm "tứ giác có hai đường chéo vuông góc là hình thoi" (sai — cần thêm điều kiện cắt nhau tại trung điểm mỗi đường, tức là <b>hình bình hành</b> có hai đường chéo vuông góc).
x Nhầm lẫn giữa dấu hiệu hình chữ nhật và hình thoi: đường chéo <b>bằng nhau</b> → hình chữ nhật; đường chéo <b>vuông góc</b> → hình thoi; <b>cả hai</b> → hình vuông.
### 4. Mẹo nhớ
> Công thức "cộng hình": <b>Hình vuông = Hình chữ nhật + Hình thoi</b>. Muốn chứng minh hình vuông, chỉ cần chứng minh là hình chữ nhật rồi thêm 1 tính chất của hình thoi (hoặc ngược lại).
> Mẹo đường chéo trên hình bình hành: <b>Bằng → Chữ nhật</b>; <b>Vuông → Thoi</b>; <b>Vừa bằng vừa vuông → Vuông</b>.
`});
