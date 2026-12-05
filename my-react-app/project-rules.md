# Project Rules & Coding Standards (Lab 4)

1. **Zero Deprecated Mongoose Flags:** Kết nối Mongoose 8 chỉ dùng `mongoose.connect(process.env.MONGODB_URI)`, cấm dùng `useNewUrlParser` hoặc `useUnifiedTopology`.
2. **Environment Security:** Không bao giờ commit file `.env` chứa mật khẩu thật; luôn duy trì file `.env.example`.
3. **Derived State First:** Không dùng `useEffect` thừa để tính toán điểm số (SwipeDeck) hoặc ma trận bất cân xứng (FairPlay); tính trực tiếp lúc render hoặc dùng `useMemo`.
4. **WCAG 2.2 AA Focus Trap:** Modal ảnh bắt buộc dùng thẻ native HTML5 `<dialog>` kết hợp `showModal()` và đồng bộ với URL qua `useSearchParams`.
