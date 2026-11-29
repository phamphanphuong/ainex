# EXPERIMENT LOG - AINEX (Brownfield)

## Baseline (Vòng 0)
- **Branch:** `agent/ui-ux-polish`
- **Stack:** HTML5 + Tailwind CSS (CDN) + Inter Font
- **Kết quả Audit:** Score `90/100` | `guardrails_passed: false`
- **Vi phạm:** `2 mobile interactive element(s) smaller than 44x44px` (2 link ở footer cao 20px), cộng thêm lỗi header bị gãy dòng/tràn ở Tablet `768px`.

## Vòng 1 (`ui-loop-1`)
- **Giả thuyết:** Chuyển breakpoint menu desktop từ `md:` sang `lg:` kèm `whitespace-nowrap`, thêm `min-h-[44px]` cho nút menu mobile và 2 link footer sẽ khắc phục hoàn toàn lỗi header Tablet và đạt 100% Guardrails.
- **Kết quả Audit:** Score `100/100` | `guardrails_passed: true` | `violations: []`
- **Quyết định:** **KEEP** (Commit `cdc7f05`)

## Vòng 2 (`ui-loop-2`)
- **Giả thuyết:** Bổ sung gradient overlay cho ảnh Hero Desktop, thêm eyebrow badge + secondary CTA, hoàn thiện các section còn thiếu (`#gioi-thieu` với 4 KPI cards, `#du-an` với 3 dự án tiêu biểu, `#lien-he` với form tư vấn và Footer doanh nghiệp 3 cột) theo đúng bảng màu `#24255C` / `#F05A28` sẽ nâng tầm giao diện lên chuẩn B2B chuyên nghiệp mà vẫn giữ 100/100 điểm Guardrails.
- **Kết quả Audit:** Score `100/100` | `guardrails_passed: true` | `violations: []`
- **Quyết định:** **KEEP**
