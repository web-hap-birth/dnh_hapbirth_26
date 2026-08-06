# Thư mục chứa file âm thanh nền

## Hướng dẫn:
1. Copy file nhạc vào thư mục này (mp3, wav, ogg)
2. Đặt tên file theo ý bạn (ví dụ: background.mp3, birthday-music.mp3, etc.)
3. Sau đó sử dụng trong code

## Ví dụ cách sử dụng trong code:
```tsx
import backgroundMusic from "@/public/assets/audio/background.mp3"

const audio = new Audio(backgroundMusic)
audio.loop = true
audio.play()
```

## Gợi ý âm thanh phù hợp:
- Nhạc nền nhẹ nhàng, vui tươi
- Nhạc birthday happy
- Piano nhẹ nhàng
- Acoustic happy vibes
- Ambient party music

## Lưu ý:
- Nên dùng file .mp3 để tương thích tốt nhất
- Nên nén file dưới 5MB để load nhanh
- Có thể dùng các trang như freesound.org để tải nhạc miễn phí
