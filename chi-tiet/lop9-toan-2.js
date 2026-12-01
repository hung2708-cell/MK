(window.DETAIL_SRC = window.DETAIL_SRC || []).push({
  key: '9|Toán',
  order: 2,
  text: String.raw`
# Chương IV. Hệ thức lượng trong tam giác vuông
## Bài 11. Tỉ số lượng giác của góc nhọn
### 1. Lý thuyết trọng tâm
- Xét tam giác vuông có góc nhọn $\alpha$: cạnh đối diện với góc $\alpha$ là <b>cạnh đối</b>, cạnh góc vuông kề với góc $\alpha$ là <b>cạnh kề</b>, cạnh đối diện góc vuông là <b>cạnh huyền</b>.
! $\sin\alpha = \dfrac{\text{cạnh đối}}{\text{cạnh huyền}};\qquad \cos\alpha = \dfrac{\text{cạnh kề}}{\text{cạnh huyền}}$
! $\tan\alpha = \dfrac{\text{cạnh đối}}{\text{cạnh kề}};\qquad \cot\alpha = \dfrac{\text{cạnh kề}}{\text{cạnh đối}}$
- Với mọi góc nhọn $\alpha$ ($0^\circ < \alpha < 90^\circ$):
- $0 < \sin\alpha < 1$, $\ 0 < \cos\alpha < 1$, $\ \tan\alpha > 0$, $\ \cot\alpha > 0$.
! $\tan\alpha = \dfrac{\sin\alpha}{\cos\alpha};\qquad \cot\alpha = \dfrac{\cos\alpha}{\sin\alpha};\qquad \tan\alpha \cdot \cot\alpha = 1;\qquad \sin^2\alpha + \cos^2\alpha = 1$
- <b>Tỉ số lượng giác của hai góc phụ nhau:</b> Nếu $\alpha + \beta = 90^\circ$ thì:
! $\sin\alpha = \cos\beta;\qquad \cos\alpha = \sin\beta;\qquad \tan\alpha = \cot\beta;\qquad \cot\alpha = \tan\beta$
- <b>Bảng giá trị lượng giác của các góc đặc biệt:</b>
| Góc $\alpha$ | $30^\circ$ | $45^\circ$ | $60^\circ$ |
| $\sin\alpha$ | $\dfrac{1}{2}$ | $\dfrac{\sqrt{2}}{2}$ | $\dfrac{\sqrt{3}}{2}$ |
| $\cos\alpha$ | $\dfrac{\sqrt{3}}{2}$ | $\dfrac{\sqrt{2}}{2}$ | $\dfrac{1}{2}$ |
| $\tan\alpha$ | $\dfrac{\sqrt{3}}{3}$ | $1$ | $\sqrt{3}$ |
| $\cot\alpha$ | $\sqrt{3}$ | $1$ | $\dfrac{\sqrt{3}}{3}$ |
- <b>Sử dụng máy tính cầm tay (MTCT):</b>
- Đặt máy ở chế độ độ (chữ <b>D</b> trên màn hình). Tính $\sin, \cos, \tan$ bằng các phím tương ứng; tính $\cot\alpha$ bằng $\dfrac{1}{\tan\alpha}$.
- Tìm góc nhọn khi biết tỉ số lượng giác: dùng phím <b>SHIFT + sin / cos / tan</b> rồi nhấn phím độ – phút – giây ($^\circ\ '\ ''$) nếu cần đổi ra độ, phút, giây.
### 2. Ví dụ minh hoạ
?? Cho tam giác $ABC$ vuông tại $A$ có $AB = 6\text{ cm}$, $AC = 8\text{ cm}$. Tính các tỉ số lượng giác của góc $B$, từ đó suy ra các tỉ số lượng giác của góc $C$.
=> Áp dụng định lí Pythagore cho $\triangle ABC$ vuông tại $A$:
=> $BC = \sqrt{AB^2 + AC^2} = \sqrt{6^2 + 8^2} = \sqrt{36 + 64} = 10\text{ (cm)}$.
=> Đối với góc $B$: cạnh đối là $AC = 8$, cạnh kề là $AB = 6$, cạnh huyền là $BC = 10$.
=> $\sin B = \dfrac{AC}{BC} = \dfrac{8}{10} = \dfrac{4}{5}$; $\quad \cos B = \dfrac{AB}{BC} = \dfrac{6}{10} = \dfrac{3}{5}$.
=> $\tan B = \dfrac{AC}{AB} = \dfrac{8}{6} = \dfrac{4}{3}$; $\quad \cot B = \dfrac{AB}{AC} = \dfrac{6}{8} = \dfrac{3}{4}$.
=> Vì $\widehat{B} + \widehat{C} = 90^\circ$ (hai góc phụ nhau) nên:
=> $\sin C = \cos B = \dfrac{3}{5}$; $\ \cos C = \sin B = \dfrac{4}{5}$; $\ \tan C = \cot B = \dfrac{3}{4}$; $\ \cot C = \tan B = \dfrac{4}{3}$.
?? Không dùng máy tính, tính giá trị biểu thức: $A = \sin 30^\circ + \cos 60^\circ - \tan 45^\circ + \cot 60^\circ \cdot \tan 60^\circ$.
=> Thay các giá trị lượng giác của góc đặc biệt:
=> $\sin 30^\circ = \dfrac{1}{2}$, $\ \cos 60^\circ = \dfrac{1}{2}$, $\ \tan 45^\circ = 1$, và $\cot 60^\circ \cdot \tan 60^\circ = 1$.
=> $A = \dfrac{1}{2} + \dfrac{1}{2} - 1 + 1 = 1$.
?? Rút gọn biểu thức: $B = \sin^2 25^\circ + \sin^2 65^\circ - \tan 38^\circ \cdot \tan 52^\circ$.
=> Vì $25^\circ + 65^\circ = 90^\circ$ nên $\sin 65^\circ = \cos 25^\circ$.
=> Suy ra $\sin^2 25^\circ + \sin^2 65^\circ = \sin^2 25^\circ + \cos^2 25^\circ = 1$.
=> Vì $38^\circ + 52^\circ = 90^\circ$ nên $\tan 52^\circ = \cot 38^\circ$.
=> Suy ra $\tan 38^\circ \cdot \tan 52^\circ = \tan 38^\circ \cdot \cot 38^\circ = 1$.
=> Vậy $B = 1 - 1 = 0$.
?? Cho góc nhọn $\alpha$ biết $\sin\alpha = \dfrac{5}{13}$. Không tìm góc $\alpha$, hãy tính $\cos\alpha$, $\tan\alpha$ và $\cot\alpha$.
=> Ta có $\sin^2\alpha + \cos^2\alpha = 1 \Rightarrow \cos^2\alpha = 1 - \left(\dfrac{5}{13}\right)^2 = 1 - \dfrac{25}{169} = \dfrac{144}{169}$.
=> Vì $\alpha$ là góc nhọn nên $\cos\alpha > 0$, suy ra $\cos\alpha = \dfrac{12}{13}$.
=> $\tan\alpha = \dfrac{\sin\alpha}{\cos\alpha} = \dfrac{5}{13} : \dfrac{12}{13} = \dfrac{5}{12}$.
=> $\cot\alpha = \dfrac{1}{\tan\alpha} = \dfrac{12}{5}$.
### 3. Lỗi hay gặp
x Nhầm cạnh đối và cạnh kề khi đổi góc xét (ví dụ xét góc $C$ nhưng vẫn lấy cạnh đối của góc $B$). Luôn xác định rõ đang xét góc nào trước khi lập tỉ số.
x Để máy tính ở chế độ radian (chữ <b>R</b>) khi bấm $\sin 30^\circ$ dẫn đến kết quả sai. Phải chuyển máy về chế độ độ (chữ <b>D</b>).
x Viết sai $\sin^2\alpha = \sin(\alpha^2)$. Đúng: $\sin^2\alpha = (\sin\alpha)^2$.
### 4. Mẹo nhớ
> Câu vè kinh điển: "<b>Sin đi học</b> (đối/huyền), <b>Cos không hư</b> (kề/huyền), <b>Tan đoàn kết</b> (đối/kề), <b>Cot kết đoàn</b> (kề/đối)".
> Bảng giá trị $\sin$ cho $30^\circ, 45^\circ, 60^\circ$: $\dfrac{\sqrt{1}}{2},\ \dfrac{\sqrt{2}}{2},\ \dfrac{\sqrt{3}}{2}$; còn $\cos$ thì viết ngược lại!

## Bài 12. Một số hệ thức giữa cạnh, góc trong tam giác vuông và ứng dụng
### 1. Lý thuyết trọng tâm
- Xét tam giác $ABC$ vuông tại $A$ với cạnh huyền $BC = a$ và hai cạnh góc vuông $AC = b$, $AB = c$.
- <b>Hệ thức giữa cạnh góc vuông và cạnh huyền:</b> Trong tam giác vuông, mỗi cạnh góc vuông bằng cạnh huyền nhân với sin góc đối hoặc nhân với côsin góc kề.
! $b = a\sin B = a\cos C;\qquad c = a\sin C = a\cos B$
- <b>Hệ thức giữa hai cạnh góc vuông:</b> Trong tam giác vuông, mỗi cạnh góc vuông bằng cạnh góc vuông kia nhân với tang góc đối hoặc nhân với côtang góc kề.
! $b = c\tan B = c\cot C;\qquad c = b\tan C = b\cot B$
- <b>Giải tam giác vuông</b> là tìm tất cả các cạnh và các góc chưa biết của tam giác vuông đó khi biết trước một số yếu tố:
| Dữ kiện đã biết | Cách giải nhanh |
| Cạnh huyền và 1 góc nhọn | Tìm góc nhọn kia ($90^\circ - \alpha$); dùng $\sin, \cos$ tìm 2 cạnh góc vuông |
| 1 cạnh góc vuông và 1 góc nhọn | Tìm góc nhọn kia; dùng $\tan$ tìm cạnh góc vuông còn lại; dùng $\sin$ hoặc $\cos$ tìm cạnh huyền |
| 2 cạnh góc vuông | Dùng Pythagore tìm cạnh huyền; dùng $\tan$ tìm 1 góc nhọn rồi suy ra góc nhọn kia |
| Cạnh huyền và 1 cạnh góc vuông | Dùng Pythagore tìm cạnh góc vuông kia; dùng $\sin$ hoặc $\cos$ tìm 1 góc nhọn |
- <b>Ứng dụng thực tế:</b> Đo chiều cao của cây, toà nhà, cột cờ; đo khoảng cách giữa hai điểm bị ngăn cách (qua sông); tính góc nâng, góc hạ khi quan sát vật từ vị trí đặt giác kế.
### 2. Ví dụ minh hoạ
?? Giải tam giác $ABC$ vuông tại $A$, biết $BC = 10\text{ cm}$ và $\widehat{B} = 35^\circ$ (làm tròn độ dài cạnh đến chữ số thập phân thứ hai).
=> Góc nhọn còn lại: $\widehat{C} = 90^\circ - \widehat{B} = 90^\circ - 35^\circ = 55^\circ$.
=> Tính cạnh góc vuông $AC$ (đối diện góc $B$):
=> $AC = BC \cdot \sin B = 10 \cdot \sin 35^\circ \approx 10 \cdot 0{,}5736 \approx 5{,}74\text{ (cm)}$.
=> Tính cạnh góc vuông $AB$ (kề góc $B$):
=> $AB = BC \cdot \cos B = 10 \cdot \cos 35^\circ \approx 10 \cdot 0{,}8192 \approx 8{,}19\text{ (cm)}$.
=> Vậy $\widehat{C} = 55^\circ$, $AC \approx 5{,}74\text{ cm}$, $AB \approx 8{,}19\text{ cm}$.
?? Giải tam giác $ABC$ vuông tại $A$, biết $AB = 5\text{ cm}$ và $AC = 12\text{ cm}$ (làm tròn số đo góc đến độ).
=> Áp dụng định lí Pythagore: $BC = \sqrt{AB^2 + AC^2} = \sqrt{5^2 + 12^2} = \sqrt{169} = 13\text{ (cm)}$.
=> Ta có $\tan B = \dfrac{AC}{AB} = \dfrac{12}{5} = 2{,}4$.
=> Dùng MTCT bấm SHIFT + tan(2,4) được $\widehat{B} \approx 67^\circ$.
=> Suy ra $\widehat{C} = 90^\circ - \widehat{B} \approx 90^\circ - 67^\circ = 23^\circ$.
?? Tia nắng mặt trời tạo với mặt đất một góc $42^\circ$. Tại thời điểm đó, bóng của một cột đèn trên mặt đất dài $7{,}5\text{ m}$. Tính chiều cao của cột đèn (làm tròn đến chữ số thập phân thứ nhất).
=> Mô hình hoá bằng $\triangle ABC$ vuông tại $A$, trong đó $AB$ là chiều cao cột đèn, $AC = 7{,}5\text{ m}$ là chiều dài bóng trên mặt đất và $\widehat{C} = 42^\circ$.
=> Trong $\triangle ABC$ vuông tại $A$, ta có:
=> $AB = AC \cdot \tan C = 7{,}5 \cdot \tan 42^\circ \approx 7{,}5 \cdot 0{,}9004 \approx 6{,}8\text{ (m)}$.
=> Vậy cột đèn cao khoảng $6{,}8\text{ m}$.
?? Một chiếc thang dài $4\text{ m}$ được đặt tựa vào tường sao cho chân thang cách chân tường $1{,}5\text{ m}$. Tính góc tạo bởi chiếc thang và mặt đất (làm tròn đến phút).
=> Mô hình hoá bằng $\triangle ABC$ vuông tại $A$ ($A$ là chân tường, $B$ là đỉnh thang, $C$ là chân thang) với $BC = 4\text{ m}$, $AC = 1{,}5\text{ m}$.
=> Góc giữa thang và mặt đất là $\widehat{C}$. Ta có:
=> $\cos C = \dfrac{AC}{BC} = \dfrac{1{,}5}{4} = 0{,}375$.
=> Dùng MTCT tìm góc: $\widehat{C} \approx 67^\circ 58'$.
=> Vậy thang tạo với mặt đất một góc khoảng $67^\circ 58'$.
### 3. Lỗi hay gặp
x Nhầm phép nhân với phép chia khi tìm cạnh huyền: biết cạnh đối $b$ và góc $B$, lại viết $a = b \cdot \sin B$. Đúng: $b = a\sin B \Rightarrow a = \dfrac{b}{\sin B}$.
x Dùng kết quả trung gian đã làm tròn quá sớm để tính tiếp, gây sai số tích luỹ. Nên dùng dữ kiện đề bài cho để tính từng đại lượng, hoặc giữ nhiều chữ số thập phân ở bước trung gian.
x Trong bài toán thực tế có đặt giác kế cao $h$ so với mặt đất nhưng quên cộng thêm $h$ vào chiều cao vật cần đo.
### 4. Mẹo nhớ
> Tìm cạnh góc vuông từ cạnh huyền: luôn là <b>nhân</b> ($\sin$ đối, $\cos$ kề); tìm cạnh huyền từ cạnh góc vuông: luôn là <b>chia</b>.
> Khi gặp bài toán thực tế, hãy vẽ nhanh tam giác vuông, đánh dấu đúng góc vuông, cạnh đã biết và ẩn cần tìm trước khi chọn $\sin, \cos$ hay $\tan$.

# Chương V. Đường tròn
## Bài 13. Mở đầu về đường tròn
### 1. Lý thuyết trọng tâm
! <b>Đường tròn tâm $O$, bán kính $R$</b> (với $R > 0$), kí hiệu là $(O; R)$ hoặc $(O)$, là hình gồm tất cả các điểm cách điểm $O$ một khoảng bằng $R$.
- <b>Hình tròn</b> tâm $O$, bán kính $R$ gồm tất cả các điểm nằm trên đường tròn và nằm bên trong đường tròn $(O; R)$ (tức các điểm $M$ thoả mãn $OM \le R$).
- <b>Vị trí tương đối của một điểm $M$ đối với đường tròn $(O; R)$:</b>
| Vị trí của điểm $M$ | Hệ thức giữa $OM$ và $R$ |
| Điểm $M$ nằm <b>trên</b> đường tròn $(O; R)$ | $OM = R$ |
| Điểm $M$ nằm <b>trong</b> đường tròn $(O; R)$ | $OM < R$ |
| Điểm $M$ nằm <b>ngoài</b> đường tròn $(O; R)$ | $OM > R$ |
- <b>Tính đối xứng của đường tròn:</b>
! Đường tròn là hình có <b>tâm đối xứng</b>: tâm $O$ của đường tròn là tâm đối xứng duy nhất của nó (nếu $A \in (O; R)$ thì điểm $A'$ đối xứng với $A$ qua $O$ cũng thuộc $(O; R)$).
! Đường tròn là hình có <b>trục đối xứng</b>: bất kì đường thẳng nào đi qua tâm $O$ cũng là một trục đối xứng của đường tròn (đường tròn có vô số trục đối xứng).
- <b>Đường tròn đi qua các đỉnh của hình chữ nhật / hình vuông:</b> Bốn đỉnh của một hình chữ nhật (hoặc hình vuông) luôn cùng thuộc một đường tròn có tâm là giao điểm hai đường chéo và bán kính bằng nửa độ dài đường chéo.
### 2. Ví dụ minh hoạ
?? Cho đường tròn $(O; 5\text{ cm})$ và ba điểm $A, B, C$ thoả mãn $OA = 3\text{ cm}$, $OB = 5\text{ cm}$, $OC = 7\text{ cm}$. Xác định vị trí của mỗi điểm đối với đường tròn $(O; 5\text{ cm})$.
=> So sánh khoảng cách từ tâm $O$ đến từng điểm với bán kính $R = 5\text{ cm}$:
=> $OA = 3\text{ cm} < 5\text{ cm} \Rightarrow$ điểm $A$ nằm <b>trong</b> đường tròn $(O; 5\text{ cm})$.
=> $OB = 5\text{ cm} = R \Rightarrow$ điểm $B$ nằm <b>trên</b> đường tròn $(O; 5\text{ cm})$.
=> $OC = 7\text{ cm} > 5\text{ cm} \Rightarrow$ điểm $C$ nằm <b>ngoài</b> đường tròn $(O; 5\text{ cm})$.
?? Cho hình chữ nhật $ABCD$ có $AB = 6\text{ cm}$, $BC = 8\text{ cm}$. Chứng minh rằng bốn điểm $A, B, C, D$ cùng thuộc một đường tròn. Tính bán kính của đường tròn đó.
=> Gọi $O$ là giao điểm hai đường chéo $AC$ và $BD$ của hình chữ nhật $ABCD$.
=> Theo tính chất hình chữ nhật, hai đường chéo bằng nhau và cắt nhau tại trung điểm mỗi đường nên $OA = OB = OC = OD = \dfrac{AC}{2}$.
=> Do đó bốn điểm $A, B, C, D$ cùng thuộc đường tròn tâm $O$, bán kính $R = \dfrac{AC}{2}$.
=> Xét $\triangle ABC$ vuông tại $B$, theo định lí Pythagore:
=> $AC = \sqrt{AB^2 + BC^2} = \sqrt{6^2 + 8^2} = 10\text{ (cm)}$.
=> Vậy bán kính đường tròn là $R = \dfrac{10}{2} = 5\text{ cm}$.
?? Trên mặt phẳng toạ độ $Oxy$, cho điểm $M(3; -4)$. Xác định vị trí của điểm $M$ đối với đường tròn tâm $O(0; 0)$, bán kính $R = 5$. Tìm toạ độ điểm $M'$ đối xứng với $M$ qua tâm $O$ và chứng tỏ $M'$ cũng thuộc đường tròn đó.
=> Khoảng cách từ $O(0; 0)$ đến $M(3; -4)$ là: $OM = \sqrt{3^2 + (-4)^2} = \sqrt{9 + 16} = 5 = R$.
=> Vậy điểm $M$ nằm <b>trên</b> đường tròn $(O; 5)$.
=> Điểm $M'$ đối xứng với $M(3; -4)$ qua gốc toạ độ $O$ có toạ độ $M'(-3; 4)$.
=> Ta có $OM' = \sqrt{(-3)^2 + 4^2} = 5 = R$ (hoặc theo tính đối xứng tâm của đường tròn), nên $M' \in (O; 5)$.
?? Cho tam giác $ABC$ vuông tại $A$ có trung tuyến $AM$ ($M$ là trung điểm $BC$). Chứng minh ba điểm $A, B, C$ cùng nằm trên đường tròn đường kính $BC$.
=> Trong tam giác vuông $ABC$, đường trung tuyến ứng với cạnh huyền bằng nửa cạnh huyền: $MA = MB = MC = \dfrac{BC}{2}$.
=> Do đó ba điểm $A, B, C$ cùng cách đều điểm $M$ một khoảng bằng $R = \dfrac{BC}{2}$.
=> Vậy $A, B, C$ cùng nằm trên đường tròn tâm $M$, đường kính $BC$.
### 3. Lỗi hay gặp
x Nhầm lẫn giữa <b>đường tròn</b> (chỉ gồm các điểm cách tâm đúng bằng $R$, là "đường viền") và <b>hình tròn</b> (gồm cả đường viền và phần miền bên trong).
x Cho rằng đường tròn chỉ có 2 trục đối xứng (như hai đường kính vuông góc). Thực tế mọi đường thẳng đi qua tâm đều là trục đối xứng, nên đường tròn có <b>vô số</b> trục đối xứng.
### 4. Mẹo nhớ
> Muốn chứng minh nhiều điểm cùng thuộc một đường tròn, hãy tìm một điểm $O$ sao cho khoảng cách từ $O$ đến tất cả các điểm đó bằng nhau.
> Tam giác vuông tại $A$ → luôn nội tiếp đường tròn đường kính cạnh huyền $BC$, tâm là trung điểm $BC$.

## Bài 14. Cung và dây của một đường tròn
### 1. Lý thuyết trọng tâm
- <b>Dây (dây cung)</b> của đường tròn là đoạn thẳng nối hai điểm phân biệt nằm trên đường tròn.
- <b>Đường kính</b> là dây đi qua tâm đường tròn. Đường tròn bán kính $R$ có đường kính $d = 2R$.
! <b>Định lí:</b> Trong một đường tròn, đường kính là dây có độ dài lớn nhất. Tức là với mọi dây $AB$ của $(O; R)$, ta có $AB \le 2R$ (dấu "=" xảy ra khi và chỉ khi $AB$ là đường kính).
- <b>Góc ở tâm</b> là góc có đỉnh trùng với tâm của đường tròn.
- <b>Cung tròn:</b> Hai điểm $A, B$ trên đường tròn chia đường tròn thành hai phần, mỗi phần là một <b>cung</b> có hai mút là $A$ và $B$, kí hiệu $\overset{\frown}{AB}$ (để phân biệt hai cung, viết thêm điểm ở giữa: $\overset{\frown}{AmB}$, $\overset{\frown}{AnB}$).
- Nếu $AB$ là đường kính thì mỗi cung là một <b>nửa đường tròn</b>. Nếu $AB$ không là đường kính thì cung nằm bên trong góc ở tâm $\widehat{AOB}$ (nhỏ hơn $180^\circ$) là <b>cung nhỏ</b>, cung còn lại là <b>cung lớn</b>.
- <b>Số đo cung:</b>
! Số đo của cung nhỏ bằng số đo của góc ở tâm chắn cung đó: $\text{sđ}\overset{\frown}{AmB} = \widehat{AOB}\ (0^\circ < \text{sđ}\overset{\frown}{AmB} < 180^\circ)$.
! Số đo của cung lớn bằng hiệu giữa $360^\circ$ và số đo cung nhỏ có chung hai mút: $\text{sđ}\overset{\frown}{AnB} = 360^\circ - \text{sđ}\overset{\frown}{AmB}$.
- Số đo của nửa đường tròn bằng $180^\circ$; cung cả đường tròn có số đo $360^\circ$; cung không có số đo $0^\circ$.
- <b>Cộng số đo hai cung:</b> Nếu điểm $C$ nằm trên cung $AB$ thì $\text{sđ}\overset{\frown}{AB} = \text{sđ}\overset{\frown}{AC} + \text{sđ}\overset{\frown}{CB}$.
- Trong một đường tròn (hay hai đường tròn bằng nhau), hai cung được gọi là bằng nhau nếu chúng có số đo bằng nhau.
### 2. Ví dụ minh hoạ
?? Cho đường tròn $(O; 5\text{ cm})$ và dây $AB = 8\text{ cm}$. Tính khoảng cách từ tâm $O$ đến dây $AB$.
=> Kẻ $OH \perp AB$ tại $H$. Xét $\triangle OAB$ có $OA = OB = 5\text{ cm}$ nên $\triangle OAB$ cân tại $O$.
=> Do đó đường cao $OH$ đồng thời là đường trung tuyến: $AH = HB = \dfrac{AB}{2} = \dfrac{8}{2} = 4\text{ (cm)}$.
=> Áp dụng định lí Pythagore cho $\triangle OHA$ vuông tại $H$:
=> $OH = \sqrt{OA^2 - AH^2} = \sqrt{5^2 - 4^2} = \sqrt{25 - 16} = 3\text{ (cm)}$.
=> Vậy khoảng cách từ tâm $O$ đến dây $AB$ là $3\text{ cm}$.
?? Cho đường tròn $(O)$ và hai điểm $A, B$ thuộc đường tròn sao cho $\widehat{AOB} = 110^\circ$. Tính số đo cung nhỏ $AB$ và số đo cung lớn $AB$.
=> Góc ở tâm $\widehat{AOB} = 110^\circ$ chắn cung nhỏ $AB$, nên $\text{sđ}\overset{\frown}{AB}_{\text{nhỏ}} = 110^\circ$.
=> Số đo cung lớn $AB$ là: $\text{sđ}\overset{\frown}{AB}_{\text{lớn}} = 360^\circ - 110^\circ = 250^\circ$.
?? Trên đường tròn $(O; R)$ lấy hai điểm $A, B$ sao cho dây $AB = R$. Tính số đo cung nhỏ $AB$ và cung lớn $AB$.
=> Xét $\triangle OAB$ có $OA = OB = AB = R$ nên $\triangle OAB$ là tam giác đều.
=> Suy ra $\widehat{AOB} = 60^\circ$.
=> Vậy $\text{sđ}\overset{\frown}{AB}_{\text{nhỏ}} = 60^\circ$ và $\text{sđ}\overset{\frown}{AB}_{\text{lớn}} = 360^\circ - 60^\circ = 300^\circ$.
?? Tính góc ở tâm tạo bởi kim giờ và kim phút của đồng hồ vào lúc 4 giờ đúng và vào lúc 5 giờ đúng.
=> Mặt đồng hồ là đường tròn $360^\circ$ chia đều thành 12 khoảng giờ, mỗi khoảng ứng với $\dfrac{360^\circ}{12} = 30^\circ$.
=> Lúc 4 giờ đúng: kim phút chỉ số 12, kim giờ chỉ số 4 (cách nhau 4 khoảng) $\Rightarrow$ góc ở tâm bằng $4 \cdot 30^\circ = 120^\circ$.
=> Lúc 5 giờ đúng: cách nhau 5 khoảng $\Rightarrow$ góc ở tâm bằng $5 \cdot 30^\circ = 150^\circ$.
### 3. Lỗi hay gặp
x Nhầm lẫn giữa <b>số đo cung</b> (tính bằng độ, $^\circ$) và <b>độ dài cung</b> (tính bằng $\text{cm}, \text{m}$). Hai đường tròn có bán kính khác nhau vẫn có thể có hai cung cùng số đo $60^\circ$ nhưng độ dài khác nhau.
x Khi đề bài hỏi "số đo cung $AB$" mà không ghi rõ, cần phân biệt rõ cung nhỏ và cung lớn (theo quy ước, kí hiệu $\overset{\frown}{AB}$ chỉ cung nhỏ khi không có chú thích thêm).
### 4. Mẹo nhớ
> Dây càng gần tâm thì càng dài; đi qua tâm (đường kính) thì dài nhất ($2R$).
> Với tam giác cân $OAB$ (có $OA = OB = R$), hạ $OH \perp AB$ luôn chia đôi dây $AB$ — đây là "chìa khoá" tính khoảng cách từ tâm đến dây bằng Pythagore.

## Bài 15. Độ dài của cung tròn. Diện tích hình quạt tròn và hình vành khuyên
### 1. Lý thuyết trọng tâm
- <b>Độ dài (chu vi) đường tròn</b> bán kính $R$ (đường kính $d = 2R$):
! $C = 2\pi R = \pi d\qquad (\pi \approx 3{,}14)$
- <b>Độ dài $l$ của một cung $n^\circ$</b> trên đường tròn bán kính $R$:
! $l = \dfrac{n}{180}\pi R$
- <b>Diện tích hình tròn</b> bán kính $R$: $S = \pi R^2$.
- <b>Hình quạt tròn</b> là phần hình tròn giới hạn bởi một cung tròn và hai bán kính đi qua hai mút của cung đó.
- <b>Diện tích hình quạt tròn</b> bán kính $R$, ứng với cung $n^\circ$ (có độ dài cung là $l$):
! $S_q = \dfrac{n}{360}\pi R^2 = \dfrac{l \cdot R}{2}$
- <b>Hình vành khuyên</b> (vành khăn) là phần nằm giữa hai đường tròn có cùng tâm và bán kính khác nhau ($R > r$).
- <b>Diện tích hình vành khuyên</b> giới hạn bởi hai đường tròn đồng tâm $(O; R)$ và $(O; r)$ ($R > r$):
! $S_v = \pi(R^2 - r^2)$
| Đại lượng | Công thức | Ghi chú |
| Chu vi đường tròn | $C = 2\pi R$ | $d = 2R$ |
| Độ dài cung $n^\circ$ | $l = \dfrac{n}{180}\pi R$ | Tỉ lệ thuận với $n$ và $R$ |
| Diện tích hình tròn | $S = \pi R^2$ | Đơn vị diện tích |
| Diện tích hình quạt $n^\circ$ | $S_q = \dfrac{n}{360}\pi R^2 = \dfrac{lR}{2}$ | $l$ là độ dài cung của quạt |
| Diện tích hình vành khuyên | $S_v = \pi(R^2 - r^2)$ | $R > r > 0$ |
### 2. Ví dụ minh hoạ
?? Cho đường tròn $(O; 6\text{ cm})$. Tính độ dài cung $60^\circ$ và diện tích hình quạt tròn ứng với cung đó (theo $\pi$ và làm tròn đến chữ số thập phân thứ hai với $\pi \approx 3{,}14$).
=> Độ dài cung $60^\circ$ trên $(O; 6\text{ cm})$:
=> $l = \dfrac{60}{180}\pi \cdot 6 = 2\pi \approx 2 \cdot 3{,}14 = 6{,}28\text{ (cm)}$.
=> Diện tích hình quạt tròn ứng với cung $60^\circ$:
=> $S_q = \dfrac{60}{360}\pi \cdot 6^2 = 6\pi \approx 6 \cdot 3{,}14 = 18{,}84\text{ (cm}^2\text{)}$.
=> (Kiểm tra lại bằng công thức $S_q = \dfrac{l \cdot R}{2} = \dfrac{2\pi \cdot 6}{2} = 6\pi$ — khớp hoàn toàn!)
?? Một hình quạt tròn có bán kính $R = 9\text{ cm}$ và diện tích bằng $27\pi\text{ cm}^2$. Tính số đo cung và độ dài cung của hình quạt đó.
=> Từ $S_q = \dfrac{n}{360}\pi R^2$, thay $S_q = 27\pi$ và $R = 9$:
=> $27\pi = \dfrac{n}{360}\pi \cdot 81 \Rightarrow n = \dfrac{27 \cdot 360}{81} = 120$. Vậy số đo cung là $120^\circ$.
=> Độ dài cung: $l = \dfrac{2S_q}{R} = \dfrac{2 \cdot 27\pi}{9} = 6\pi\text{ (cm)}$.
?? Một đĩa CD có dạng hình vành khuyên với bán kính ngoài $R = 6\text{ cm}$ và bán kính lỗ tròn ở giữa $r = 1\text{ cm}$. Tính diện tích bề mặt của đĩa CD (làm tròn đến chữ số thập phân thứ nhất, lấy $\pi \approx 3{,}14$).
=> Áp dụng công thức diện tích hình vành khuyên:
=> $S_v = \pi(R^2 - r^2) = \pi(6^2 - 1^2) = 35\pi\text{ (cm}^2\text{)}$.
=> Với $\pi \approx 3{,}14$: $S_v \approx 35 \cdot 3{,}14 = 109{,}9\text{ (cm}^2\text{)}$.
?? Một chiếc quạt giấy khi mở hết tạo thành hình quạt tròn bán kính $25\text{ cm}$, góc ở tâm $150^\circ$. Phần nan tre không dán giấy ở gần tâm là hình quạt tròn bán kính $10\text{ cm}$. Tính diện tích phần giấy dán (một mặt) của chiếc quạt (theo $\pi$).
=> Diện tích phần giấy là hiệu diện tích hai hình quạt cùng góc $150^\circ$ với bán kính $R = 25\text{ cm}$ và $r = 10\text{ cm}$:
=> $S = \dfrac{150}{360}\pi R^2 - \dfrac{150}{360}\pi r^2 = \dfrac{5}{12}\pi(25^2 - 10^2)$.
=> $= \dfrac{5}{12}\pi(625 - 100) = \dfrac{5}{12}\pi \cdot 525 = \dfrac{875}{4}\pi = 218{,}75\pi\text{ (cm}^2\text{)}$.
### 3. Lỗi hay gặp
x Nhầm mẫu số 180 và 360: viết sai $l = \dfrac{n}{360}\pi R$ (thiếu hệ số 2) hoặc $S_q = \dfrac{n}{180}\pi R^2$. Nhớ: cả đường tròn là $360^\circ$, chu vi $2\pi R$ rút gọn $\dfrac{2}{360} = \dfrac{1}{180}$, còn diện tích $\pi R^2$ giữ nguyên mẫu $360$.
x Tính diện tích hình vành khuyên bằng công thức sai $\pi(R - r)^2$. Đúng: $\pi(R^2 - r^2) = \pi(R - r)(R + r)$.
x Nhầm đường kính $d$ thành bán kính $R$ khi thay vào công thức $S = \pi R^2$.
### 4. Mẹo nhớ
> Cả đường tròn ứng với $360^\circ$: muốn tính phần $n^\circ$ chỉ cần nhân công thức cả đường tròn với tỉ số $\dfrac{n}{360}$!
> Hình quạt tròn giống "miếng bánh tam giác cong": diện tích bằng nửa đáy ($l$) nhân chiều cao ($R$), tức $S_q = \dfrac{lR}{2}$.

## Bài 16. Vị trí tương đối của đường thẳng và đường tròn
### 1. Lý thuyết trọng tâm
- Cho đường tròn $(O; R)$ và đường thẳng $a$. Gọi $d = OH$ là khoảng cách từ tâm $O$ đến đường thẳng $a$ ($H \in a$, $OH \perp a$).
- <b>Ba vị trí tương đối của đường thẳng và đường tròn:</b>
| Vị trí tương đối | Số điểm chung | Hệ thức giữa $d$ và $R$ | Tên gọi đường thẳng $a$ |
| Cắt nhau | $2$ | $d < R$ | Cát tuyến |
| Tiếp xúc nhau | $1$ | $d = R$ | Tiếp tuyến (điểm chung là tiếp điểm) |
| Không giao nhau | $0$ | $d > R$ | — |
- <b>Tính chất của tiếp tuyến:</b>
! Nếu một đường thẳng là tiếp tuyến của một đường tròn thì nó <b>vuông góc</b> với bán kính đi qua tiếp điểm.
- <b>Dấu hiệu nhận biết tiếp tuyến:</b>
! Nếu một đường thẳng đi qua một điểm nằm trên đường tròn và vuông góc với bán kính đi qua điểm đó thì đường thẳng ấy là <b>tiếp tuyến</b> của đường tròn.
- <b>Tính chất của hai tiếp tuyến cắt nhau:</b> Nếu hai tiếp tuyến của đường tròn $(O)$ cắt nhau tại điểm $M$ (với hai tiếp điểm là $A$ và $B$) thì:
! 1) Điểm $M$ cách đều hai tiếp điểm: $MA = MB$.
! 2) Tia $MO$ là tia phân giác của góc $\widehat{AMB}$ tạo bởi hai tiếp tuyến.
! 3) Tia $OM$ là tia phân giác của góc $\widehat{AOB}$ tạo bởi hai bán kính đi qua các tiếp điểm.
- Hệ quả hay dùng: $OM$ là đường trung trực của đoạn nối hai tiếp điểm $AB$ ($OM \perp AB$ tại trung điểm của $AB$).
### 2. Ví dụ minh hoạ
?? Cho đường tròn $(O; 6\text{ cm})$ và đường thẳng $a$ cách tâm $O$ một khoảng $d$. Xác định vị trí tương đối của $a$ và $(O; 6\text{ cm})$ trong các trường hợp: a) $d = 4\text{ cm}$; b) $d = 6\text{ cm}$; c) $d = 8\text{ cm}$.
=> So sánh $d$ với bán kính $R = 6\text{ cm}$:
=> a) $d = 4 < 6 = R \Rightarrow$ đường thẳng $a$ và $(O)$ <b>cắt nhau</b> (có 2 điểm chung).
=> b) $d = 6 = R \Rightarrow$ đường thẳng $a$ và $(O)$ <b>tiếp xúc nhau</b> (có 1 điểm chung).
=> c) $d = 8 > 6 = R \Rightarrow$ đường thẳng $a$ và $(O)$ <b>không giao nhau</b> (không có điểm chung).
?? Từ điểm $M$ nằm ngoài đường tròn $(O; 3\text{ cm})$ với $OM = 5\text{ cm}$, kẻ hai tiếp tuyến $MA, MB$ tới $(O)$ ($A, B$ là các tiếp điểm). Tính độ dài $MA, MB$ và độ dài đoạn thẳng $AB$.
=> Vì $MA$ là tiếp tuyến của $(O)$ tại $A$ nên $OA \perp MA$, suy ra $\triangle OAM$ vuông tại $A$.
=> Theo định lí Pythagore: $MA = \sqrt{OM^2 - OA^2} = \sqrt{5^2 - 3^2} = \sqrt{16} = 4\text{ (cm)}$.
=> Theo tính chất hai tiếp tuyến cắt nhau: $MB = MA = 4\text{ cm}$.
=> Gọi $H$ là giao điểm của $OM$ và $AB$. Vì $OA = OB$ và $MA = MB$ nên $OM$ là đường trung trực của $AB$, suy ra $AH \perp OM$ và $AB = 2AH$.
=> Trong $\triangle OAM$ vuông tại $A$, diện tích $S = \dfrac{1}{2}OA \cdot MA = \dfrac{1}{2}OM \cdot AH$.
=> Suy ra $AH = \dfrac{OA \cdot MA}{OM} = \dfrac{3 \cdot 4}{5} = 2{,}4\text{ (cm)}$.
=> Vậy $AB = 2AH = 4{,}8\text{ cm}$.
?? Cho điểm $A$ nằm trên đường tròn $(O; R)$ và điểm $B$ sao cho $OA = 6\text{ cm}$, $AB = 8\text{ cm}$, $OB = 10\text{ cm}$. Chứng minh rằng đường thẳng $AB$ là tiếp tuyến của đường tròn $(O; 6\text{ cm})$.
=> Ta có $OA^2 + AB^2 = 6^2 + 8^2 = 36 + 64 = 100 = 10^2 = OB^2$.
=> Theo định lí Pythagore đảo, $\triangle OAB$ vuông tại $A$, suy ra $AB \perp OA$ tại $A$.
=> Vì $A \in (O; 6\text{ cm})$ và $AB \perp OA$ tại $A$, theo dấu hiệu nhận biết tiếp tuyến, đường thẳng $AB$ là tiếp tuyến của $(O; 6\text{ cm})$.
?? Từ điểm $M$ nằm ngoài $(O; R)$, kẻ hai tiếp tuyến $MA, MB$ sao cho $\widehat{AMB} = 60^\circ$. Tính $OM$ và $MA$ theo $R$.
=> Theo tính chất hai tiếp tuyến cắt nhau, $MO$ là tia phân giác của $\widehat{AMB}$ nên $\widehat{AMO} = \dfrac{60^\circ}{2} = 30^\circ$.
=> Xét $\triangle OAM$ vuông tại $A$:
=> $\sin\widehat{AMO} = \dfrac{OA}{OM} \Rightarrow OM = \dfrac{OA}{\sin 30^\circ} = \dfrac{R}{1/2} = 2R$.
=> $\tan\widehat{AMO} = \dfrac{OA}{MA} \Rightarrow MA = \dfrac{OA}{\tan 30^\circ} = \dfrac{R}{\sqrt{3}/3} = R\sqrt{3}$.
### 3. Lỗi hay gặp
x Chứng minh tiếp tuyến nhưng chỉ chứng minh $a \perp OA$ mà quên chỉ ra điểm $A$ nằm <b>trên</b> đường tròn $(O; R)$ (tức $OA = R$). Cần đủ cả hai điều kiện: $A \in (O; R)$ và $a \perp OA$ tại $A$.
x Nhầm $OM$ là phân giác của góc tạo bởi hai tiếp tuyến với việc cho rằng $OM = OA + MA$. Thực tế $OM > MA$ và $OM^2 = OA^2 + MA^2$.
### 4. Mẹo nhớ
> Muốn chứng minh đường thẳng $a$ là tiếp tuyến của $(O; R)$, có 2 cách chính: chứng minh $d(O, a) = R$, hoặc chỉ ra giao điểm $A \in (O; R)$ và $a \perp OA$.
> Gặp hình hai tiếp tuyến cắt nhau $MA, MB$: nhớ ngay bộ tứ "$MA = MB$, $OA \perp MA$, $OB \perp MB$, $OM$ là trung trực của $AB$".

## Bài 17. Vị trí tương đối của hai đường tròn
### 1. Lý thuyết trọng tâm
- Cho hai đường tròn $(O; R)$ và $(O'; r)$ với $R \ge r > 0$. Đặt $d = OO'$ là khoảng cách giữa hai tâm (đoạn nối tâm).
- <b>Các vị trí tương đối của hai đường tròn:</b>
| Vị trí tương đối | Số điểm chung | Hệ thức giữa $d, R, r$ |
| Hai đường tròn <b>cắt nhau</b> | $2$ | $R - r < d < R + r$ |
| <b>Tiếp xúc ngoài</b> | $1$ | $d = R + r$ |
| <b>Tiếp xúc trong</b> ($R > r$) | $1$ | $d = R - r > 0$ |
| <b>Ở ngoài nhau</b> | $0$ | $d > R + r$ |
| <b>Đựng nhau</b> ($R > r$) | $0$ | $d < R - r$ (nếu $d = 0$: đồng tâm) |
- <b>Tính chất của đường nối tâm $OO'$</b> (khi $O \ne O'$):
! Đường nối tâm $OO'$ là <b>trục đối xứng</b> của hình gồm cả hai đường tròn.
! Nếu hai đường tròn <b>cắt nhau</b> tại $A$ và $B$ thì đường nối tâm $OO'$ là <b>đường trung trực</b> của dây chung $AB$ ($OO' \perp AB$ tại trung điểm $H$ của $AB$).
! Nếu hai đường tròn <b>tiếp xúc nhau</b> tại $A$ thì tiếp điểm $A$ nằm trên đường nối tâm $OO'$ (thẳng hàng: $O, A, O'$).
- Hai đường tròn có bán kính bằng nhau ($R = r$) không thể tiếp xúc trong hay đựng nhau (nếu $d = 0$ thì chúng trùng nhau).
### 2. Ví dụ minh hoạ
?? Cho hai đường tròn $(O; 5\text{ cm})$ và $(O'; 3\text{ cm})$. Xác định vị trí tương đối của hai đường tròn khi: a) $OO' = 10\text{ cm}$; b) $OO' = 8\text{ cm}$; c) $OO' = 5\text{ cm}$; d) $OO' = 2\text{ cm}$; e) $OO' = 1\text{ cm}$.
=> Ta tính tổng và hiệu hai bán kính: $R + r = 5 + 3 = 8\text{ cm}$; $\ R - r = 5 - 3 = 2\text{ cm}$.
=> a) $d = 10 > 8 = R + r \Rightarrow$ hai đường tròn <b>ở ngoài nhau</b>.
=> b) $d = 8 = R + r \Rightarrow$ hai đường tròn <b>tiếp xúc ngoài</b>.
=> c) $2 < d = 5 < 8$ (tức $R - r < d < R + r$) $\Rightarrow$ hai đường tròn <b>cắt nhau</b>.
=> d) $d = 2 = R - r \Rightarrow$ hai đường tròn <b>tiếp xúc trong</b>.
=> e) $d = 1 < 2 = R - r \Rightarrow$ hai đường tròn <b>đựng nhau</b> ($(O; 5)$ đựng $(O'; 3)$).
?? Cho hai đường tròn $(O; 15\text{ cm})$ và $(O'; 13\text{ cm})$ cắt nhau tại $A$ và $B$ với $OO' = 14\text{ cm}$. Gọi $H$ là giao điểm của $OO'$ và $AB$, biết $OH = 9\text{ cm}$. Tính độ dài dây chung $AB$.
=> Vì hai đường tròn cắt nhau tại $A, B$ nên đường nối tâm $OO'$ là đường trung trực của dây chung $AB$.
=> Suy ra $OO' \perp AB$ tại $H$ và $H$ là trung điểm của $AB$ ($AB = 2AH$).
=> Xét $\triangle OHA$ vuông tại $H$ có $OA = 15\text{ cm}$, $OH = 9\text{ cm}$:
=> $AH = \sqrt{OA^2 - OH^2} = \sqrt{15^2 - 9^2} = \sqrt{225 - 81} = \sqrt{144} = 12\text{ (cm)}$.
=> (Kiểm tra với đường tròn $(O')$: $O'H = OO' - OH = 14 - 9 = 5\text{ cm}$, $\sqrt{5^2 + 12^2} = 13 = O'A$ — hoàn toàn chính xác!)
=> Vậy độ dài dây chung là $AB = 2AH = 2 \cdot 12 = 24\text{ cm}$.
?? Cho hai đường tròn $(O; 6\text{ cm})$ và $(O'; 4\text{ cm})$ tiếp xúc ngoài tại $A$. Kẻ tiếp tuyến chung ngoài $BC$ với $B \in (O)$ và $C \in (O')$. Tính độ dài đoạn thẳng $BC$.
=> Vì hai đường tròn tiếp xúc ngoài tại $A$ nên $OO' = R + r = 6 + 4 = 10\text{ cm}$.
=> Vì $BC$ là tiếp tuyến chung nên $OB \perp BC$ và $O'C \perp BC$, suy ra $OB \parallel O'C$.
=> Kẻ $O'H \perp OB$ tại $H$. Tứ giác $BCO'H$ có ba góc vuông nên là hình chữ nhật, suy ra $O'H = BC$ và $BH = O'C = 4\text{ cm}$.
=> Do đó $OH = OB - BH = 6 - 4 = 2\text{ cm}$.
=> Áp dụng định lí Pythagore cho $\triangle OHO'$ vuông tại $H$:
=> $O'H = \sqrt{OO'^2 - OH^2} = \sqrt{10^2 - 2^2} = \sqrt{96} = 4\sqrt{6}\text{ (cm)}$.
=> Vậy $BC = 4\sqrt{6}\text{ cm}$.
?? Cho hai đường tròn $(O; 6\text{ cm})$ và $(O'; 2\text{ cm})$ tiếp xúc trong tại $A$. Vẽ đường kính $AB$ của $(O)$. Tính độ dài $OO'$ và $O'B$.
=> Vì hai đường tròn tiếp xúc trong tại $A$ nên ba điểm $O, O', A$ thẳng hàng và $O'$ nằm giữa $O$ và $A$, với $OO' = R - r = 6 - 2 = 4\text{ cm}$.
=> Vì $AB$ là đường kính của $(O)$ nên $O$ nằm giữa $A$ và $B$, và $OB = R = 6\text{ cm}$.
=> Do $O'$ nằm giữa $O$ và $A$ còn $O$ nằm giữa $A$ và $B$, nên $O$ nằm giữa $O'$ và $B$.
=> Suy ra $O'B = O'O + OB = 4 + 6 = 10\text{ cm}$ (cũng bằng $AB - 2r = 12 - 2 = 10\text{ cm}$).
### 3. Lỗi hay gặp
x Quên điều kiện $R - r < d$ khi xét hai đường tròn cắt nhau (chỉ kiểm tra $d < R + r$). Nếu $d \le R - r$ thì hai đường tròn không cắt nhau mà tiếp xúc trong hoặc đựng nhau.
x Khi hai bán kính cho theo thứ tự nhỏ trước, lớn sau (ví dụ $R_1 = 3$, $R_2 = 7$), lấy $R_1 - R_2 = -4$ thay vì lấy hiệu dương $\lvert R_1 - R_2 \rvert = 4$.
### 4. Mẹo nhớ
> Hình dung trục số của $d = OO'$ với hai mốc quan trọng $R - r$ và $R + r$:
> Nhỏ hơn $R - r$ → <b>đựng nhau</b>; bằng $R - r$ → <b>tiếp xúc trong</b>; nằm giữa → <b>cắt nhau</b>; bằng $R + r$ → <b>tiếp xúc ngoài</b>; lớn hơn $R + r$ → <b>ngoài nhau</b>!

# Chương VI. Hàm số y = ax² (a ≠ 0). Phương trình bậc hai một ẩn
## Bài 18. Hàm số y = ax² (a ≠ 0)
### 1. Lý thuyết trọng tâm
! Hàm số $y = ax^2\ (a \ne 0)$ xác định với mọi giá trị của $x$ thuộc $\mathbb{R}$.
- <b>Đồ thị của hàm số $y = ax^2\ (a \ne 0)$</b> là một đường cong gọi là <b>parabol</b>, kí hiệu $(P)$, có các đặc điểm sau:
! 1) Đi qua gốc toạ độ $O(0; 0)$ (điểm $O$ là <b>đỉnh</b> của parabol).
! 2) Nhận trục tung $Oy$ làm <b>trục đối xứng</b> (hai điểm $(x_0; y_0)$ và $(-x_0; y_0)$ đối xứng nhau qua $Oy$).
! 3) Nếu $a > 0$: đồ thị nằm phía <b>trên</b> trục hoành, $O(0; 0)$ là điểm <b>thấp nhất</b> (giá trị nhỏ nhất của hàm số là $y = 0$ khi $x = 0$).
! 4) Nếu $a < 0$: đồ thị nằm phía <b>dưới</b> trục hoành, $O(0; 0)$ là điểm <b>cao nhất</b> (giá trị lớn nhất của hàm số là $y = 0$ khi $x = 0$).
| Trường hợp | Vị trí đồ thị | Bề lõm quay về | Cực trị tại $O(0; 0)$ |
| $a > 0$ | Phía trên trục $Ox$ | Quay lên trên | Điểm thấp nhất ($y \ge 0$) |
| $a < 0$ | Phía dưới trục $Ox$ | Quay xuống dưới | Điểm cao nhất ($y \le 0$) |
- <b>Cách vẽ đồ thị hàm số $y = ax^2\ (a \ne 0)$:</b>
- Bước 1: Lập bảng giá trị tương ứng của $x$ và $y$ (thường chọn 5 giá trị đối xứng qua $0$, ví dụ $x \in \{-2; -1; 0; 1; 2\}$ hoặc chọn $x$ là bội của mẫu số để $y$ nguyên).
- Bước 2: Biểu diễn các điểm trên mặt phẳng toạ độ $Oxy$, rồi nối chúng bằng một đường cong trơn, mượt, đối xứng qua $Oy$ và đi qua $O(0; 0)$.
- <b>Lưu ý:</b> Điểm $M(x_0; y_0)$ thuộc parabol $y = ax^2$ khi và chỉ khi $y_0 = ax_0^2$.
### 2. Ví dụ minh hoạ
?? Cho hàm số $y = \dfrac{1}{2}x^2$. Lập bảng giá trị với $x \in \{-4; -2; 0; 2; 4\}$ và nêu các đặc điểm của đồ thị hàm số đó.
=> Tính giá trị $y = \dfrac{1}{2}x^2$ tại từng điểm:
=> Với $x = -4 \Rightarrow y = \dfrac{1}{2}(-4)^2 = 8$; $\ x = -2 \Rightarrow y = \dfrac{1}{2}(-2)^2 = 2$; $\ x = 0 \Rightarrow y = 0$.
=> Do tính đối xứng qua $Oy$: với $x = 2 \Rightarrow y = 2$; $\ x = 4 \Rightarrow y = 8$.
=> Các điểm thuộc đồ thị: $(-4; 8),\ (-2; 2),\ (0; 0),\ (2; 2),\ (4; 8)$.
=> Đặc điểm: vì $a = \dfrac{1}{2} > 0$, đồ thị là parabol có đỉnh $O(0; 0)$, nhận trục $Oy$ làm trục đối xứng, nằm phía trên trục hoành và $O(0; 0)$ là điểm thấp nhất.
?? Tìm hệ số $a$ biết đồ thị hàm số $y = ax^2\ (a \ne 0)$ đi qua điểm $A(2; -12)$. Sau đó xác định xem điểm $B(-3; -27)$ có thuộc đồ thị đó không.
=> Vì đồ thị đi qua $A(2; -12)$ nên thay $x = 2,\ y = -12$ vào $y = ax^2$:
=> $-12 = a \cdot 2^2 \Leftrightarrow 4a = -12 \Leftrightarrow a = -3$ (thoả mãn $a \ne 0$).
=> Hàm số cần tìm là $y = -3x^2$.
=> Xét điểm $B(-3; -27)$: thay $x = -3$ vào $y = -3x^2$ được $y = -3 \cdot (-3)^2 = -3 \cdot 9 = -27$.
=> Tung độ khớp với $y_B = -27$ nên điểm $B(-3; -27)$ <b>thuộc</b> đồ thị hàm số.
?? Cho hàm số $y = -2x^2$. Tìm các giá trị của $x$ sao cho $y = -18$.
=> Thay $y = -18$ vào $y = -2x^2$, ta có:
=> $-2x^2 = -18 \Leftrightarrow x^2 = 9 \Leftrightarrow x = 3$ hoặc $x = -3$.
=> Vậy $x \in \{-3; 3\}$.
?? Quãng đường $s$ (tính bằng mét) của một vật rơi tự do trong thời gian $t$ (giây) được cho bởi công thức $s = 4{,}9t^2$. Một viên đá được thả rơi tự do từ độ cao $44{,}1\text{ m}$. Hỏi sau bao lâu viên đá chạm đất?
=> Khi viên đá chạm đất thì $s = 44{,}1\text{ m}$. Thay vào công thức:
=> $4{,}9t^2 = 44{,}1 \Leftrightarrow t^2 = \dfrac{44{,}1}{4{,}9} = 9$.
=> Vì thời gian $t > 0$ nên $t = 3\text{ (giây)}$.
=> Vậy sau 3 giây viên đá chạm đất.
### 3. Lỗi hay gặp
x Tính sai bình phương số âm: với $y = 2x^2$ tại $x = -3$, tính thành $2 \cdot (-3^2) = -18$. Đúng: $2 \cdot (-3)^2 = 2 \cdot 9 = 18$ (khi $a > 0$, $y$ không bao giờ âm!).
x Nối các điểm của parabol bằng các đoạn thẳng gấp khúc (thành chữ V). Parabol là đường cong trơn, mềm, đáy bo tròn tại gốc $O(0; 0)$.
x Quên lấy nghiệm âm khi giải $x^2 = 9$ trong bài toán đại số thuần tuý (chỉ lấy $x = 3$ mà bỏ sót $x = -3$).
### 4. Mẹo nhớ
> Hình dung khuôn mặt: "$a > 0$ — mặt <b>cười</b> (bề lõm quay lên); $a < 0$ — mặt <b>buồn</b> (bề lõm quay xuống)".
> Lập bảng giá trị: chỉ cần tính một bên ($x > 0$), bên âm ($x < 0$) có giá trị $y$ giống hệt vì $Oy$ là trục đối xứng!

## Bài 19. Phương trình bậc hai một ẩn
### 1. Lý thuyết trọng tâm
! <b>Phương trình bậc hai một ẩn</b> (nói gọn là phương trình bậc hai) là phương trình có dạng: $ax^2 + bx + c = 0$, trong đó $x$ là ẩn; $a, b, c$ là các số cho trước gọi là các hệ số và $a \ne 0$.
- <b>Giải các dạng khuyết nhanh:</b>
- Khuyết $b$ ($ax^2 + c = 0$): chuyển vế $x^2 = -\dfrac{c}{a}$. Nếu $-\dfrac{c}{a} > 0$ thì $x = \pm\sqrt{-\dfrac{c}{a}}$; nếu $-\dfrac{c}{a} = 0$ thì $x = 0$; nếu $-\dfrac{c}{a} < 0$ thì vô nghiệm.
- Khuyết $c$ ($ax^2 + bx = 0$): đặt nhân tử chung $x(ax + b) = 0 \Leftrightarrow x = 0$ hoặc $x = -\dfrac{b}{a}$.
- <b>Công thức nghiệm của phương trình bậc hai $ax^2 + bx + c = 0\ (a \ne 0)$:</b>
! Tính biệt thức $\Delta = b^2 - 4ac$:
| Giá trị của $\Delta$ | Kết luận về nghiệm |
| $\Delta > 0$ | Hai nghiệm phân biệt: $x_1 = \dfrac{-b + \sqrt{\Delta}}{2a};\quad x_2 = \dfrac{-b - \sqrt{\Delta}}{2a}$ |
| $\Delta = 0$ | Nghiệm kép: $x_1 = x_2 = -\dfrac{b}{2a}$ |
| $\Delta < 0$ | Phương trình vô nghiệm |
- <b>Công thức nghiệm thu gọn</b> (dùng khi $b$ là số chẵn, đặt $b = 2b'$ tức $b' = \dfrac{b}{2}$):
! Tính biệt thức thu gọn $\Delta' = b'^2 - ac$:
| Giá trị của $\Delta'$ | Kết luận về nghiệm |
| $\Delta' > 0$ | Hai nghiệm phân biệt: $x_1 = \dfrac{-b' + \sqrt{\Delta'}}{a};\quad x_2 = \dfrac{-b' - \sqrt{\Delta'}}{a}$ |
| $\Delta' = 0$ | Nghiệm kép: $x_1 = x_2 = -\dfrac{b'}{a}$ |
| $\Delta' < 0$ | Phương trình vô nghiệm |
- <b>Chú ý quan trọng:</b> Nếu $a$ và $c$ trái dấu ($ac < 0$) thì $\Delta = b^2 - 4ac > 0$, phương trình <b>luôn có hai nghiệm phân biệt</b> (và hai nghiệm đó trái dấu).
### 2. Ví dụ minh hoạ
?? Giải các phương trình bậc hai khuyết sau: a) $3x^2 - 12 = 0$; b) $2x^2 + 5x = 0$.
=> a) $3x^2 - 12 = 0 \Leftrightarrow 3x^2 = 12 \Leftrightarrow x^2 = 4 \Leftrightarrow x = 2$ hoặc $x = -2$.
=> Vậy phương trình có hai nghiệm $x_1 = 2$, $x_2 = -2$.
=> b) $2x^2 + 5x = 0 \Leftrightarrow x(2x + 5) = 0 \Leftrightarrow x = 0$ hoặc $2x + 5 = 0 \Leftrightarrow x = -\dfrac{5}{2}$.
=> Vậy phương trình có hai nghiệm $x_1 = 0$, $x_2 = -\dfrac{5}{2}$.
?? Giải phương trình $2x^2 - 5x + 2 = 0$ bằng công thức nghiệm.
=> Xác định hệ số: $a = 2,\ b = -5,\ c = 2$.
=> Tính biệt thức: $\Delta = b^2 - 4ac = (-5)^2 - 4 \cdot 2 \cdot 2 = 25 - 16 = 9 > 0$.
=> Vì $\Delta > 0$ nên phương trình có hai nghiệm phân biệt ($\sqrt{\Delta} = 3$):
=> $x_1 = \dfrac{-(-5) + 3}{2 \cdot 2} = \dfrac{5 + 3}{4} = 2$; $\quad x_2 = \dfrac{-(-5) - 3}{2 \cdot 2} = \dfrac{5 - 3}{4} = \dfrac{1}{2}$.
=> Vậy phương trình có hai nghiệm $x_1 = 2$, $x_2 = \dfrac{1}{2}$.
?? Giải phương trình $3x^2 - 6x + 3 = 0$ bằng công thức nghiệm thu gọn.
=> Có $a = 3,\ b = -6 \Rightarrow b' = -3,\ c = 3$.
=> Tính $\Delta' = b'^2 - ac = (-3)^2 - 3 \cdot 3 = 9 - 9 = 0$.
=> Vì $\Delta' = 0$ nên phương trình có nghiệm kép: $x_1 = x_2 = -\dfrac{b'}{a} = -\dfrac{-3}{3} = 1$.
?? Tìm giá trị của tham số $m$ để phương trình $x^2 - 4x + m - 1 = 0$ có hai nghiệm phân biệt.
=> Xác định hệ số: $a = 1 \ne 0$, $b = -4 \Rightarrow b' = -2$, $c = m - 1$.
=> Tính $\Delta' = (-2)^2 - 1 \cdot (m - 1) = 4 - m + 1 = 5 - m$.
=> Để phương trình có hai nghiệm phân biệt thì $\Delta' > 0 \Leftrightarrow 5 - m > 0 \Leftrightarrow m < 5$.
=> Vậy với $m < 5$, phương trình đã cho có hai nghiệm phân biệt.
### 3. Lỗi hay gặp
x Nhầm dấu của $b$ và $c$ khi tính $\Delta = b^2 - 4ac$. Ví dụ với $x^2 - 3x - 4 = 0$, quên dấu âm của $c = -4$ nên tính thành $9 - 16 = -7$. Đúng: $(-3)^2 - 4 \cdot 1 \cdot (-4) = 9 + 16 = 25$.
x Lẫn lộn giữa công thức nghiệm và công thức nghiệm thu gọn: tính $\Delta'$ nhưng lại chia cho $2a$ thay vì $a$.
x Với phương trình chứa tham số $mx^2 + bx + c = 0$, quên xét điều kiện $a = m \ne 0$ trước khi lập $\Delta$.
### 4. Mẹo nhớ
> Trước khi bấm công thức nghiệm, luôn viết rõ bộ ba $a = \ldots,\ b = \ldots,\ c = \ldots$ kèm đúng dấu của chúng.
> Thấy $b$ chẵn → dùng ngay $\Delta' = b'^2 - ac$ (mẫu chỉ là $a$) để số nhỏ hơn gấp 4 lần, giảm hẳn nguy cơ tính nhầm!

## Bài 20. Định lí Viète và ứng dụng
### 1. Lý thuyết trọng tâm
- <b>Định lí Viète:</b>
! Nếu $x_1, x_2$ là hai nghiệm của phương trình bậc hai $ax^2 + bx + c = 0\ (a \ne 0)$ (điều kiện $\Delta \ge 0$) thì:
! $x_1 + x_2 = -\dfrac{b}{a};\qquad x_1 x_2 = \dfrac{c}{a}$
- <b>Ứng dụng 1 – Nhẩm nghiệm phương trình bậc hai:</b>
! Nếu $a + b + c = 0$ thì phương trình có một nghiệm $x_1 = 1$, nghiệm kia là $x_2 = \dfrac{c}{a}$.
! Nếu $a - b + c = 0$ thì phương trình có một nghiệm $x_1 = -1$, nghiệm kia là $x_2 = -\dfrac{c}{a}$.
- <b>Ứng dụng 2 – Tìm hai số khi biết tổng và tích:</b>
! Nếu hai số có tổng bằng $S$ và tích bằng $P$ thì hai số đó là nghiệm của phương trình bậc hai: $X^2 - SX + P = 0$.
- Điều kiện để tồn tại hai số đó là $S^2 - 4P \ge 0$.
- <b>Ứng dụng 3 – Tính biểu thức đối xứng của hai nghiệm không cần giải phương trình:</b>
| Biểu thức | Biến đổi theo $S = x_1 + x_2$ và $P = x_1 x_2$ |
| $x_1^2 + x_2^2$ | $(x_1 + x_2)^2 - 2x_1 x_2 = S^2 - 2P$ |
| $(x_1 - x_2)^2$ | $(x_1 + x_2)^2 - 4x_1 x_2 = S^2 - 4P$ |
| $\dfrac{1}{x_1} + \dfrac{1}{x_2}$ ($P \ne 0$) | $\dfrac{x_1 + x_2}{x_1 x_2} = \dfrac{S}{P}$ |
| $x_1^3 + x_2^3$ | $(x_1 + x_2)^3 - 3x_1 x_2(x_1 + x_2) = S^3 - 3PS$ |
### 2. Ví dụ minh hoạ
?? Dùng định lí Viète để tính nhẩm nghiệm của các phương trình sau: a) $2x^2 - 7x + 5 = 0$; b) $3x^2 + 8x + 5 = 0$.
=> a) Có $a = 2,\ b = -7,\ c = 5$. Xét $a + b + c = 2 + (-7) + 5 = 0$.
=> Vậy phương trình có hai nghiệm $x_1 = 1$ và $x_2 = \dfrac{c}{a} = \dfrac{5}{2}$.
=> b) Có $a = 3,\ b = 8,\ c = 5$. Xét $a - b + c = 3 - 8 + 5 = 0$.
=> Vậy phương trình có hai nghiệm $x_1 = -1$ và $x_2 = -\dfrac{c}{a} = -\dfrac{5}{3}$.
?? Tìm hai số $u$ và $v$, biết $u + v = 11$ và $uv = 28$.
=> Đặt $S = 11,\ P = 28$. Kiểm tra điều kiện: $S^2 - 4P = 11^2 - 4 \cdot 28 = 121 - 112 = 9 > 0$.
=> Hai số $u, v$ là nghiệm của phương trình: $X^2 - 11X + 28 = 0$.
=> Có $\Delta = 9 \Rightarrow \sqrt{\Delta} = 3$.
=> $X_1 = \dfrac{11 + 3}{2} = 7$; $\quad X_2 = \dfrac{11 - 3}{2} = 4$.
=> Vậy hai số cần tìm là $7$ và $4$ (tức $u = 7,\ v = 4$ hoặc $u = 4,\ v = 7$).
?? Không giải phương trình, hãy tính $A = x_1^2 + x_2^2$ và $B = \dfrac{1}{x_1} + \dfrac{1}{x_2}$, biết $x_1, x_2$ là hai nghiệm của phương trình $x^2 - 6x + 4 = 0$.
=> Kiểm tra phương trình có nghiệm: $\Delta' = (-3)^2 - 1 \cdot 4 = 5 > 0$, nên phương trình có hai nghiệm phân biệt $x_1, x_2$.
=> Theo định lí Viète: $x_1 + x_2 = -\dfrac{-6}{1} = 6$; $\quad x_1 x_2 = \dfrac{4}{1} = 4$.
=> Tính $A$: $A = x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1 x_2 = 6^2 - 2 \cdot 4 = 36 - 8 = 28$.
=> Tính $B$: $B = \dfrac{1}{x_1} + \dfrac{1}{x_2} = \dfrac{x_1 + x_2}{x_1 x_2} = \dfrac{6}{4} = \dfrac{3}{2}$.
?? Cho phương trình $x^2 - 2mx + m^2 - 1 = 0$. Tìm $m$ để phương trình có hai nghiệm $x_1, x_2$ thoả mãn $x_1^2 + x_2^2 = 10$.
=> Tính $\Delta' = (-m)^2 - 1 \cdot (m^2 - 1) = m^2 - m^2 + 1 = 1 > 0$ với mọi $m$, nên phương trình luôn có hai nghiệm phân biệt $x_1, x_2$.
=> Theo định lí Viète: $x_1 + x_2 = 2m$; $\quad x_1 x_2 = m^2 - 1$.
=> Ta có $x_1^2 + x_2^2 = 10 \Leftrightarrow (x_1 + x_2)^2 - 2x_1 x_2 = 10$.
=> Thay vào: $(2m)^2 - 2(m^2 - 1) = 10 \Leftrightarrow 4m^2 - 2m^2 + 2 = 10 \Leftrightarrow 2m^2 = 8 \Leftrightarrow m^2 = 4 \Leftrightarrow m = 2$ hoặc $m = -2$.
=> Vậy $m \in \{-2; 2\}$.
### 3. Lỗi hay gặp
x Dùng định lí Viète mà <b>quên kiểm tra điều kiện có nghiệm</b> ($\Delta \ge 0$ hoặc $\Delta' \ge 0$). Nếu phương trình vô nghiệm thì không tồn tại $x_1, x_2$ để áp dụng Viète!
x Quên dấu trừ trong công thức tổng hai nghiệm: viết sai $x_1 + x_2 = \dfrac{b}{a}$. Đúng: $x_1 + x_2 = -\dfrac{b}{a}$.
x Khi lập phương trình từ tổng $S$ và tích $P$, viết nhầm thành $X^2 + SX + P = 0$. Đúng: $X^2 - SX + P = 0$.
### 4. Mẹo nhớ
> Viète: "<b>Tổng trừ $b$ trên $a$, Tích $c$ trên $a$</b>" — luôn kiểm tra $\Delta \ge 0$ trước khi dùng!
> Nhẩm nghiệm nhanh: thấy tổng các hệ số bằng $0$ → chắc chắn có nghiệm $1$; thấy tổng hệ số bậc chẵn bằng hệ số bậc lẻ ($a + c = b$) → chắc chắn có nghiệm $-1$.

## Bài 21. Giải bài toán bằng cách lập phương trình
### 1. Lý thuyết trọng tâm
- <b>Các bước giải bài toán bằng cách lập phương trình:</b>
! <b>Bước 1 – Lập phương trình:</b>
- Chọn ẩn số và đặt <b>điều kiện thích hợp</b> cho ẩn số (chú ý đơn vị đo và điều kiện thực tế như dương, nguyên dương, lớn hơn vận tốc dòng nước…).
- Biểu diễn các đại lượng chưa biết theo ẩn và các đại lượng đã biết.
- Lập phương trình biểu thị mối quan hệ giữa các đại lượng.
! <b>Bước 2 – Giải phương trình</b> (thường đưa về phương trình bậc hai một ẩn hoặc phương trình chứa ẩn ở mẫu quy về bậc hai).
! <b>Bước 3 – Trả lời:</b> Kiểm tra xem trong các nghiệm của phương trình, nghiệm nào thoả mãn điều kiện của ẩn, nghiệm nào không (loại), rồi kết luận đúng câu hỏi của bài toán.
- <b>Các công thức nền tảng cho những dạng bài hay gặp:</b>
| Dạng bài | Công thức cốt lõi |
| Chuyển động đều | $S = v \cdot t;\quad v = \dfrac{S}{t};\quad t = \dfrac{S}{v}$ |
| Chuyển động trên sông | $v_{\text{xuôi}} = v_{\text{thực}} + v_{\text{nước}};\quad v_{\text{ngược}} = v_{\text{thực}} - v_{\text{nước}}$ ($v_{\text{thực}} > v_{\text{nước}}$) |
| Năng suất / Công việc | $\text{Khối lượng} = \text{Năng suất} \times \text{Thời gian}$ (làm chung: cộng năng suất trong 1 đơn vị thời gian) |
| Hình học | Diện tích hình chữ nhật $S = ab$; chu vi $P = 2(a + b)$; tam giác vuông $a^2 + b^2 = c^2$ |
| Tăng trưởng 2 kì (lãi kép) | Sau 2 kì với tỉ lệ tăng $x$: $A(1 + x)^2 = B$ |
### 2. Ví dụ minh hoạ
?? Một mảnh vườn hình chữ nhật có chiều dài lớn hơn chiều rộng $5\text{ m}$ và diện tích bằng $150\text{ m}^2$. Tính chiều dài và chiều rộng của mảnh vườn.
=> Gọi chiều rộng của mảnh vườn là $x\text{ (m)}$ (điều kiện: $x > 0$).
=> Khi đó chiều dài của mảnh vườn là $x + 5\text{ (m)}$.
=> Vì diện tích mảnh vườn là $150\text{ m}^2$, ta có phương trình:
=> $x(x + 5) = 150 \Leftrightarrow x^2 + 5x - 150 = 0$.
=> Giải phương trình: $\Delta = 5^2 - 4 \cdot 1 \cdot (-150) = 25 + 600 = 625 \Rightarrow \sqrt{\Delta} = 25$.
=> $x_1 = \dfrac{-5 + 25}{2} = 10$ (thoả mãn $x > 0$); $\quad x_2 = \dfrac{-5 - 25}{2} = -15$ (loại vì $x > 0$).
=> Vậy chiều rộng mảnh vườn là $10\text{ m}$, chiều dài là $10 + 5 = 15\text{ m}$.
?? Một ô tô đi quãng đường $AB$ dài $120\text{ km}$ với vận tốc dự định. Khi quay về từ $B$ đến $A$, ô tô tăng vận tốc thêm $10\text{ km/h}$ nên thời gian về ít hơn thời gian đi là $24$ phút. Tính vận tốc lúc đi của ô tô.
=> Đổi $24\text{ phút} = \dfrac{24}{60}\text{ giờ} = \dfrac{2}{5}\text{ giờ}$.
=> Gọi vận tốc lúc đi của ô tô là $x\text{ (km/h)}$ (điều kiện: $x > 0$). Vận tốc lúc về là $x + 10\text{ (km/h)}$.
=> Thời gian đi là $\dfrac{120}{x}\text{ (giờ)}$; thời gian về là $\dfrac{120}{x + 10}\text{ (giờ)}$.
=> Vì thời gian về ít hơn thời gian đi $\dfrac{2}{5}$ giờ, ta có phương trình:
=> $\dfrac{120}{x} - \dfrac{120}{x + 10} = \dfrac{2}{5}$.
=> Quy đồng và khử mẫu (vì $x > 0$): $120 \cdot 5(x + 10) - 120 \cdot 5x = 2x(x + 10)$.
=> $\Leftrightarrow 600x + 6000 - 600x = 2x^2 + 20x \Leftrightarrow 2x^2 + 20x - 6000 = 0 \Leftrightarrow x^2 + 10x - 3000 = 0$.
=> Có $\Delta' = 5^2 - 1 \cdot (-3000) = 3025 \Rightarrow \sqrt{\Delta'} = 55$.
=> $x_1 = -5 + 55 = 50$ (thoả mãn); $\quad x_2 = -5 - 55 = -60$ (loại).
=> Vậy vận tốc lúc đi của ô tô là $50\text{ km/h}$.
?? Hai vòi nước cùng chảy vào một bể cạn thì sau $6$ giờ đầy bể. Nếu chảy riêng thì vòi thứ nhất chảy đầy bể nhanh hơn vòi thứ hai $5$ giờ. Hỏi nếu chảy riêng, mỗi vòi mất bao lâu để đầy bể?
=> Gọi thời gian vòi thứ nhất chảy riêng đầy bể là $x\text{ (giờ)}$ (điều kiện: $x > 6$).
=> Thời gian vòi thứ hai chảy riêng đầy bể là $x + 5\text{ (giờ)}$.
=> Trong $1$ giờ, vòi thứ nhất chảy được $\dfrac{1}{x}$ bể, vòi thứ hai chảy được $\dfrac{1}{x + 5}$ bể, cả hai vòi chảy được $\dfrac{1}{6}$ bể.
=> Ta có phương trình: $\dfrac{1}{x} + \dfrac{1}{x + 5} = \dfrac{1}{6}$.
=> Quy đồng và khử mẫu: $6(x + 5) + 6x = x(x + 5) \Leftrightarrow 12x + 30 = x^2 + 5x \Leftrightarrow x^2 - 7x - 30 = 0$.
=> $\Delta = (-7)^2 - 4 \cdot 1 \cdot (-30) = 49 + 120 = 169 \Rightarrow \sqrt{\Delta} = 13$.
=> $x_1 = \dfrac{7 + 13}{2} = 10$ (thoả mãn $x > 6$); $\quad x_2 = \dfrac{7 - 13}{2} = -3$ (loại).
=> Vậy nếu chảy riêng, vòi thứ nhất mất $10$ giờ và vòi thứ hai mất $10 + 5 = 15$ giờ để đầy bể.
?? Một xưởng sản xuất lập kế hoạch làm $300$ sản phẩm trong một số ngày quy định. Nhờ cải tiến kĩ thuật, mỗi ngày xưởng làm vượt mức $5$ sản phẩm nên không những hoàn thành kế hoạch sớm hơn $1$ ngày mà còn làm thêm được $30$ sản phẩm. Tính số sản phẩm xưởng dự định làm mỗi ngày.
=> Gọi số sản phẩm dự định làm mỗi ngày là $x$ (sản phẩm, điều kiện: $x \in \mathbb{N}^*$).
=> Thời gian dự định là $\dfrac{300}{x}$ (ngày).
=> Thực tế mỗi ngày làm $x + 5$ sản phẩm, tổng số sản phẩm làm được là $300 + 30 = 330$, nên thời gian thực tế là $\dfrac{330}{x + 5}$ (ngày).
=> Vì hoàn thành sớm hơn $1$ ngày, ta có phương trình:
=> $\dfrac{300}{x} - \dfrac{330}{x + 5} = 1 \Leftrightarrow 300(x + 5) - 330x = x(x + 5)$.
=> $\Leftrightarrow 300x + 1500 - 330x = x^2 + 5x \Leftrightarrow x^2 + 35x - 1500 = 0$.
=> Có $\Delta = 35^2 - 4 \cdot 1 \cdot (-1500) = 1225 + 6000 = 7225 \Rightarrow \sqrt{\Delta} = 85$.
=> $x_1 = \dfrac{-35 + 85}{2} = 25$ (thoả mãn $x \in \mathbb{N}^*$); $\quad x_2 = \dfrac{-35 - 85}{2} = -60$ (loại).
=> Vậy xưởng dự định làm $25$ sản phẩm mỗi ngày.
### 3. Lỗi hay gặp
x Quên đổi đơn vị thời gian cho đồng nhất (ví dụ vận tốc tính bằng $\text{km/h}$ nhưng thời gian chênh lệch vẫn để $24$ phút thay vì $\dfrac{2}{5}$ giờ).
x Lấy sai chiều phép trừ khi lập phương trình: viết $\dfrac{120}{x + 10} - \dfrac{120}{x} = \dfrac{2}{5}$ (vế trái âm, vế phải dương). Nhớ: vận tốc nhỏ hơn thì thời gian <b>lớn hơn</b>, nên lấy thời gian lớn trừ thời gian nhỏ!
x Quên đặt điều kiện cho ẩn hoặc quên bước đối chiếu nghiệm với điều kiện (như $x > 6$ trong bài toán làm chung, hoặc $x \in \mathbb{N}^*$ cho số sản phẩm).
### 4. Mẹo nhớ
> Lập bảng 3 cột (ví dụ: <b>Quãng đường – Vận tốc – Thời gian</b> hoặc <b>Tổng SP – Năng suất – Số ngày</b>) và 2 dòng (<b>Dự định / Thực tế</b> hoặc <b>Lúc đi / Lúc về</b>): nhìn vào bảng sẽ thấy ngay phương trình!
> Kiểm tra nhanh trước khi kết luận: thay nghiệm vừa tìm ngược lại vào đề bài xem mọi dữ kiện có khớp hoàn toàn không.
`});
