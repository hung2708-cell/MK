(window.DETAIL_SRC = window.DETAIL_SRC || []).push({
  key: '9|Toán',
  order: 1,
  text: String.raw`
# Chương I. Phương trình và hệ hai phương trình bậc nhất hai ẩn
## Bài 1. Khái niệm phương trình và hệ hai phương trình bậc nhất hai ẩn
### 1. Lý thuyết trọng tâm
! <b>Phương trình bậc nhất hai ẩn</b> $x$ và $y$ là hệ thức dạng $ax + by = c$, trong đó $a, b, c$ là các số đã biết ($a \ne 0$ hoặc $b \ne 0$).
- Nếu tại $x = x_0$ và $y = y_0$, giá trị hai vế của phương trình bằng nhau ($ax_0 + by_0 = c$) thì cặp số $(x_0; y_0)$ gọi là một <b>nghiệm</b> của phương trình $ax + by = c$.
- Mỗi phương trình bậc nhất hai ẩn đều có <b>vô số nghiệm</b>. Tập nghiệm của nó được biểu diễn trên mặt phẳng toạ độ $Oxy$ bởi một <b>đường thẳng</b>:
| Trường hợp | Dạng phương trình | Công thức nghiệm tổng quát | Hình ảnh đường thẳng trên $Oxy$ |
| $a \ne 0$ và $b \ne 0$ | $ax + by = c$ | $(x;\ -\dfrac{a}{b}x + \dfrac{c}{b})$ với $x \in \mathbb{R}$ | Đường thẳng $y = -\dfrac{a}{b}x + \dfrac{c}{b}$ cắt cả hai trục toạ độ |
| $a = 0$ và $b \ne 0$ | $0x + by = c$ | $(x;\ \dfrac{c}{b})$ với $x \in \mathbb{R}$ | Đường thẳng $y = \dfrac{c}{b}$ song song (hoặc trùng) trục hoành $Ox$ |
| $a \ne 0$ và $b = 0$ | $ax + 0y = c$ | $(\dfrac{c}{a};\ y)$ với $y \in \mathbb{R}$ | Đường thẳng $x = \dfrac{c}{a}$ song song (hoặc trùng) trục tung $Oy$ |
! <b>Hệ hai phương trình bậc nhất hai ẩn</b> có dạng $\begin{cases} ax + by = c \\ a'x + b'y = c' \end{cases}$, trong đó mỗi phương trình đều là phương trình bậc nhất hai ẩn.
- Nếu cặp số $(x_0; y_0)$ là nghiệm chung của cả hai phương trình trong hệ thì $(x_0; y_0)$ gọi là một <b>nghiệm của hệ phương trình</b>.
- <b>Giải hệ phương trình</b> là tìm tất cả các nghiệm của hệ phương trình đó.
### 2. Ví dụ minh hoạ
?? Trong các phương trình sau, phương trình nào là phương trình bậc nhất hai ẩn? Xác định các hệ số $a, b, c$: a) $2x - 3y = 5$; b) $0x + 4y = -8$; c) $0x + 0y = 3$; d) $x^2 + y = 1$.
=> a) $2x - 3y = 5$ là phương trình bậc nhất hai ẩn với $a = 2$, $b = -3$, $c = 5$.
=> b) $0x + 4y = -8$ là phương trình bậc nhất hai ẩn với $a = 0$, $b = 4$, $c = -8$ (vì $b \ne 0$).
=> c) $0x + 0y = 3$ không phải phương trình bậc nhất hai ẩn vì $a = 0$ và $b = 0$.
=> d) $x^2 + y = 1$ không phải phương trình bậc nhất hai ẩn vì có bậc 2 đối với ẩn $x$.
?? Cho phương trình $2x - y = 3$. a) Kiểm tra cặp số $(2; 1)$ và $(-1; 5)$ có phải nghiệm của phương trình không? b) Viết công thức nghiệm tổng quát và chỉ ra 2 nghiệm của phương trình.
=> a) Thay $x = 2, y = 1$ vào vế trái: $2 \cdot 2 - 1 = 3$ (bằng vế phải) nên $(2; 1)$ là nghiệm.
=> Thay $x = -1, y = 5$ vào vế trái: $2 \cdot (-1) - 5 = -7 \ne 3$ nên $(-1; 5)$ không phải là nghiệm.
=> b) Từ $2x - y = 3$ suy ra $y = 2x - 3$. Công thức nghiệm tổng quát là $(x;\ 2x - 3)$ với $x \in \mathbb{R}$.
=> Chọn $x = 0 \Rightarrow y = -3$; chọn $x = 1 \Rightarrow y = -1$. Hai nghiệm là $(0; -3)$ và $(1; -1)$.
?? Biểu diễn tất cả các nghiệm của các phương trình sau trên mặt phẳng toạ độ $Oxy$: a) $x + 2y = 4$; b) $0x + 3y = 6$; c) $2x + 0y = -4$.
=> a) $x + 2y = 4 \Leftrightarrow y = -\dfrac{1}{2}x + 2$. Tập nghiệm là đường thẳng đi qua hai điểm $(0; 2)$ và $(4; 0)$.
=> b) $0x + 3y = 6 \Leftrightarrow y = 2$. Tập nghiệm là đường thẳng đi qua điểm $(0; 2)$ và song song với trục hoành $Ox$.
=> c) $2x + 0y = -4 \Leftrightarrow x = -2$. Tập nghiệm là đường thẳng đi qua điểm $(-2; 0)$ và song song với trục tung $Oy$.
?? Kiểm tra cặp số $(1; -2)$ có phải là nghiệm của hệ phương trình $\begin{cases} 3x + y = 1 \\ x - 2y = 5 \end{cases}$ không?
=> Thay $x = 1, y = -2$ vào phương trình thứ nhất: $3 \cdot 1 + (-2) = 1$ (đúng).
=> Thay $x = 1, y = -2$ vào phương trình thứ hai: $1 - 2 \cdot (-2) = 1 + 4 = 5$ (đúng).
=> Cặp số $(1; -2)$ thoả mãn cả hai phương trình nên là nghiệm của hệ phương trình đã cho.
### 3. Lỗi hay gặp
x Viết ngược thứ tự cặp nghiệm $(y_0; x_0)$ thay vì $(x_0; y_0)$. Trong cặp số $(x_0; y_0)$, số viết trước luôn là giá trị của $x$, số viết sau là giá trị của $y$.
x Cho rằng $0x + 2y = 6$ không phải phương trình bậc nhất hai ẩn. Chỉ cần <b>ít nhất một</b> trong hai hệ số $a, b$ khác 0 là đủ.
x Chỉ thay cặp số vào một phương trình rồi vội kết luận là nghiệm của cả hệ. Phải kiểm tra đúng ở <b>cả hai</b> phương trình.
### 4. Mẹo nhớ
> Cặp nghiệm $(x_0; y_0)$ nhớ theo thứ tự bảng chữ cái: <b>x trước, y sau</b>.
> Đường thẳng $x = m$ song song (hoặc trùng) trục $Oy$; đường thẳng $y = n$ song song (hoặc trùng) trục $Ox$.

## Bài 2. Giải hệ hai phương trình bậc nhất hai ẩn
### 1. Lý thuyết trọng tâm
! <b>Phương pháp thế</b> gồm 2 bước:
- Bước 1: Từ một phương trình của hệ, biểu diễn một ẩn theo ẩn kia rồi thế vào phương trình còn lại để được một phương trình mới chỉ còn một ẩn.
- Bước 2: Giải phương trình một ẩn vừa có, rồi từ đó suy ra nghiệm của hệ đã cho.
! <b>Phương pháp cộng đại số</b> gồm 3 bước:
- Bước 1: Nhân hai vế của mỗi phương trình với một số thích hợp (nếu cần) sao cho các hệ số của một ẩn nào đó trong hai phương trình của hệ bằng nhau hoặc đối nhau.
- Bước 2: Cộng hay trừ từng vế hai phương trình của hệ để được một phương trình mới chỉ còn một ẩn.
- Bước 3: Giải phương trình một ẩn vừa thu được, rồi thay vào một trong hai phương trình ban đầu để tìm ẩn còn lại.
- Khi giải hệ bằng phương pháp thế hoặc cộng đại số, xét phương trình một ẩn thu được:
| Phương trình một ẩn thu được | Kết luận về nghiệm của hệ |
| Có nghiệm duy nhất $x = x_0$ (hoặc $y = y_0$) | Hệ có <b>nghiệm duy nhất</b> $(x_0; y_0)$ |
| Dạng $0x = m$ với $m \ne 0$ (vô nghiệm) | Hệ <b>vô nghiệm</b> |
| Dạng $0x = 0$ (đúng với mọi $x \in \mathbb{R}$) | Hệ có <b>vô số nghiệm</b> (biểu diễn nghiệm tổng quát theo một ẩn) |
- <b>Tìm nghiệm bằng máy tính cầm tay (MTCT)</b>: đưa hệ về đúng dạng chuẩn $\begin{cases} ax + by = c \\ a'x + b'y = c' \end{cases}$, chọn chế độ giải hệ phương trình 2 ẩn, nhập lần lượt các hệ số $a, b, c, a', b', c'$ rồi bấm dấu "=".
### 2. Ví dụ minh hoạ
?? Giải hệ phương trình bằng phương pháp thế: $\begin{cases} x - 2y = 3 \\ 2x + 3y = -1 \end{cases}$.
=> Từ phương trình thứ nhất suy ra $x = 2y + 3$.
=> Thế $x = 2y + 3$ vào phương trình thứ hai: $2(2y + 3) + 3y = -1 \Leftrightarrow 4y + 6 + 3y = -1 \Leftrightarrow 7y = -7 \Leftrightarrow y = -1$.
=> Thay $y = -1$ vào $x = 2y + 3$ được $x = 2(-1) + 3 = 1$.
=> Vậy hệ phương trình có nghiệm duy nhất là $(1; -1)$.
?? Giải hệ phương trình bằng phương pháp cộng đại số: $\begin{cases} 2x + 3y = 7 \\ 3x - 2y = 4 \end{cases}$.
=> Nhân hai vế phương trình thứ nhất với 2 và phương trình thứ hai với 3 để hệ số của $y$ đối nhau: $\begin{cases} 4x + 6y = 14 \\ 9x - 6y = 12 \end{cases}$.
=> Cộng từng vế hai phương trình: $(4x + 9x) + (6y - 6y) = 14 + 12 \Leftrightarrow 13x = 26 \Leftrightarrow x = 2$.
=> Thay $x = 2$ vào phương trình $2x + 3y = 7$: $2 \cdot 2 + 3y = 7 \Leftrightarrow 3y = 3 \Leftrightarrow y = 1$.
=> Vậy hệ có nghiệm duy nhất là $(2; 1)$.
?? Giải các hệ phương trình sau: a) $\begin{cases} x - 2y = 3 \\ -2x + 4y = 1 \end{cases}$; b) $\begin{cases} 2x - y = 1 \\ 4x - 2y = 2 \end{cases}$.
=> a) Nhân phương trình thứ nhất với 2: $\begin{cases} 2x - 4y = 6 \\ -2x + 4y = 1 \end{cases}$. Cộng từng vế được $0x + 0y = 7$ (vô lí). Vậy hệ vô nghiệm.
=> b) Từ phương trình thứ nhất: $y = 2x - 1$. Thế vào phương trình thứ hai: $4x - 2(2x - 1) = 2 \Leftrightarrow 0x = 0$ (luôn đúng với mọi $x \in \mathbb{R}$).
=> Vậy hệ có vô số nghiệm dạng $(x;\ 2x - 1)$ với $x \in \mathbb{R}$.
?? Giải hệ phương trình bằng cách đặt ẩn phụ: $\begin{cases} \dfrac{2}{x} + \dfrac{1}{y} = 5 \\ \dfrac{3}{x} - \dfrac{1}{y} = 5 \end{cases}$ (với $x \ne 0, y \ne 0$).
=> Đặt $u = \dfrac{1}{x}$ và $v = \dfrac{1}{y}$, ta được hệ $\begin{cases} 2u + v = 5 \\ 3u - v = 5 \end{cases}$.
=> Cộng từng vế hai phương trình: $5u = 10 \Leftrightarrow u = 2$. Suy ra $v = 5 - 2 \cdot 2 = 1$.
=> Trả lại ẩn ban đầu: $\dfrac{1}{x} = 2 \Rightarrow x = \dfrac{1}{2}$; $\ \dfrac{1}{y} = 1 \Rightarrow y = 1$ (thoả mãn $x \ne 0, y \ne 0$).
=> Vậy hệ phương trình có nghiệm duy nhất là $(\dfrac{1}{2};\ 1)$.
### 3. Lỗi hay gặp
x Khi nhân hai vế của một phương trình với một số $k$ nhưng quên nhân vế phải: từ $2x + 3y = 7$ nhân 2 lại viết thành $4x + 6y = 7$. Đúng: $4x + 6y = 14$.
x Khi trừ từng vế hai phương trình lại sai dấu ở số hạng mang dấu âm: $(3y) - (-2y)$ viết thành $y$ thay vì $5y$.
x Giải bằng cách đặt ẩn phụ nhưng quên trả lại ẩn ban đầu $(x; y)$ hoặc quên kiểm tra điều kiện xác định.
### 4. Mẹo nhớ
> Chọn phương pháp linh hoạt: có ẩn hệ số $1$ hoặc $-1$ → dùng <b>phương pháp thế</b>; hệ số dễ đưa về bằng/đối nhau → dùng <b>cộng đại số</b>.
> "Cùng dấu thì <b>trừ</b>, trái dấu thì <b>cộng</b>" để khử ngay một ẩn.

## Bài 3. Giải bài toán bằng cách lập hệ phương trình
### 1. Lý thuyết trọng tâm
! <b>Quy trình 3 bước giải bài toán bằng cách lập hệ phương trình</b>:
- <b>Bước 1 (Lập hệ phương trình):</b> Chọn hai ẩn biểu thị hai đại lượng chưa biết và đặt điều kiện thích hợp cho ẩn (nguyên dương, dương, nằm trong khoảng…). Biểu diễn các đại lượng chưa biết khác theo ẩn và đại lượng đã biết. Lập hai phương trình biểu thị mối quan hệ giữa các đại lượng.
- <b>Bước 2 (Giải hệ phương trình):</b> Giải hệ phương trình vừa lập bằng phương pháp thế hoặc cộng đại số.
- <b>Bước 3 (Trả lời):</b> Kiểm tra xem nghiệm tìm được có thoả mãn điều kiện của ẩn không, rồi kết luận đúng yêu cầu bài toán (kèm đơn vị).
- <b>Các công thức nền tảng thường dùng</b>:
| Dạng toán | Công thức và lưu ý quan trọng |
| Chuyển động | $s = v \cdot t$; $\ v = \dfrac{s}{t}$; $\ t = \dfrac{s}{v}$ (đổi cùng đơn vị) |
| Chuyển động dòng nước | $v_{\text{xuôi}} = v_{\text{thực}} + v_{\text{nước}}$; $\ v_{\text{ngược}} = v_{\text{thực}} - v_{\text{nước}}$ ($v_{\text{thực}} > v_{\text{nước}} > 0$) |
| Năng suất / Làm chung – riêng | Coi toàn bộ công việc là $1$; làm một mình hết $x$ giờ thì mỗi giờ làm được $\dfrac{1}{x}$ công việc |
| Tìm số tự nhiên có hai chữ số | $\overline{ab} = 10a + b$ với $a \in \{1; 2; \ldots; 9\}$, $b \in \{0; 1; \ldots; 9\}$ |
| Phần trăm / Mua bán | Tăng $p\%$ thì giá trị mới bằng $(1 + \dfrac{p}{100})$ lần ban đầu; giảm $p\%$ bằng $(1 - \dfrac{p}{100})$ lần ban đầu |
### 2. Ví dụ minh hoạ
?? Tìm một số tự nhiên có hai chữ số, biết rằng tổng hai chữ số của nó bằng 11, và nếu đổi chỗ hai chữ số cho nhau thì được số mới lớn hơn số ban đầu 27 đơn vị.
=> Gọi chữ số hàng chục là $a$, chữ số hàng đơn vị là $b$ ($a, b \in \mathbb{N}$; $1 \le a \le 9$; $0 \le b \le 9$). Số cần tìm là $\overline{ab} = 10a + b$.
=> Tổng hai chữ số bằng 11 nên: $a + b = 11$.
=> Đổi chỗ hai chữ số được số mới $\overline{ba} = 10b + a$. Theo đề bài: $(10b + a) - (10a + b) = 27 \Leftrightarrow 9b - 9a = 27 \Leftrightarrow -a + b = 3$.
=> Ta có hệ $\begin{cases} a + b = 11 \\ -a + b = 3 \end{cases}$. Cộng từng vế: $2b = 14 \Rightarrow b = 7$, suy ra $a = 11 - 7 = 4$ (thoả mãn điều kiện).
=> Vậy số cần tìm là 47.
?? Một ca nô chạy trên sông, xuôi dòng 108 km và ngược dòng 63 km mất tổng cộng 7 giờ. Lần khác, ca nô đó xuôi dòng 81 km và ngược dòng 84 km cũng mất 7 giờ. Tính vận tốc riêng của ca nô và vận tốc dòng nước.
=> Gọi vận tốc riêng của ca nô là $x$ (km/h) và vận tốc dòng nước là $y$ (km/h) với $x > y > 0$.
=> Vận tốc xuôi dòng là $x + y$ (km/h), vận tốc ngược dòng là $x - y$ (km/h).
=> Theo đề bài ta có hệ: $\begin{cases} \dfrac{108}{x + y} + \dfrac{63}{x - y} = 7 \\ \dfrac{81}{x + y} + \dfrac{84}{x - y} = 7 \end{cases}$.
=> Đặt $u = \dfrac{1}{x + y}$, $v = \dfrac{1}{x - y}$ ($u, v > 0$), ta được $\begin{cases} 108u + 63v = 7 \\ 81u + 84v = 7 \end{cases}$.
=> Nhân phương trình 1 với 4, phương trình 2 với 3: $\begin{cases} 432u + 252v = 28 \\ 243u + 252v = 21 \end{cases}$. Trừ từng vế: $189u = 7 \Rightarrow u = \dfrac{1}{27}$.
=> Thay vào phương trình 1: $108 \cdot \dfrac{1}{27} + 63v = 7 \Leftrightarrow 4 + 63v = 7 \Leftrightarrow v = \dfrac{1}{21}$.
=> Suy ra $\begin{cases} x + y = 27 \\ x - y = 21 \end{cases} \Leftrightarrow \begin{cases} x = 24 \\ y = 3 \end{cases}$ (thoả mãn $x > y > 0$).
=> Vậy vận tốc riêng của ca nô là 24 km/h và vận tốc dòng nước là 3 km/h.
?? Hai người thợ cùng làm một công việc trong 6 giờ thì xong. Nếu người thứ nhất làm trong 3 giờ và người thứ hai làm trong 4 giờ thì họ hoàn thành được $\dfrac{7}{12}$ công việc. Hỏi mỗi người làm riêng thì sau bao lâu xong công việc?
=> Gọi thời gian người thứ nhất và người thứ hai làm riêng xong công việc lần lượt là $x$ (giờ) và $y$ (giờ) ($x > 6, y > 6$).
=> Trong 1 giờ, người thứ nhất làm được $\dfrac{1}{x}$ công việc, người thứ hai làm được $\dfrac{1}{y}$ công việc.
=> Cả hai làm chung 6 giờ xong nên trong 1 giờ cả hai làm được $\dfrac{1}{6}$ công việc: $\dfrac{1}{x} + \dfrac{1}{y} = \dfrac{1}{6}$.
=> Người 1 làm 3 giờ và người 2 làm 4 giờ được $\dfrac{7}{12}$ công việc: $\dfrac{3}{x} + \dfrac{4}{y} = \dfrac{7}{12}$.
=> Đặt $u = \dfrac{1}{x}$, $v = \dfrac{1}{y}$: $\begin{cases} u + v = \dfrac{1}{6} \\ 3u + 4v = \dfrac{7}{12} \end{cases}$. Nhân phương trình 1 với 3 rồi trừ: $v = \dfrac{7}{12} - \dfrac{3}{6} = \dfrac{1}{12} \Rightarrow u = \dfrac{1}{6} - \dfrac{1}{12} = \dfrac{1}{12}$.
=> Suy ra $x = 12$, $y = 12$ (thoả mãn điều kiện).
=> Vậy mỗi người làm riêng thì sau 12 giờ sẽ xong công việc.
?? Trong tháng thứ nhất, hai tổ sản xuất được 800 chi tiết máy. Sang tháng thứ hai, tổ I vượt mức 15%, tổ II vượt mức 20% nên cuối tháng cả hai tổ sản xuất được 945 chi tiết máy. Tính số chi tiết máy mỗi tổ sản xuất trong tháng thứ nhất.
=> Gọi số chi tiết máy tổ I và tổ II sản xuất trong tháng thứ nhất lần lượt là $x$ và $y$ ($x, y \in \mathbb{N}^*$; $x, y < 800$).
=> Tháng thứ nhất: $x + y = 800$.
=> Tháng thứ hai: tổ I sản xuất $1{,}15x$, tổ II sản xuất $1{,}2y$ nên $1{,}15x + 1{,}2y = 945$.
=> Từ phương trình 1: $x = 800 - y$. Thế vào phương trình 2: $1{,}15(800 - y) + 1{,}2y = 945 \Leftrightarrow 920 + 0{,}05y = 945 \Leftrightarrow 0{,}05y = 25 \Leftrightarrow y = 500$.
=> Suy ra $x = 800 - 500 = 300$ (thoả mãn điều kiện).
=> Vậy trong tháng thứ nhất, tổ I sản xuất 300 chi tiết máy và tổ II sản xuất 500 chi tiết máy.
### 3. Lỗi hay gặp
x Quên đặt điều kiện cho ẩn (ví dụ số người, số sản phẩm phải là số nguyên dương; vận tốc xuôi/ngược dòng phải có $v_{\text{thực}} > v_{\text{nước}} > 0$).
x Không đổi thống nhất đơn vị trước khi lập phương trình (ví dụ giữ 30 phút thay vì đổi thành $\dfrac{1}{2}$ giờ khi vận tốc tính theo km/h).
x Trong toán làm chung, cộng trực tiếp thời gian $x + y = 6$ thay vì cộng năng suất $\dfrac{1}{x} + \dfrac{1}{y} = \dfrac{1}{6}$.
### 4. Mẹo nhớ
> Kẻ <b>bảng tóm tắt</b> các đại lượng (ví dụ: $s$, $v$, $t$ cho từng giai đoạn) giúp lập 2 phương trình nhanh và không sót dữ kiện.
> Luôn kiểm tra lại kết quả bằng cách đối chiếu trực tiếp với đề bài gốc (thử lại số học).

# Chương II. Phương trình và bất phương trình bậc nhất một ẩn
## Bài 4. Phương trình quy về phương trình bậc nhất một ẩn
### 1. Lý thuyết trọng tâm
! <b>Phương trình tích</b> có dạng $(ax + b)(cx + d) = 0$ (hoặc tổng quát $A(x) \cdot B(x) = 0$).
! Cách giải phương trình tích: $(ax + b)(cx + d) = 0 \Leftrightarrow ax + b = 0$ hoặc $cx + d = 0$.
- Giải hai phương trình bậc nhất $ax + b = 0$ và $cx + d = 0$, rồi lấy tất cả các nghiệm của chúng làm tập nghiệm của phương trình đã cho.
- Với các phương trình chưa có dạng tích, ta chuyển tất cả hạng tử sang vế trái (để vế phải bằng 0) rồi <b>phân tích vế trái thành nhân tử</b> (đặt nhân tử chung, dùng hằng đẳng thức, nhóm hạng tử) để đưa về phương trình tích.
! <b>Phương trình chứa ẩn ở mẫu</b>: là phương trình có chứa ẩn trong biểu thức ở mẫu thức.
- <b>Điều kiện xác định (ĐKXĐ)</b> của phương trình chứa ẩn ở mẫu là điều kiện của ẩn để <b>tất cả các mẫu thức</b> trong phương trình đều <b>khác 0</b>.
! <b>Các bước giải phương trình chứa ẩn ở mẫu</b>:
| Bước | Nội dung thực hiện |
| Bước 1 | Tìm <b>điều kiện xác định</b> của phương trình |
| Bước 2 | Quy đồng mẫu thức hai vế của phương trình rồi <b>khử mẫu</b> |
| Bước 3 | Giải phương trình vừa nhận được |
| Bước 4 | <b>Đối chiếu</b> các giá trị tìm được với ĐKXĐ và kết luận nghiệm (loại giá trị không thoả mãn ĐKXĐ) |
### 2. Ví dụ minh hoạ
?? Giải phương trình tích: $(2x - 6)(3x + 5) = 0$.
=> Phương trình tương đương với $2x - 6 = 0$ hoặc $3x + 5 = 0$.
=> Giải $2x - 6 = 0 \Leftrightarrow 2x = 6 \Leftrightarrow x = 3$.
=> Giải $3x + 5 = 0 \Leftrightarrow 3x = -5 \Leftrightarrow x = -\dfrac{5}{3}$.
=> Vậy phương trình có hai nghiệm là $x = 3$ và $x = -\dfrac{5}{3}$.
?? Giải phương trình bằng cách đưa về phương trình tích: $x^2 - 4 = (x - 2)(2x + 5)$.
=> Chuyển hết sang vế trái: $(x^2 - 4) - (x - 2)(2x + 5) = 0$.
=> Phân tích $x^2 - 4 = (x - 2)(x + 2)$ rồi đặt nhân tử chung $(x - 2)$:
=> $(x - 2)[(x + 2) - (2x + 5)] = 0 \Leftrightarrow (x - 2)(-x - 3) = 0$.
=> Suy ra $x - 2 = 0$ hoặc $-x - 3 = 0$, tức là $x = 2$ hoặc $x = -3$.
=> Vậy phương trình có hai nghiệm là $x = 2$ và $x = -3$.
?? Giải phương trình chứa ẩn ở mẫu: $\dfrac{x + 1}{x - 2} + \dfrac{2}{x} = 1$.
=> ĐKXĐ: $x - 2 \ne 0$ và $x \ne 0$, tức là $x \ne 2$ và $x \ne 0$.
=> Mẫu thức chung là $x(x - 2)$. Quy đồng và khử mẫu hai vế:
=> $x(x + 1) + 2(x - 2) = x(x - 2)$.
=> $x^2 + x + 2x - 4 = x^2 - 2x \Leftrightarrow 3x - 4 = -2x \Leftrightarrow 5x = 4 \Leftrightarrow x = \dfrac{4}{5}$.
=> Giá trị $x = \dfrac{4}{5}$ thoả mãn ĐKXĐ ($x \ne 0, x \ne 2$).
=> Vậy phương trình có nghiệm duy nhất $x = \dfrac{4}{5}$.
?? Giải phương trình chứa ẩn ở mẫu: $\dfrac{x}{x - 1} - \dfrac{2}{x + 1} = \dfrac{2}{x^2 - 1}$.
=> Vì $x^2 - 1 = (x - 1)(x + 1)$ nên ĐKXĐ là $x \ne 1$ và $x \ne -1$.
=> Mẫu thức chung là $(x - 1)(x + 1)$. Quy đồng và khử mẫu:
=> $x(x + 1) - 2(x - 1) = 2 \Leftrightarrow x^2 + x - 2x + 2 = 2 \Leftrightarrow x^2 - x = 0$.
=> $x(x - 1) = 0 \Leftrightarrow x = 0$ hoặc $x = 1$.
=> Đối chiếu ĐKXĐ: $x = 0$ thoả mãn; $x = 1$ không thoả mãn (loại).
=> Vậy phương trình có nghiệm duy nhất $x = 0$.
### 3. Lỗi hay gặp
x Chia cả hai vế cho một biểu thức chứa ẩn (ví dụ chia cho $x - 2$ trong $x^2 - 4 = (x - 2)(2x + 5)$) làm <b>mất nghiệm</b> $x = 2$. Phải chuyển vế rồi đặt nhân tử chung.
x Quên tìm ĐKXĐ hoặc tìm ĐKXĐ rồi nhưng quên <b>đối chiếu</b> để loại nghiệm ngoại lai (như $x = 1$ ở Ví dụ 4).
x Dùng dấu "$\Leftrightarrow$" khi khử mẫu thay vì dấu "$\Rightarrow$" (khử mẫu có thể sinh thêm nghiệm ngoại lai nên bước khử mẫu là phép biến đổi hệ quả).
### 4. Mẹo nhớ
> Phương trình tích: "<b>Vế phải bằng 0, vế trái thành nhân tử</b>".
> Phương trình chứa ẩn ở mẫu nhớ 4 chữ: "<b>Điều kiện – Quy đồng – Khử mẫu – Đối chiếu</b>".

## Bài 5. Bất đẳng thức và tính chất
### 1. Lý thuyết trọng tâm
! <b>Bất đẳng thức</b> là hệ thức dạng $a < b$ (hoặc $a > b$, $a \le b$, $a \ge b$), trong đó $a$ là <b>vế trái</b> và $b$ là <b>vế phải</b>.
- Hai bất đẳng thức $a < b$ và $c < d$ (hoặc $a > b$ và $c > d$) gọi là hai bất đẳng thức <b>cùng chiều</b>.
- Hai bất đẳng thức $a < b$ và $c > d$ gọi là hai bất đẳng thức <b>ngược chiều</b>.
- Để chứng minh $a \ge b$, ta thường chứng minh $a - b \ge 0$ (xét hiệu hai vế).
! <b>Tính chất bắc cầu</b>: Nếu $a < b$ và $b < c$ thì $a < c$ (tương tự với các dấu $>, \le, \ge$).
! <b>Liên hệ giữa thứ tự và phép cộng</b>: Khi cộng cùng một số vào cả hai vế của một bất đẳng thức, ta được bất đẳng thức mới <b>cùng chiều</b> với bất đẳng thức đã cho:
- Với mọi số thực $a, b, c$: nếu $a < b$ thì $a + c < b + c$ (tương tự cho $>, \le, \ge$).
! <b>Liên hệ giữa thứ tự và phép nhân</b>:
- Khi nhân cả hai vế của một bất đẳng thức với cùng một số <b>dương</b> ($c > 0$), ta được bất đẳng thức mới <b>cùng chiều</b>: $a < b \Rightarrow ac < bc$.
- Khi nhân cả hai vế của một bất đẳng thức với cùng một số <b>âm</b> ($c < 0$), ta được bất đẳng thức mới <b>ngược chiều</b>: $a < b \Rightarrow ac > bc$.
| Phép biến đổi trên $a < b$ | Điều kiện của $c$ | Kết quả | Chiều bất đẳng thức |
| Cộng $c$ vào hai vế | $c \in \mathbb{R}$ bất kì | $a + c < b + c$ | Giữ nguyên chiều |
| Nhân hai vế với $c$ | $c > 0$ | $ac < bc$ | Giữ nguyên chiều |
| Nhân hai vế với $c$ | $c < 0$ | $ac > bc$ | <b>Đổi chiều</b> |
### 2. Ví dụ minh hoạ
?? Cho $a < b$. Hãy so sánh: a) $a + 2025$ và $b + 2025$; b) $a - 7$ và $b - 7$.
=> a) Cộng hai vế của $a < b$ với $2025$, bất đẳng thức giữ nguyên chiều: $a + 2025 < b + 2025$.
=> b) Cộng hai vế của $a < b$ với $-7$, bất đẳng thức giữ nguyên chiều: $a - 7 < b - 7$.
?? Cho $a \ge b$. Hãy so sánh: a) $4a - 3$ và $4b - 3$; b) $-5a + 2$ và $-5b + 2$.
=> a) Nhân hai vế của $a \ge b$ với $4 > 0$ (giữ chiều): $4a \ge 4b$. Cộng hai vế với $-3$: $4a - 3 \ge 4b - 3$.
=> b) Nhân hai vế của $a \ge b$ với $-5 < 0$ (đổi chiều): $-5a \le -5b$. Cộng hai vế với $2$: $-5a + 2 \le -5b + 2$.
?? Cho $a < b$. Chứng minh rằng $3a + 1 < 3b + 5$.
=> Nhân hai vế của $a < b$ với $3 > 0$: $3a < 3b$.
=> Cộng hai vế với $1$: $3a + 1 < 3b + 1$.
=> Mặt khác, vì $1 < 5$ nên cộng $3b$ vào hai vế ta có: $3b + 1 < 3b + 5$.
=> Theo tính chất bắc cầu: từ $3a + 1 < 3b + 1$ và $3b + 1 < 3b + 5$ suy ra $3a + 1 < 3b + 5$.
?? Chứng minh rằng với mọi số thực $a, b$, ta luôn có $a^2 + b^2 \ge 2ab$.
=> Xét hiệu vế trái trừ vế phải: $(a^2 + b^2) - 2ab = a^2 - 2ab + b^2 = (a - b)^2$.
=> Vì bình phương của mọi số thực đều không âm nên $(a - b)^2 \ge 0$ với mọi $a, b \in \mathbb{R}$.
=> Suy ra $a^2 + b^2 - 2ab \ge 0$. Cộng $2ab$ vào cả hai vế ta được $a^2 + b^2 \ge 2ab$ (điều phải chứng minh).
### 3. Lỗi hay gặp
x Quên <b>đổi chiều</b> khi nhân hai vế với số âm: từ $a < b$ lại suy ra $-2a < -2b$. Đúng: $-2a > -2b$.
x Nhân hai vế với một biến $c$ mà không biết dấu của $c$ ($c > 0$, $c = 0$ hay $c < 0$). Chỉ được giữ hoặc đổi chiều khi biết chắc dấu của $c$.
x Trừ vế theo vế hai bất đẳng thức cùng chiều (từ $a < b$ và $c < d$ lại suy ra $a - c < b - d$ là <b>sai</b>; ví dụ $2 < 5$ và $1 < 10$ nhưng $2 - 1 = 1$ không nhỏ hơn $5 - 10 = -5$).
### 4. Mẹo nhớ
> "<b>Cộng trừ thoải mái, nhân dương giữ nguyên, nhân âm đảo chiều</b>".
> Muốn chứng minh $A \ge B$, cách an toàn nhất là xét hiệu $A - B$ rồi đưa về bình phương hoặc tổng các số không âm.

## Bài 6. Bất phương trình bậc nhất một ẩn
### 1. Lý thuyết trọng tâm
! <b>Bất phương trình một ẩn</b> $x$ là hệ thức dạng $A(x) < B(x)$ (hoặc $A(x) > B(x)$, $A(x) \le B(x)$, $A(x) \ge B(x)$).
- Số $x_0$ gọi là một <b>nghiệm</b> của bất phương trình nếu khi thay $x = x_0$ vào bất phương trình, ta được một khẳng định đúng.
- <b>Giải bất phương trình</b> là tìm tất cả các nghiệm của bất phương trình đó.
! <b>Bất phương trình bậc nhất một ẩn</b> có dạng $ax + b < 0$ (hoặc $ax + b > 0$, $ax + b \le 0$, $ax + b \ge 0$), trong đó $a, b$ là hai số đã biết và $a \ne 0$.
! <b>Cách giải bất phương trình bậc nhất một ẩn $ax + b < 0$ ($a \ne 0$)</b>:
- <b>Bước 1 (Chuyển vế):</b> Cộng cả hai vế với $-b$ (chuyển $b$ sang vế phải và đổi dấu), ta được $ax < -b$ (giữ nguyên chiều).
- <b>Bước 2 (Chia hai vế cho $a$):</b>
| Trường hợp hệ số $a$ | Phép biến đổi | Nghiệm của $ax + b < 0$ |
| $a > 0$ | Chia cả hai vế cho $a > 0$ (<b>giữ chiều</b>) | $x < -\dfrac{b}{a}$ |
| $a < 0$ | Chia cả hai vế cho $a < 0$ (<b>đổi chiều</b>) | $x > -\dfrac{b}{a}$ |
- Các bất phương trình bậc nhất dạng $ax + b > 0$, $ax + b \le 0$, $ax + b \ge 0$ được giải hoàn toàn tương tự.
- Với bất phương trình có ngoặc hoặc có mẫu số hằng số, ta quy đồng mẫu số dương (giữ chiều), khử ngoặc, chuyển hạng tử chứa $x$ sang một vế và hằng số sang vế kia rồi thu gọn về dạng $ax < c$ (hoặc $>, \le, \ge$).
### 2. Ví dụ minh hoạ
?? Giải bất phương trình: $3x - 7 \ge 2x + 1$.
=> Chuyển $2x$ sang vế trái và $-7$ sang vế phải (đổi dấu): $3x - 2x \ge 1 + 7$.
=> Thu gọn: $x \ge 8$.
=> Vậy nghiệm của bất phương trình là $x \ge 8$.
?? Giải bất phương trình: $5 - 4x > 17$.
=> Chuyển $5$ sang vế phải: $-4x > 17 - 5 \Leftrightarrow -4x > 12$.
=> Chia cả hai vế cho $-4 < 0$ và <b>đổi chiều</b> bất đẳng thức: $x < \dfrac{12}{-4} \Leftrightarrow x < -3$.
=> Vậy nghiệm của bất phương trình là $x < -3$.
?? Giải bất phương trình: $\dfrac{2x - 1}{3} - \dfrac{x + 2}{2} \le 1$.
=> Nhân cả hai vế với mẫu chung dương là $6 > 0$ (giữ nguyên chiều):
=> $2(2x - 1) - 3(x + 2) \le 6$.
=> Khử ngoặc: $4x - 2 - 3x - 6 \le 6 \Leftrightarrow x - 8 \le 6$.
=> Chuyển $-8$ sang vế phải: $x \le 14$.
=> Vậy nghiệm của bất phương trình là $x \le 14$.
?? Bạn An có 150 000 đồng để mua một chiếc ba lô giá 95 000 đồng và một số quyển vở giá 8 000 đồng mỗi quyển. Hỏi An có thể mua được nhiều nhất bao nhiêu quyển vở?
=> Gọi số quyển vở An mua là $x$ ($x \in \mathbb{N}$).
=> Tổng số tiền An phải trả là $95\,000 + 8\,000x$ (đồng).
=> Vì số tiền không vượt quá 150 000 đồng nên ta có bất phương trình: $95\,000 + 8\,000x \le 150\,000$.
=> $8\,000x \le 55\,000 \Leftrightarrow x \le \dfrac{55}{8} = 6{,}875$.
=> Vì $x \in \mathbb{N}$ nên giá trị lớn nhất của $x$ là 6.
=> Vậy An có thể mua được nhiều nhất 6 quyển vở.
### 3. Lỗi hay gặp
x Quên <b>đổi chiều</b> khi chia hai vế cho số âm: từ $-4x > 12$ lại suy ra $x > -3$. Đúng: $x < -3$.
x Khi nhân bỏ ngoặc có dấu trừ phía trước mẫu phân số, quên đổi dấu hạng tử thứ hai: $-3(x + 2)$ viết nhầm thành $-3x + 6$ thay vì $-3x - 6$.
x Trong bài toán thực tế hỏi "nhiều nhất", làm tròn lên $6{,}875 \approx 7$ thay vì lấy phần nguyên $6$ (với 7 quyển vở thì thiếu tiền).
### 4. Mẹo nhớ
> Trước khi chia hai vế cho hệ số $a$, luôn tự hỏi: "<b>$a$ dương hay âm?</b>" — âm là đổi chiều ngay!
> Nếu muốn tránh chia số âm, có thể chuyển hạng tử chứa $x$ sang vế sao cho hệ số của $x$ là số <b>dương</b>.

# Chương III. Căn bậc hai và căn bậc ba
## Bài 7. Căn bậc hai và căn thức bậc hai
### 1. Lý thuyết trọng tâm
! <b>Căn bậc hai</b> của số thực không âm $a$ là số thực $x$ sao cho $x^2 = a$.
- Mỗi số dương $a$ có đúng <b>hai</b> căn bậc hai đối nhau: số dương kí hiệu là $\sqrt{a}$ (căn bậc hai số học của $a$) và số âm kí hiệu là $-\sqrt{a}$.
- Số $0$ có đúng <b>một</b> căn bậc hai là $0$: $\sqrt{0} = 0$.
- Số âm <b>không có</b> căn bậc hai.
- Với mọi số thực không âm $a$ ($a \ge 0$), ta luôn có $\sqrt{a} \ge 0$ và $(\sqrt{a})^2 = a$.
! <b>Căn thức bậc hai</b> là biểu thức có dạng $\sqrt{A}$, trong đó $A$ là một biểu thức đại số ($A$ gọi là <b>biểu thức lấy căn</b> hay biểu thức dưới dấu căn).
! <b>Điều kiện xác định</b> của căn thức bậc hai $\sqrt{A}$: $\sqrt{A}$ xác định (có nghĩa) khi và chỉ khi $A \ge 0$.
! <b>Hằng đẳng thức căn bậc hai</b>: Với mọi biểu thức đại số $A$, ta có $\sqrt{A^2} = |A| = \begin{cases} A & \text{nếu } A \ge 0 \\ -A & \text{nếu } A < 0 \end{cases}$.
| Khái niệm / Công thức | Điều kiện | Kết quả / Ý nghĩa |
| Căn bậc hai của $a$ | $a > 0$ | Hai giá trị: $\sqrt{a}$ và $-\sqrt{a}$ |
| $(\sqrt{A})^2 = A$ | $A \ge 0$ | Bình phương của căn bậc hai |
| $\sqrt{A^2} = \lvert A \rvert$ | Mọi $A$ xác định | Bằng $A$ nếu $A \ge 0$; bằng $-A$ nếu $A < 0$ |
### 2. Ví dụ minh hoạ
?? Tìm các căn bậc hai của mỗi số sau: a) $49$; b) $0{,}25$; c) $\dfrac{9}{16}$; d) $-4$.
=> a) Vì $7^2 = 49$ và $(-7)^2 = 49$ nên $49$ có hai căn bậc hai là $7$ và $-7$.
=> b) Vì $0{,}5^2 = 0{,}25$ nên $0{,}25$ có hai căn bậc hai là $0{,}5$ và $-0{,}5$.
=> c) Vì $(\dfrac{3}{4})^2 = \dfrac{9}{16}$ nên $\dfrac{9}{16}$ có hai căn bậc hai là $\dfrac{3}{4}$ và $-\dfrac{3}{4}$.
=> d) Vì $-4 < 0$ nên $-4$ không có căn bậc hai.
?? Tìm điều kiện xác định của mỗi căn thức bậc hai sau: a) $\sqrt{2x - 6}$; b) $\sqrt{5 - 3x}$; c) $\sqrt{\dfrac{1}{x - 2}}$.
=> a) $\sqrt{2x - 6}$ xác định khi $2x - 6 \ge 0 \Leftrightarrow 2x \ge 6 \Leftrightarrow x \ge 3$.
=> b) $\sqrt{5 - 3x}$ xác định khi $5 - 3x \ge 0 \Leftrightarrow -3x \ge -5 \Leftrightarrow x \le \dfrac{5}{3}$.
=> c) $\sqrt{\dfrac{1}{x - 2}}$ xác định khi $\dfrac{1}{x - 2} \ge 0$ và $x - 2 \ne 0$. Vì tử số $1 > 0$ nên cần $x - 2 > 0 \Leftrightarrow x > 2$.
?? Tính: a) $\sqrt{(-8)^2}$; b) $\sqrt{(\sqrt{3} - 1)^2}$; c) $\sqrt{(2 - \sqrt{5})^2}$.
=> a) $\sqrt{(-8)^2} = |-8| = 8$.
=> b) $\sqrt{(\sqrt{3} - 1)^2} = |\sqrt{3} - 1|$. Vì $\sqrt{3} > \sqrt{1} = 1$ nên $\sqrt{3} - 1 > 0$, suy ra $|\sqrt{3} - 1| = \sqrt{3} - 1$.
=> c) $\sqrt{(2 - \sqrt{5})^2} = |2 - \sqrt{5}|$. Vì $2 = \sqrt{4} < \sqrt{5}$ nên $2 - \sqrt{5} < 0$, suy ra $|2 - \sqrt{5}| = -(2 - \sqrt{5}) = \sqrt{5} - 2$.
?? Rút gọn biểu thức $P = \sqrt{(x - 3)^2} + x - 1$ với $x < 3$.
=> Ta có $\sqrt{(x - 3)^2} = |x - 3|$.
=> Vì $x < 3$ nên $x - 3 < 0$, do đó $|x - 3| = -(x - 3) = 3 - x$.
=> Thay vào $P$: $P = (3 - x) + x - 1 = 2$.
### 3. Lỗi hay gặp
x Viết $\sqrt{9} = \pm 3$. Sai! Kí hiệu $\sqrt{9}$ chỉ căn bậc hai <b>số học</b> (không âm) nên $\sqrt{9} = 3$. Chỉ khi hỏi "căn bậc hai của 9" mới trả lời là $3$ và $-3$.
x Bỏ quên dấu giá trị tuyệt đối khi khai phương bình phương: viết $\sqrt{A^2} = A$ mà không xét dấu của $A$ (ví dụ $\sqrt{(-5)^2} = -5$ là sai, đúng phải là $5$).
x Tìm ĐKXĐ của $\sqrt{\dfrac{1}{x - 2}}$ lại viết $x - 2 \ge 0$ thay vì $x - 2 > 0$ (mẫu phải khác 0).
### 4. Mẹo nhớ
> Kí hiệu $\sqrt{a}$ luôn <b>không âm</b> ($\sqrt{a} \ge 0$ với $a \ge 0$).
> Khi phá dấu $\sqrt{A^2}$, luôn đi qua bước trung gian $|A|$ rồi mới xét dấu của $A$: "<b>dương giữ nguyên, âm đảo dấu</b>".

## Bài 8. Khai căn bậc hai với phép nhân và phép chia
### 1. Lý thuyết trọng tâm
! <b>Khai căn bậc hai của một tích</b>: Với hai biểu thức không âm $A \ge 0$ và $B \ge 0$, ta có $\sqrt{A \cdot B} = \sqrt{A} \cdot \sqrt{B}$.
- <b>Chiều thuận (khai căn một tích):</b> Muốn khai căn bậc hai của một tích các số (biểu thức) không âm, ta khai căn từng thừa số rồi nhân các kết quả với nhau.
- <b>Chiều ngược (nhân các căn bậc hai):</b> Muốn nhân các căn bậc hai của các số (biểu thức) không âm, ta nhân các biểu thức dưới dấu căn với nhau rồi khai căn kết quả đó.
- Mở rộng cho nhiều thừa số không âm: $\sqrt{A_1 A_2 \cdots A_n} = \sqrt{A_1} \cdot \sqrt{A_2} \cdots \sqrt{A_n}$ (với $A_1, A_2, \ldots, A_n \ge 0$).
! <b>Khai căn bậc hai của một thương</b>: Với biểu thức $A \ge 0$ và biểu thức $B > 0$, ta có $\sqrt{\dfrac{A}{B}} = \dfrac{\sqrt{A}}{\sqrt{B}}$.
- <b>Chiều thuận (khai căn một thương):</b> Muốn khai căn bậc hai của một thương $\dfrac{A}{B}$ ($A \ge 0, B > 0$), ta khai căn số bị chia $A$ và số chia $B$, rồi chia kết quả thứ nhất cho kết quả thứ hai.
- <b>Chiều ngược (chia hai căn bậc hai):</b> Muốn chia căn bậc hai của $A \ge 0$ cho căn bậc hai của $B > 0$, ta chia $A$ cho $B$ rồi khai căn kết quả đó.
| Quy tắc | Công thức | Điều kiện áp dụng |
| Khai căn một tích / Nhân hai căn | $\sqrt{A \cdot B} = \sqrt{A} \cdot \sqrt{B}$ | $A \ge 0$ và $B \ge 0$ |
| Khai căn một thương / Chia hai căn | $\sqrt{\dfrac{A}{B}} = \dfrac{\sqrt{A}}{\sqrt{B}}$ | $A \ge 0$ và $B > 0$ |
### 2. Ví dụ minh hoạ
?? Áp dụng quy tắc khai căn một tích để tính: a) $\sqrt{16 \cdot 25 \cdot 0{,}09}$; b) $\sqrt{45 \cdot 80}$.
=> a) $\sqrt{16 \cdot 25 \cdot 0{,}09} = \sqrt{16} \cdot \sqrt{25} \cdot \sqrt{0{,}09} = 4 \cdot 5 \cdot 0{,}3 = 6$.
=> b) Tách thành các thừa số chính phương: $45 \cdot 80 = (9 \cdot 5) \cdot (5 \cdot 16) = 9 \cdot 25 \cdot 16$.
=> $\sqrt{45 \cdot 80} = \sqrt{9} \cdot \sqrt{25} \cdot \sqrt{16} = 3 \cdot 5 \cdot 4 = 60$.
?? Tính bằng cách nhân các căn bậc hai: a) $\sqrt{2} \cdot \sqrt{32}$; b) $\sqrt{1{,}5} \cdot \sqrt{6} \cdot \sqrt{25}$.
=> a) $\sqrt{2} \cdot \sqrt{32} = \sqrt{2 \cdot 32} = \sqrt{64} = 8$.
=> b) $\sqrt{1{,}5} \cdot \sqrt{6} \cdot \sqrt{25} = \sqrt{1{,}5 \cdot 6} \cdot 5 = \sqrt{9} \cdot 5 = 3 \cdot 5 = 15$.
?? Tính: a) $\sqrt{\dfrac{49}{81}}$; b) $\dfrac{\sqrt{75}}{\sqrt{3}}$; c) $\sqrt{2\dfrac{7}{9}}$.
=> a) $\sqrt{\dfrac{49}{81}} = \dfrac{\sqrt{49}}{\sqrt{81}} = \dfrac{7}{9}$.
=> b) $\dfrac{\sqrt{75}}{\sqrt{3}} = \sqrt{\dfrac{75}{3}} = \sqrt{25} = 5$.
=> c) Đổi hỗn số ra phân số: $2\dfrac{7}{9} = \dfrac{25}{9}$, suy ra $\sqrt{2\dfrac{7}{9}} = \sqrt{\dfrac{25}{9}} = \dfrac{5}{3}$.
?? Rút gọn các biểu thức sau: a) $\sqrt{9a^2 b^4}$ với $a < 0$; b) $\sqrt{\dfrac{16a^4}{25b^2}}$ với $b > 0$.
=> a) $\sqrt{9a^2 b^4} = \sqrt{9} \cdot \sqrt{a^2} \cdot \sqrt{(b^2)^2} = 3 \cdot |a| \cdot |b^2|$.
=> Vì $a < 0$ nên $|a| = -a$, và $b^2 \ge 0$ nên $|b^2| = b^2$. Vậy $\sqrt{9a^2 b^4} = -3ab^2$.
=> b) $\sqrt{\dfrac{16a^4}{25b^2}} = \dfrac{\sqrt{16(a^2)^2}}{\sqrt{25b^2}} = \dfrac{4a^2}{5|b|}$. Vì $b > 0$ nên $|b| = b$, kết quả là $\dfrac{4a^2}{5b}$.
### 3. Lỗi hay gặp
x Tách sai căn của một <b>tổng</b> hoặc <b>hiệu</b> thành tổng/hiệu các căn: $\sqrt{9 + 16} \ne \sqrt{9} + \sqrt{16}$ (vế trái là $\sqrt{25} = 5$, vế phải là $3 + 4 = 7$). Quy tắc chỉ áp dụng cho phép <b>nhân</b> và <b>chia</b>!
x Tách tích hai số âm thành hai căn riêng biệt: $\sqrt{(-4) \cdot (-9)} = \sqrt{-4} \cdot \sqrt{-9}$ là sai vì căn của số âm không tồn tại. Đúng: $\sqrt{(-4)(-9)} = \sqrt{36} = 6$.
x Không đổi hỗn số sang phân số trước khi khai căn: viết $\sqrt{2\dfrac{7}{9}} = 2\dfrac{\sqrt{7}}{3}$ là sai hoàn toàn.
### 4. Mẹo nhớ
> "<b>Căn nhân – chia tách được; căn cộng – trừ tuyệt đối không tách!</b>"
> Khi nhân nhiều căn có số lớn, hãy phân tích thành <b>thừa số chính phương</b> ($4, 9, 16, 25, \ldots$) rồi mới khai căn để khỏi phải nhân số to.

## Bài 9. Biến đổi đơn giản và rút gọn biểu thức chứa căn thức bậc hai
### 1. Lý thuyết trọng tâm
! <b>Đưa thừa số ra ngoài dấu căn</b>: Với $B \ge 0$, ta có $\sqrt{A^2 B} = |A|\sqrt{B} = \begin{cases} A\sqrt{B} & \text{nếu } A \ge 0 \\ -A\sqrt{B} & \text{nếu } A < 0 \end{cases}$.
! <b>Đưa thừa số vào trong dấu căn</b>:
- Với $A \ge 0$ và $B \ge 0$: $A\sqrt{B} = \sqrt{A^2 B}$.
- Với $A < 0$ và $B \ge 0$: $A\sqrt{B} = -\sqrt{A^2 B}$ (giữ nguyên dấu trừ ở ngoài dấu căn).
! <b>Khử mẫu của biểu thức lấy căn</b>: Với $A \cdot B \ge 0$ và $B \ne 0$, ta nhân cả tử và mẫu dưới dấu căn với $B$:
- $\sqrt{\dfrac{A}{B}} = \sqrt{\dfrac{AB}{B^2}} = \dfrac{\sqrt{AB}}{|B|}$.
! <b>Trục căn thức ở mẫu</b> (làm mất căn thức ở mẫu số):
| Dạng biểu thức | Nhân tử và mẫu với | Công thức kết quả | Điều kiện |
| $\dfrac{A}{\sqrt{B}}$ | $\sqrt{B}$ | $\dfrac{A\sqrt{B}}{B}$ | $B > 0$ |
| $\dfrac{C}{\sqrt{A} + B}$ | $\sqrt{A} - B$ | $\dfrac{C(\sqrt{A} - B)}{A - B^2}$ | $A \ge 0,\ A \ne B^2$ |
| $\dfrac{C}{\sqrt{A} - B}$ | $\sqrt{A} + B$ | $\dfrac{C(\sqrt{A} + B)}{A - B^2}$ | $A \ge 0,\ A \ne B^2$ |
| $\dfrac{C}{\sqrt{A} + \sqrt{B}}$ | $\sqrt{A} - \sqrt{B}$ | $\dfrac{C(\sqrt{A} - \sqrt{B})}{A - B}$ | $A \ge 0,\ B \ge 0,\ A \ne B$ |
| $\dfrac{C}{\sqrt{A} - \sqrt{B}}$ | $\sqrt{A} + \sqrt{B}$ | $\dfrac{C(\sqrt{A} + \sqrt{B})}{A - B}$ | $A \ge 0,\ B \ge 0,\ A \ne B$ |
- Hai biểu thức $\sqrt{A} + \sqrt{B}$ và $\sqrt{A} - \sqrt{B}$ (hoặc $\sqrt{A} + B$ và $\sqrt{A} - B$) gọi là hai <b>biểu thức liên hợp</b> của nhau.
- <b>Rút gọn biểu thức chứa căn thức bậc hai</b>: kết hợp tìm ĐKXĐ (nếu có biến), đưa thừa số ra ngoài dấu căn, trục căn thức ở mẫu, phân tích thành nhân tử, quy đồng mẫu thức và thu gọn các căn thức đồng dạng.
### 2. Ví dụ minh hoạ
?? Đưa thừa số ra ngoài hoặc vào trong dấu căn: a) Rút gọn $\sqrt{75} + \sqrt{48} - \sqrt{27}$; b) So sánh $3\sqrt{5}$ và $2\sqrt{11}$.
=> a) Đưa thừa số ra ngoài dấu căn: $\sqrt{75} = \sqrt{25 \cdot 3} = 5\sqrt{3}$; $\ \sqrt{48} = \sqrt{16 \cdot 3} = 4\sqrt{3}$; $\ \sqrt{27} = \sqrt{9 \cdot 3} = 3\sqrt{3}$.
=> Suy ra $\sqrt{75} + \sqrt{48} - \sqrt{27} = 5\sqrt{3} + 4\sqrt{3} - 3\sqrt{3} = (5 + 4 - 3)\sqrt{3} = 6\sqrt{3}$.
=> b) Đưa thừa số vào trong dấu căn: $3\sqrt{5} = \sqrt{3^2 \cdot 5} = \sqrt{45}$; $\ 2\sqrt{11} = \sqrt{2^2 \cdot 11} = \sqrt{44}$.
=> Vì $45 > 44$ nên $\sqrt{45} > \sqrt{44}$, hay $3\sqrt{5} > 2\sqrt{11}$.
?? Khử mẫu của biểu thức lấy căn và trục căn thức ở mẫu: a) $\sqrt{\dfrac{3}{5}}$; b) $\dfrac{6}{\sqrt{3}}$; c) $\dfrac{4}{\sqrt{5} - 1}$; d) $\dfrac{2}{\sqrt{7} + \sqrt{5}}$.
=> a) $\sqrt{\dfrac{3}{5}} = \dfrac{\sqrt{3 \cdot 5}}{5} = \dfrac{\sqrt{15}}{5}$.
=> b) $\dfrac{6}{\sqrt{3}} = \dfrac{6\sqrt{3}}{3} = 2\sqrt{3}$.
=> c) Nhân tử và mẫu với biểu thức liên hợp $\sqrt{5} + 1$: $\dfrac{4(\sqrt{5} + 1)}{(\sqrt{5} - 1)(\sqrt{5} + 1)} = \dfrac{4(\sqrt{5} + 1)}{5 - 1} = \dfrac{4(\sqrt{5} + 1)}{4} = \sqrt{5} + 1$.
=> d) Nhân tử và mẫu với $\sqrt{7} - \sqrt{5}$: $\dfrac{2(\sqrt{7} - \sqrt{5})}{(\sqrt{7} + \sqrt{5})(\sqrt{7} - \sqrt{5})} = \dfrac{2(\sqrt{7} - \sqrt{5})}{7 - 5} = \sqrt{7} - \sqrt{5}$.
?? Rút gọn biểu thức số: $A = \dfrac{2}{\sqrt{3} - 1} - \sqrt{12} + \sqrt{(2 - \sqrt{3})^2}$.
=> Trục căn thức: $\dfrac{2}{\sqrt{3} - 1} = \dfrac{2(\sqrt{3} + 1)}{3 - 1} = \sqrt{3} + 1$.
=> Đưa thừa số ra ngoài: $\sqrt{12} = 2\sqrt{3}$.
=> Khai căn bình phương: $\sqrt{(2 - \sqrt{3})^2} = |2 - \sqrt{3}| = 2 - \sqrt{3}$ (vì $2 = \sqrt{4} > \sqrt{3}$).
=> Thay vào $A$: $A = (\sqrt{3} + 1) - 2\sqrt{3} + (2 - \sqrt{3}) = 3 - 2\sqrt{3}$.
?? Rút gọn biểu thức $B = \left(\dfrac{1}{\sqrt{x} - 1} - \dfrac{1}{\sqrt{x} + 1}\right) \cdot \dfrac{x - 1}{2}$ với $x \ge 0$ và $x \ne 1$.
=> Quy đồng biểu thức trong ngoặc với mẫu chung $(\sqrt{x} - 1)(\sqrt{x} + 1) = x - 1$:
=> $\dfrac{1}{\sqrt{x} - 1} - \dfrac{1}{\sqrt{x} + 1} = \dfrac{(\sqrt{x} + 1) - (\sqrt{x} - 1)}{(\sqrt{x} - 1)(\sqrt{x} + 1)} = \dfrac{2}{x - 1}$.
=> Nhân với phân thức bên ngoài: $B = \dfrac{2}{x - 1} \cdot \dfrac{x - 1}{2} = 1$.
=> Vậy với $x \ge 0, x \ne 1$ thì $B = 1$.
### 3. Lỗi hay gặp
x Đưa thừa số âm vào trong dấu căn mà làm mất dấu trừ: viết $-3\sqrt{2} = \sqrt{(-3)^2 \cdot 2} = \sqrt{18}$ là sai! Đúng: $-3\sqrt{2} = -\sqrt{9 \cdot 2} = -\sqrt{18}$.
x Trục căn thức ở mẫu nhưng quên nhân biểu thức liên hợp lên <b>tử số</b>, hoặc tính sai hiệu bình phương ở mẫu: $(\sqrt{5} - 1)(\sqrt{5} + 1) = 5 - 1 = 4$ (nhiều bạn nhầm thành $25 - 1$).
x Rút gọn tử và mẫu khi chưa phân tích thành nhân tử (ví dụ rút gọn $\dfrac{\sqrt{x} + 2}{\sqrt{x}}$ thành $2$ là sai).
### 4. Mẹo nhớ
> Đưa số âm vào trong căn: "<b>Đặt dấu trừ đứng gác bên ngoài</b>", chỉ bình phương phần số dương đưa vào trong.
> Trục căn mẫu có cộng/trừ căn: nhớ hằng đẳng thức $a^2 - b^2 = (a - b)(a + b)$ — mẫu có dấu "+" thì nhân liên hợp dấu "−" và ngược lại.

## Bài 10. Căn bậc ba và căn thức bậc ba
### 1. Lý thuyết trọng tâm
! <b>Căn bậc ba</b> của một số thực $a$ là số thực $x$ sao cho $x^3 = a$, kí hiệu là $\sqrt[3]{a}$.
- <b>Mọi số thực $a$</b> (dương, âm hay bằng $0$) đều có <b>duy nhất một</b> căn bậc ba:
- Nếu $a > 0$ thì $\sqrt[3]{a} > 0$; nếu $a = 0$ thì $\sqrt[3]{a} = 0$; nếu $a < 0$ thì $\sqrt[3]{a} < 0$.
! Với mọi số thực $a$, ta luôn có $(\sqrt[3]{a})^3 = \sqrt[3]{a^3} = a$ và $\sqrt[3]{-a} = -\sqrt[3]{a}$.
- <b>Các tính chất của căn bậc ba</b> (đúng với mọi số thực $a, b$):
| Tính chất | Công thức | Điều kiện |
| So sánh | $a < b \Leftrightarrow \sqrt[3]{a} < \sqrt[3]{b}$ | Mọi $a, b \in \mathbb{R}$ |
| Căn bậc ba của một tích | $\sqrt[3]{a \cdot b} = \sqrt[3]{a} \cdot \sqrt[3]{b}$ | Mọi $a, b \in \mathbb{R}$ |
| Căn bậc ba của một thương | $\sqrt[3]{\dfrac{a}{b}} = \dfrac{\sqrt[3]{a}}{\sqrt[3]{b}}$ | Mọi $a \in \mathbb{R}$, $b \ne 0$ |
! <b>Căn thức bậc ba</b> là biểu thức có dạng $\sqrt[3]{A}$, trong đó $A$ là một biểu thức đại số.
- <b>Điều kiện xác định</b> của căn thức bậc ba $\sqrt[3]{A}$ chính là điều kiện xác định của biểu thức $A$ (nếu $A$ là đa thức thì $\sqrt[3]{A}$ xác định với mọi $x \in \mathbb{R}$, không cần $A \ge 0$).
- Hằng đẳng thức căn thức bậc ba: $\sqrt[3]{A^3} = A$ và $(\sqrt[3]{A})^3 = A$ (không cần dấu giá trị tuyệt đối).
### 2. Ví dụ minh hoạ
?? Tính: a) $\sqrt[3]{27}$; b) $\sqrt[3]{-64}$; c) $\sqrt[3]{0{,}008}$; d) $\sqrt[3]{-\dfrac{8}{125}}$.
=> a) Vì $3^3 = 27$ nên $\sqrt[3]{27} = 3$.
=> b) Vì $(-4)^3 = -64$ nên $\sqrt[3]{-64} = -4$.
=> c) Vì $0{,}2^3 = 0{,}008$ nên $\sqrt[3]{0{,}008} = 0{,}2$.
=> d) Vì $(-\dfrac{2}{5})^3 = -\dfrac{8}{125}$ nên $\sqrt[3]{-\dfrac{8}{125}} = -\dfrac{2}{5}$.
?? So sánh: a) $3$ và $\sqrt[3]{25}$; b) $-2\sqrt[3]{5}$ và $-\sqrt[3]{35}$.
=> a) Ta có $3 = \sqrt[3]{3^3} = \sqrt[3]{27}$. Vì $27 > 25$ nên $\sqrt[3]{27} > \sqrt[3]{25}$, hay $3 > \sqrt[3]{25}$.
=> b) Đưa thừa số vào trong căn bậc ba: $-2\sqrt[3]{5} = \sqrt[3]{(-2)^3 \cdot 5} = \sqrt[3]{-40}$.
=> Vì $-40 < -35$ nên $\sqrt[3]{-40} < \sqrt[3]{-35}$, hay $-2\sqrt[3]{5} < -\sqrt[3]{35}$.
?? Rút gọn biểu thức: $M = \sqrt[3]{16} - \sqrt[3]{54} + \sqrt[3]{-128}$.
=> Phân tích mỗi số dưới căn thành tích có thừa số lập phương đúng ($8, 27, 64$):
=> $\sqrt[3]{16} = \sqrt[3]{8 \cdot 2} = 2\sqrt[3]{2}$; $\ \sqrt[3]{54} = \sqrt[3]{27 \cdot 2} = 3\sqrt[3]{2}$; $\ \sqrt[3]{-128} = \sqrt[3]{(-64) \cdot 2} = -4\sqrt[3]{2}$.
=> Thay vào $M$: $M = 2\sqrt[3]{2} - 3\sqrt[3]{2} - 4\sqrt[3]{2} = (2 - 3 - 4)\sqrt[3]{2} = -5\sqrt[3]{2}$.
?? Tìm điều kiện xác định của căn thức bậc ba và rút gọn: a) $\sqrt[3]{2x - 5}$; b) $\sqrt[3]{\dfrac{1}{x - 3}}$; c) Rút gọn $\sqrt[3]{(x - 2)^3} + 2$.
=> a) Biểu thức $2x - 5$ là đa thức xác định với mọi $x \in \mathbb{R}$, nên $\sqrt[3]{2x - 5}$ xác định với mọi $x \in \mathbb{R}$.
=> b) Biểu thức $\dfrac{1}{x - 3}$ xác định khi $x - 3 \ne 0 \Leftrightarrow x \ne 3$. Vậy ĐKXĐ là $x \ne 3$.
=> c) Áp dụng $\sqrt[3]{A^3} = A$: $\sqrt[3]{(x - 2)^3} + 2 = (x - 2) + 2 = x$.
### 3. Lỗi hay gặp
x Nhầm điều kiện xác định của căn bậc ba với căn bậc hai: đặt $2x - 5 \ge 0$ cho $\sqrt[3]{2x - 5}$ là <b>sai</b> vì số âm vẫn có căn bậc ba.
x Viết $\sqrt[3]{-8} = 2$ hoặc kết luận số âm không có căn bậc ba. Đúng: $\sqrt[3]{-8} = -2$.
x Viết $\sqrt[3]{A^3} = |A|$ (nhầm với căn bậc hai $\sqrt{A^2} = |A|$). Căn bậc ba giữ nguyên dấu: $\sqrt[3]{A^3} = A$.
### 4. Mẹo nhớ
> Bảng lập phương cần thuộc lòng: $1^3 = 1;\ 2^3 = 8;\ 3^3 = 27;\ 4^3 = 64;\ 5^3 = 125;\ 6^3 = 216;\ 10^3 = 1000$.
> Căn bậc ba "dễ tính" hơn căn bậc hai: <b>nhận cả số âm, không cần giá trị tuyệt đối</b> khi rút $\sqrt[3]{A^3} = A$.
`});
