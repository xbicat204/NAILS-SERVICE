# nails-service

Ung dung React mo phong he thong dat lich nail/spa cho chuoi salon `Pink Beauty Hub`, su dung `json-server` lam mock backend va `db.json` lam nguon du lieu.

## 1. Tong quan

Du an cung cap cac nhom chuc nang chinh:

- Xem trang gioi thieu, san pham, dich vu va chi nhanh.
- Tim chi nhanh theo khu vuc, vi tri hien tai va dia chi tai Da Nang.
- Dang nhap mock voi phan quyen `user` va `admin`.
- Dat lich, tao ban nhap tam, thanh toan QR mock va luu lich hen.
- Xem, sua, huy, xoa lich hen cua nguoi dung.
- Quan tri CRUD cho `users`, `products`, `locations`, `services` va xem/quan ly `appointments`.

## 2. Cong nghe su dung

- React 19
- React Router DOM 7
- Material UI 6
- Axios
- json-server
- Leaflet + React Leaflet
- dayjs
- qrcode.react

## 3. Cau truc chinh

```text
nails-service/
|-- src/
|   |-- pages/              # cac trang route chinh
|   |-- components/         # UI layout va component dung lai
|   |-- services/           # lop goi API json-server
|   |-- contexts/           # auth context
|   |-- utils/              # luu session va booking draft
|   |-- data/               # du lieu co dinh, vd ky thuat vien
|-- db.json                 # mock database
|-- package.json
|-- README.md
```

## 4. Cach chay local

Yeu cau:

- Node.js 18+ khuyen nghi
- npm

Chay du an:

```bash
npm install
npm run server
npm start
```

Mac dinh:

- Frontend: `http://localhost:3000`
- Mock API: `http://localhost:3001`

Neu can doi API URL, tao bien moi truong:

```bash
REACT_APP_API_URL=http://localhost:3001
```

## 5. Tai khoan test

Du lieu dang nhap hien co trong `db.json`:

- Admin: `admin@example.com / 123456`
- User: `user@example.com / 123456`
- User bi khoa: `mai@example.com / 123456`

Luu y:

- Dang nhap duoc mock bang cach query `/users?email=...&password=...`
- Session duoc luu trong `localStorage` voi key `nails_service_auth`
- Han session mock: 24 gio

## 6. Cac route chinh

Public routes:

- `/`
- `/about`
- `/login`
- `/products`
- `/services`
- `/location/:locationId`

Protected routes:

- `/book-appointment/:locationId`
- `/payment`
- `/activities`

Admin only:

- `/admin`

## 7. Luong nghiep vu

### 7.1 Dat lich

1. Nguoi dung chon chi nhanh trong `/services` hoac trang chi tiet.
2. He thong tai danh sach dich vu theo `locationId`.
3. Form dat lich kiem tra ho ten, email, so dien thoai, ngay, gio, ky thuat vien va dich vu.
4. Truoc khi qua buoc thanh toan, app check trung lich theo `locationId + date + time`.
5. Du lieu tam duoc luu vao `sessionStorage` voi key `nails_service_booking_draft`.

### 7.2 Thanh toan

1. Trang `/payment` doc ban nhap tam.
2. App tao `payment` moi voi phuong thuc `qr`.
3. Sau do tao `appointment` gan voi `paymentId`.
4. App cap nhat nguoc `appointmentId` vao `payment`.
5. Hoan tat xong thi xoa draft va dieu huong sang `/activities`.

### 7.3 Quan ly lich hen

Tai `/activities`, user co the:

- Xem lich hen cua chinh minh
- Sua ngay, gio, ghi chu, trang thai
- Huy lich
- Xoa lich

Khi sua lich, he thong tiep tuc check trung khung gio tai cung chi nhanh.

### 7.4 Quan tri

Tai `/admin`, admin co the:

- Xem tong quan so luong `appointments`, `users`, `products`, `locations`, `services`
- CRUD `users`
- CRUD `products`
- CRUD `locations`
- CRUD `services`
- Xem va chinh sua `appointments`

## 8. Du lieu trong db.json

`db.json` hien dang chua 6 collection chinh:

- `users`
- `locations`
- `services`
- `appointments`
- `products`
- `payments`

Du lieu mau dang mo phong:

- 5 chi nhanh tai Da Nang
- 15 dich vu theo tung chi nhanh
- 3 tai khoan nguoi dung/admin
- nhieu lich hen va payment mau de test
- 3 san pham mau

## 9. API mock dang duoc goi

Mot so endpoint du an dang su dung:

- `GET /users`
- `GET/POST/PUT/DELETE /appointments`
- `GET/POST/PUT/DELETE /locations`
- `GET/POST/PUT/DELETE /services`
- `GET/POST/PUT/DELETE /products`
- `GET/POST/PUT/DELETE /payments`

Base URL duoc cau hinh trong [src/services/api.js](/home/xbi-cat/Downloads/nails-service/src/services/api.js).

## 10. Luu y ky thuat

- Tim dia chi o trang dich vu dung Nominatim OpenStreetMap: [src/services/geocodingService.js](/home/xbi-cat/Downloads/nails-service/src/services/geocodingService.js)
- Bo loc dia diem hien tai chi xu ly trong khu vuc Da Nang
- Frontend hien da co thu muc `build/` voi ban build san
- Du an dang dung mock auth, khong phai JWT/backend that

## 11. File nen doc neu muon mo rong

- [src/routes/AppRoutes.jsx](/home/xbi-cat/Downloads/nails-service/src/routes/AppRoutes.jsx)
- [src/contexts/AuthContext.jsx](/home/xbi-cat/Downloads/nails-service/src/contexts/AuthContext.jsx)
- [src/pages/BookAppointmentPage.jsx](/home/xbi-cat/Downloads/nails-service/src/pages/BookAppointmentPage.jsx)
- [src/pages/PaymentPage.jsx](/home/xbi-cat/Downloads/nails-service/src/pages/PaymentPage.jsx)
- [src/pages/AdminDashboardPage.jsx](/home/xbi-cat/Downloads/nails-service/src/pages/AdminDashboardPage.jsx)
- [db.json](/home/xbi-cat/Downloads/nails-service/db.json)

## 12. Huong phat trien tiep

Neu muon nang cap du an nay thanh he thong that, nen uu tien:

- tach backend rieng va thay `json-server`
- ma hoa mat khau va auth that
- them validate server-side
- them phan slot booking theo ky thuat vien thay vi chi check theo chi nhanh
- bo sung test cho service va flow dat lich
