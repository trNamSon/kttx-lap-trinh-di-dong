# kttx-lap-trinh-di-dong

Ứng dụng di động mẫu được xây dựng bằng Expo và React Native, tập trung vào khám phá sự kiện và hồ sơ người dùng.

## Tính năng

- Màn hình đăng nhập và đăng ký mẫu. Đây là luồng giao diện, không xác thực dữ liệu hay kết nối backend; nhấn **Sign in** hoặc **Create account** sẽ vào trang Home.
- Chỉnh sửa tên, email, địa điểm và phần giới thiệu trong hồ sơ. Thông tin được lưu trong trạng thái ứng dụng hiện tại.
- Khám phá, tìm kiếm và xem thông tin sự kiện.

## Yêu cầu

- Node.js và npm
- Expo Go trên thiết bị di động, hoặc Android Emulator/iOS Simulator

## Cài đặt và chạy

```bash
npm install
npx expo start --lan
```

Quét mã QR bằng Expo Go để mở ứng dụng trên điện thoại. Có thể chạy `npx expo start --tunnel` nếu thiết bị không kết nối được qua mạng LAN.

Các lệnh tiện ích:

```bash
npm run web
npm run android
npm run ios
npm run lint
```

## Công nghệ

- Expo SDK 58
- React Native
- JavaScript
