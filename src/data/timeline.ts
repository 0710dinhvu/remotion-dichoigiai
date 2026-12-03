export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;

export const INTRO_OFFSET = 18.8;
export const PART2_OFFSET = INTRO_OFFSET; // 18.80s
export const PART2_DURATION = 54.5;
export const PART3_OFFSET = Number((PART2_OFFSET + PART2_DURATION).toFixed(2)); // 73.30s
export const PART4_OFFSET = Number((PART3_OFFSET + 74.0).toFixed(2)); // 147.30s
export const PART4_DURATION = 63.3;
export const PART5_OFFSET = Number((PART4_OFFSET + PART4_DURATION).toFixed(2)); // 210.60s
export const PART5_DURATION = 33.1;
export const TOTAL_SECONDS = Number((PART5_OFFSET + PART5_DURATION).toFixed(2)); // 243.70s
export const TOTAL_FRAMES = Math.round(TOTAL_SECONDS * FPS); // 7311

export const secToFrames = (sec: number): number => Math.round(sec * FPS);

export type Speaker = "b1" | "b2" | "b3" | "b4" | "both";

export interface CaptionItem {
  id: string;
  startSec: number;
  endSec: number;
  speaker: Speaker;
  text: string;
  highlight?: string[];
}

export interface SfxCue {
  id: string;
  startSec: number;
  durationSec: number;
  volume: number;
  file: string;
}

export const SCENE_WINDOWS = {
  intro: { startSec: 0.0, durationSec: INTRO_OFFSET },
  part2: { startSec: PART2_OFFSET, durationSec: PART2_DURATION },
  scene1: { startSec: PART3_OFFSET + 0.0, durationSec: 17.6 },
  scene2a: { startSec: PART3_OFFSET + 17.6, durationSec: 6.5 },
  scene2b: { startSec: PART3_OFFSET + 24.1, durationSec: 8.3 },
  scene2c: { startSec: PART3_OFFSET + 32.4, durationSec: 5.6 },
  scene3: { startSec: PART3_OFFSET + 38.0, durationSec: 25.3 },
  scene4: { startSec: PART3_OFFSET + 63.3, durationSec: 10.7 },
  part4: { startSec: PART4_OFFSET, durationSec: PART4_DURATION },
  part5: { startSec: PART5_OFFSET, durationSec: PART5_DURATION },
} as const;

const INTRO_CAPTIONS: CaptionItem[] = [
  // Intro 1 - Bạn nữ (0.50s trim from Video thô 2\1.mp4)
  { id: "intro-01", startSec: 0.28, endSec: 1.88, speaker: "b1", text: "Ngày nay sống xanh đang trở thành xu hướng", highlight: ["sống xanh"] },
  { id: "intro-02", startSec: 1.88, endSec: 3.1, speaker: "b1", text: "được nhiều người quan tâm," },
  { id: "intro-03", startSec: 3.16, endSec: 4.18, speaker: "b1", text: "có những sản phẩm như là" },
  { id: "intro-04", startSec: 4.18, endSec: 4.92, speaker: "b1", text: "túi giấy,", highlight: ["túi giấy"] },
  { id: "intro-05", startSec: 4.98, endSec: 6.18, speaker: "b1", text: "ống hút giấy,", highlight: ["ống hút giấy"] },
  { id: "intro-06", startSec: 6.32, endSec: 7.06, speaker: "b1", text: "ly giấy", highlight: ["ly giấy"] },
  { id: "intro-07", startSec: 7.06, endSec: 7.9, speaker: "b1", text: "và xe điện.", highlight: ["xe điện"] },

  // Intro 2 - Bạn 3 (starts at 8.30s)
  { id: "intro-08", startSec: 8.3, endSec: 10.1, speaker: "b3", text: "Nhưng liệu những sản phẩm tưởng chừng" },
  { id: "intro-09", startSec: 10.1, endSec: 11.62, speaker: "b3", text: "thân thiện với môi trường ấy có thực sự xanh?", highlight: ["thực sự xanh?"] },

  // Intro 3 - Bạn 2 (0.20s trim from Video thô 2\3.mp4, starts at 11.90s)
  { id: "intro-10", startSec: 12.08, endSec: 13.38, speaker: "b2", text: "Hãy cùng chúng mình khám phá" },
  { id: "intro-11", startSec: 13.38, endSec: 14.42, speaker: "b2", text: "4 lựa chọn tưởng xanh", highlight: ["4 lựa chọn tưởng xanh"] },
  { id: "intro-12", startSec: 14.42, endSec: 15.68, speaker: "b2", text: "nhưng chưa chắc đã xanh nhé!", highlight: ["chưa chắc đã xanh"] },
];

const PART3_CAPTIONS_BASE: CaptionItem[] = [
  // Scene 1 - Bạn 2 (exact timestamps synced to c1_dialogue.mp4)
  { id: "cap-01", startSec: 2.0, endSec: 3.34, speaker: "b2", text: "Mình thấy bây giờ nhiều quán" },
  { id: "cap-02", startSec: 3.34, endSec: 4.46, speaker: "b2", text: "đã chuyển sang xài cốc giấy", highlight: ["cốc giấy"] },
  { id: "cap-03", startSec: 4.46, endSec: 5.08, speaker: "b2", text: "và ống hút giấy", highlight: ["ống hút giấy"] },
  { id: "cap-04", startSec: 5.08, endSec: 5.95, speaker: "b2", text: "thay cho đồ nhựa." },
  { id: "cap-05", startSec: 6.16, endSec: 7.58, speaker: "b2", text: "Như vậy sẽ bảo vệ môi trường,", highlight: ["bảo vệ môi trường"] },
  { id: "cap-06", startSec: 7.58, endSec: 8.9, speaker: "b2", text: "và tiết kiệm hơn đúng không?" },

  // Scene 1 - Bạn 3 (synced to c1_dialogue.mp4)
  { id: "cap-08", startSec: 9.4, endSec: 12.15, speaker: "b3", text: "Đúng là việc sử dụng chúng có thể giảm thiểu sử dụng nhựa một lần,", highlight: ["giảm thiểu sử dụng"] },
  { id: "cap-09", startSec: 12.48, endSec: 14.52, speaker: "b3", text: "thế nhưng bạn có biết là việc sản xuất giấy" },
  { id: "cap-10", startSec: 14.52, endSec: 16.45, speaker: "b3", text: "vẫn cần đến gỗ, nước", highlight: ["gỗ", "nước"] },
  { id: "cap-11", startSec: 16.45, endSec: 17.2, speaker: "b3", text: "và năng lượng không?", highlight: ["năng lượng"] },

  // Scene 2A - VO Bạn 2 (vo_c2_b2.mp3 starts at 17.75s)
  { id: "cap-12", startSec: 17.75, endSec: 19.65, speaker: "b2", text: "Ống hút giấy có thể bị mềm", highlight: ["bị mềm"] },
  { id: "cap-13", startSec: 19.65, endSec: 21.51, speaker: "b2", text: "và nhiễm bẩn sau khi tiếp xúc với đồ uống,", highlight: ["nhiễm bẩn"] },
  { id: "cap-14", startSec: 21.65, endSec: 22.71, speaker: "b2", text: "khiến việc thu gom" },
  { id: "cap-15", startSec: 22.71, endSec: 23.9, speaker: "b2", text: "và tái chế trở nên khó khăn.", highlight: ["khó khăn"] },

  // Scene 2B & 2C - VO Bạn 3 (vo_c2_b3.mp3 starts at 24.20s)
  { id: "cap-16", startSec: 24.2, endSec: 25.4, speaker: "b3", text: "Còn nhiều loại ly giấy" },
  { id: "cap-17", startSec: 25.4, endSec: 26.96, speaker: "b3", text: "có lớp phủ nhựa chống thấm bên trong,", highlight: ["lớp phủ nhựa"] },
  { id: "cap-18", startSec: 27.24, endSec: 29.08, speaker: "b3", text: "lớp phủ này giúp ly chứa được đồ uống," },
  { id: "cap-19", startSec: 29.4, endSec: 30.58, speaker: "b3", text: "nhưng cũng khiến quá trình" },
  { id: "cap-20", startSec: 30.58, endSec: 32.06, speaker: "b3", text: "tái chế trở nên phức tạp hơn.", highlight: ["phức tạp hơn"] },
  { id: "cap-21", startSec: 32.56, endSec: 34.0, speaker: "b3", text: "Ước tính mỗi năm trên thế giới" },
  { id: "cap-22", startSec: 34.0, endSec: 36.16, speaker: "b3", text: "có hơn 500 tỷ chiếc ly đựng đồ uống", highlight: ["500 tỷ"] },
  { id: "cap-23", startSec: 36.16, endSec: 37.65, speaker: "b3", text: "dùng một lần được sử dụng." },

  // Scene 3A - Dialogue (c3_solution_talk.mp4 starts at 38.00s)
  { id: "cap-24", startSec: 38.25, endSec: 39.62, speaker: "b2", text: "Vậy việc thay thế nhựa bằng giấy" },
  { id: "cap-25", startSec: 39.62, endSec: 40.75, speaker: "b2", text: "vẫn chưa phải giải pháp tốt nhất?", highlight: ["giải pháp tốt nhất"] },
  { id: "cap-26", startSec: 41.02, endSec: 42.7, speaker: "b3", text: "Chính xác! Bởi vì dù làm từ giấy,", highlight: ["Chính xác!"] },
  { id: "cap-27", startSec: 42.95, endSec: 44.9, speaker: "b3", text: "chúng vẫn là sản phẩm sử dụng một lần.", highlight: ["sử dụng một lần"] },
  { id: "cap-28", startSec: 45.1, endSec: 47.24, speaker: "b3", text: "Nếu ngày nào cũng sử dụng rồi vứt bỏ chúng," },
  { id: "cap-29", startSec: 47.5, endSec: 49.75, speaker: "b3", text: "thì vẫn tạo ra rác thải và tiêu tốn tài nguyên.", highlight: ["rác thải", "tiêu tốn tài nguyên"] },
  { id: "cap-30", startSec: 49.86, endSec: 51.14, speaker: "b2", text: "Vậy khi cần sử dụng ống hút," },
  { id: "cap-31", startSec: 51.14, endSec: 52.42, speaker: "b2", text: "chúng ta có thể sử dụng ống hút inox.", highlight: ["ống hút inox"] },
  { id: "cap-32", startSec: 52.7, endSec: 54.96, speaker: "b3", text: "Và với ly giấy, ta có thể thay bằng bình nước cá nhân", highlight: ["bình nước cá nhân"] },
  { id: "cap-33", startSec: 54.96, endSec: 56.08, speaker: "b3", text: "và mang theo nó mỗi ngày." },

  // Scene 3B - VO Bạn 3 (vo_c3_b3.mp3 starts at 56.65s)
  { id: "cap-34", startSec: 56.65, endSec: 58.51, speaker: "b3", text: "Đôi khi cách bảo vệ môi trường tốt nhất" },
  { id: "cap-35", startSec: 58.77, endSec: 61.39, speaker: "b3", text: "không phải là thay thế một món đồ dùng một lần bằng món khác," },
  { id: "cap-36", startSec: 61.39, endSec: 62.85, speaker: "b3", text: "mà là hạn chế sử dụng chúng.", highlight: ["hạn chế sử dụng"] },

  // Scene 4 - Both (c4_outro_cheers.mp4 starts at 63.30s)
  { id: "cap-37", startSec: 63.3, endSec: 64.26, speaker: "both", text: "Giảm đồ dùng một lần," },
  { id: "cap-38", startSec: 64.36, endSec: 65.48, speaker: "both", text: "tăng sử dụng nhiều lần," },
  { id: "cap-39", startSec: 65.64, endSec: 67.28, speaker: "both", text: "đó mới là lựa chọn xanh bền vững!", highlight: ["lựa chọn xanh bền vững!"] },
];

const PART2_CAPTIONS_BASE: CaptionItem[] = [
  // Cảnh 1 - Direct speech (p2_c1_direct_6s.mp4)
  { id: "p2-cap-01", startSec: 0.35, endSec: 2.36, speaker: "b1", text: "Giờ mình sẽ không sử dụng túi nilon nữa" },
  { id: "p2-cap-02", startSec: 2.36, endSec: 3.36, speaker: "b1", text: "mà đã chuyển sang dùng túi giấy.", highlight: ["túi giấy"] },
  { id: "p2-cap-03", startSec: 3.5, endSec: 5.0, speaker: "b1", text: "Vừa đẹp, vừa thân thiện với môi trường!", highlight: ["thân thiện với môi trường"] },

  // Cảnh 2 - VO suy nghĩ (p2_vo_c2_ua.mp3 starts at 12.00s)
  { id: "p2-cap-04", startSec: 12.2, endSec: 12.65, speaker: "b1", text: "Ủa?", highlight: ["Ủa?"] },
  { id: "p2-cap-05", startSec: 12.82, endSec: 14.12, speaker: "b1", text: "Sao mới đi có vài cửa hàng" },
  { id: "p2-cap-06", startSec: 14.12, endSec: 15.62, speaker: "b1", text: "mà đã nhiều túi như thế này rồi?", highlight: ["nhiều túi"] },

  // Cảnh 3A - VO Túi giấy (p2_vo_c3_tuigiay.mp3 starts at 16.30s)
  { id: "p2-cap-07", startSec: 16.47, endSec: 19.05, speaker: "b1", text: "Túi giấy tuy dễ phân hủy và có khả năng tái chế,", highlight: ["dễ phân hủy", "tái chế"] },
  { id: "p2-cap-08", startSec: 19.25, endSec: 20.75, speaker: "b1", text: "nhưng quá trình sản xuất vẫn tiêu tốn" },
  { id: "p2-cap-09", startSec: 20.75, endSec: 22.25, speaker: "b1", text: "gỗ, nước và năng lượng.", highlight: ["gỗ", "nước", "năng lượng"] },
  { id: "p2-cap-10", startSec: 22.75, endSec: 24.69, speaker: "b1", text: "Nếu chúng ta liên tục sử dụng rồi vứt bỏ," },
  { id: "p2-cap-11", startSec: 25.01, endSec: 27.53, speaker: "b1", text: "túi giấy vẫn tạo ra những tác động tiêu cực đến môi trường.", highlight: ["tác động tiêu cực"] },

  // Cảnh 3B - VO Túi vải (p2_vo_c3_tuivai.mp3 starts at 28.15s)
  { id: "p2-cap-12", startSec: 28.34, endSec: 30.74, speaker: "b1", text: "Trong khi đó, túi vải có độ bền cao", highlight: ["túi vải", "độ bền cao"] },
  { id: "p2-cap-13", startSec: 30.74, endSec: 31.96, speaker: "b1", text: "và có thể sử dụng nhiều lần.", highlight: ["nhiều lần"] },
  { id: "p2-cap-14", startSec: 32.34, endSec: 34.6, speaker: "b1", text: "Mặc dù quá trình sản xuất cũng tiêu tốn tài nguyên," },
  { id: "p2-cap-15", startSec: 35.0, endSec: 36.22, speaker: "b1", text: "việc tái sử dụng lâu dài", highlight: ["tái sử dụng lâu dài"] },
  { id: "p2-cap-16", startSec: 36.22, endSec: 38.48, speaker: "b1", text: "có thể giúp giảm nhu cầu sử dụng túi dùng một lần.", highlight: ["giảm nhu cầu"] },

  // Cảnh 4 - VO Thay vì & Sống xanh (p2_vo_c4_thayvi.mp3 @ 39.05s, p2_vo_c4_thoiquen.mp3 @ 46.45s)
  { id: "p2-cap-17", startSec: 39.22, endSec: 41.9, speaker: "b1", text: "Thay vì nhận một chiếc túi mới mỗi khi mua sắm," },
  { id: "p2-cap-18", startSec: 42.28, endSec: 44.7, speaker: "b1", text: "chúng ta hoàn toàn có thể mang theo một chiếc túi vải", highlight: ["túi vải"] },
  { id: "p2-cap-19", startSec: 44.7, endSec: 45.96, speaker: "b1", text: "và sử dụng lại nhiều lần.", highlight: ["nhiều lần"] },
  { id: "p2-cap-20", startSec: 46.63, endSec: 48.97, speaker: "b1", text: "Bởi sống xanh không chỉ là thay đổi chất liệu,", highlight: ["thay đổi chất liệu"] },
  { id: "p2-cap-21", startSec: 49.17, endSec: 50.41, speaker: "b1", text: "mà còn là thay đổi thói quen.", highlight: ["thay đổi thói quen"] },
];

const PART4_CAPTIONS_BASE: CaptionItem[] = [
  // Đoạn 4.1 - Xe điện bước tiến giao thông xanh (p4_vo_1_xedien.mp3 @ 0.20s)
  { id: "p4-cap-01", startSec: 0.43, endSec: 3.13, speaker: "b4", text: "Xe điện đang được xem là một bước tiến trong giao thông xanh", highlight: ["Xe điện", "giao thông xanh"] },
  { id: "p4-cap-02", startSec: 3.13, endSec: 5.57, speaker: "b4", text: "vì không thải khí trực tiếp từ ống xả khi di chuyển.", highlight: ["không thải khí trực tiếp"] },

  // Đoạn 4.2 - UNEP -30% CO2 (p4_vo_2_co2.mp3 @ 6.15s)
  { id: "p4-cap-03", startSec: 6.36, endSec: 9.44, speaker: "b4", text: "Theo nghiên cứu được Chương trình Môi trường Liên Hợp Quốc (UNEP) hỗ trợ,", highlight: ["UNEP"] },
  { id: "p4-cap-04", startSec: 9.76, endSec: 12.5, speaker: "b4", text: "việc sử dụng xe máy điện thay cho xe máy chạy xăng tại Việt Nam", highlight: ["xe máy điện"] },
  { id: "p4-cap-05", startSec: 12.5, endSec: 15.34, speaker: "b4", text: "có thể giúp giảm khoảng 30% lượng khí thải CO₂.", highlight: ["giảm khoảng 30%"] },

  // Đoạn 4.3 - Sản xuất pin & nguồn điện sạc (p4_vo_3 @ 15.95s, p4_vo_4 @ 26.20s)
  { id: "p4-cap-06", startSec: 16.13, endSec: 19.69, speaker: "b4", text: "Tuy nhiên, chúng ta cũng cần nhìn vào toàn bộ quá trình sản xuất." },
  { id: "p4-cap-07", startSec: 19.73, endSec: 22.31, speaker: "b4", text: "Việc khai thác nguyên liệu như lithium, sản xuất pin", highlight: ["lithium", "sản xuất pin"] },
  { id: "p4-cap-08", startSec: 22.31, endSec: 25.83, speaker: "b4", text: "và nguồn điện dùng để sạc xe đều có thể tạo ra những tác động đến môi trường.", highlight: ["nguồn điện", "tác động đến môi trường"] },
  { id: "p4-cap-09", startSec: 26.36, endSec: 29.52, speaker: "b4", text: "Nguồn điện dùng để sạc xe cũng có thể đến từ nhiên liệu hóa thạch,", highlight: ["nhiên liệu hóa thạch"] },
  { id: "p4-cap-10", startSec: 29.52, endSec: 31.98, speaker: "b4", text: "tùy thuộc vào cơ cấu sản xuất điện của từng quốc gia." },

  // Đoạn 4.4 - Xe buýt & Metro (p4_vo_5 @ 32.45s)
  { id: "p4-cap-11", startSec: 32.64, endSec: 34.6, speaker: "b4", text: "Vì vậy, trong những điều kiện phù hợp," },
  { id: "p4-cap-12", startSec: 34.78, endSec: 38.36, speaker: "b4", text: "sử dụng xe buýt hoặc metro giúp nhiều người di chuyển chung một phương tiện,", highlight: ["xe buýt", "metro"] },
  { id: "p4-cap-13", startSec: 38.64, endSec: 41.36, speaker: "b4", text: "từ đó có thể giảm mức phát thải bình quân trên mỗi hành khách.", highlight: ["giảm mức phát thải"] },

  // Đoạn 4.5 - Đi bộ & Xe đạp (p4_vo_6 @ 42.00s)
  { id: "p4-cap-14", startSec: 42.21, endSec: 43.65, speaker: "b4", text: "Còn với những quãng đường ngắn," },
  { id: "p4-cap-15", startSec: 44.05, endSec: 46.69, speaker: "b4", text: "đi bộ và xe đạp là những lựa chọn rất đáng ưu tiên.", highlight: ["đi bộ", "xe đạp"] },
  { id: "p4-cap-16", startSec: 47.13, endSec: 50.19, speaker: "b4", text: "Không có phương tiện nào hoàn toàn không tạo ra tác động môi trường," },
  { id: "p4-cap-17", startSec: 50.57, endSec: 52.87, speaker: "b4", text: "nhưng chúng ta có thể chọn cách di chuyển hợp lý hơn.", highlight: ["hợp lý hơn"] },

  // Đoạn 4.6 - Kết luận Xe điện (p4_vo_7 @ 53.45s)
  { id: "p4-cap-18", startSec: 53.55, endSec: 56.81, speaker: "b4", text: "Sống xanh không chỉ là đổi sang một phương tiện khác,", highlight: ["Sống xanh"] },
  { id: "p4-cap-19", startSec: 57.11, endSec: 59.43, speaker: "b4", text: "mà còn là lựa chọn cách di chuyển phù hợp hơn.", highlight: ["lựa chọn cách di chuyển phù hợp hơn"] },
];

const PART5_CAPTIONS_BASE: CaptionItem[] = [
  // Cảnh 1.1 - Bạn 1: Túi giấy -> Túi vải (p5_vo_1_b1.mp3 @ 0.05s)
  { id: "p5-cap-01", startSec: 0.22, endSec: 1.98, speaker: "b1", text: "Từ túi giấy đến túi vải,", highlight: ["túi vải"] },
  { id: "p5-cap-02", startSec: 2.36, endSec: 4.6, speaker: "b1", text: "điều quan trọng là hình thành thói quen tái sử dụng", highlight: ["tái sử dụng"] },
  { id: "p5-cap-03", startSec: 4.6, endSec: 6.22, speaker: "b1", text: "thay vì dùng một lần rồi vứt bỏ." },

  // Cảnh 1.2 - Bạn 2: Ống hút inox / uống trực tiếp (p5_vo_2_b2.mp3 @ 6.50s)
  { id: "p5-cap-04", startSec: 6.5, endSec: 9.36, speaker: "b2", text: "Từ ống hút giấy đến ống hút inox, hay uống trực tiếp,", highlight: ["ống hút inox"] },
  { id: "p5-cap-05", startSec: 9.9, endSec: 12.16, speaker: "b2", text: "hãy hạn chế những vật dụng không thực sự cần thiết.", highlight: ["hạn chế"] },

  // Cảnh 1.3 - Bạn 3: Bình nước cá nhân (p5_vo_3_b3.mp3 @ 12.32s)
  { id: "p5-cap-06", startSec: 12.32, endSec: 14.24, speaker: "b3", text: "Từ ly giấy đến bình nước cá nhân,", highlight: ["bình nước cá nhân"] },
  { id: "p5-cap-07", startSec: 14.44, endSec: 16.7, speaker: "b3", text: "hãy ưu tiên những lựa chọn có thể sử dụng lâu dài.", highlight: ["sử dụng lâu dài"] },

  // Cảnh 1.4 - Bạn 4: Xe điện -> Metro, xe đạp, đi bộ (p5_vo_4_b4.mp3 @ 17.05s)
  { id: "p5-cap-08", startSec: 17.24, endSec: 20.95, speaker: "b4", text: "Và từ xe điện đến phương tiện công cộng, xe đạp hay đi bộ,", highlight: ["phương tiện công cộng", "xe đạp", "đi bộ"] },
  { id: "p5-cap-09", startSec: 21.25, endSec: 24.05, speaker: "b4", text: "hãy cân nhắc tác động môi trường của cả quá trình di chuyển.", highlight: ["tác động môi trường"] },

  // Cảnh 2 - Thông điệp cuối cùng (p5_outro_team.mp4 @ 24.30s)
  { id: "p5-cap-10", startSec: 24.56, endSec: 26.08, speaker: "both", text: "Sống xanh bắt đầu từ thói quen,", highlight: ["thói quen"] },
  { id: "p5-cap-11", startSec: 26.24, endSec: 27.18, speaker: "both", text: "không phải là nhãn xanh!", highlight: ["nhãn xanh!"] },
];

export const CAPTIONS: CaptionItem[] = [
  ...INTRO_CAPTIONS,
  ...PART2_CAPTIONS_BASE.map((c) => ({
    ...c,
    startSec: Number((c.startSec + PART2_OFFSET).toFixed(2)),
    endSec: Number((c.endSec + PART2_OFFSET).toFixed(2)),
  })),
  ...PART3_CAPTIONS_BASE.map((c) => ({
    ...c,
    startSec: Number((c.startSec + PART3_OFFSET).toFixed(2)),
    endSec: Number((c.endSec + PART3_OFFSET).toFixed(2)),
  })),
  ...PART4_CAPTIONS_BASE.map((c) => ({
    ...c,
    startSec: Number((c.startSec + PART4_OFFSET).toFixed(2)),
    endSec: Number((c.endSec + PART4_OFFSET).toFixed(2)),
  })),
  ...PART5_CAPTIONS_BASE.map((c) => ({
    ...c,
    startSec: Number((c.startSec + PART5_OFFSET).toFixed(2)),
    endSec: Number((c.endSec + PART5_OFFSET).toFixed(2)),
  })),
];

const INTRO_SFX: SfxCue[] = [
  { id: "sfx-intro-1", startSec: 4.18, durationSec: 0.36, volume: 0.42, file: "assets/audio/click-soft.mp3" },
  { id: "sfx-intro-2", startSec: 5.35, durationSec: 0.36, volume: 0.42, file: "assets/audio/click-soft.mp3" },
  { id: "sfx-intro-3", startSec: 6.32, durationSec: 0.36, volume: 0.42, file: "assets/audio/click-soft.mp3" },
  { id: "sfx-intro-4", startSec: 7.3, durationSec: 0.72, volume: 0.42, file: "assets/audio/pop.mp3" },
  { id: "sfx-tv-cam2", startSec: 8.3, durationSec: 0.36, volume: 0.3, file: "assets/audio/click-soft.mp3" },
  { id: "sfx-tv-cam3", startSec: 11.9, durationSec: 0.36, volume: 0.3, file: "assets/audio/click-soft.mp3" },
  { id: "sfx-intro-hand", startSec: 16.05, durationSec: 0.57, volume: 0.45, file: "assets/audio/whoosh.mp3" },
  { id: "sfx-title-in", startSec: 16.5, durationSec: 1.32, volume: 0.45, file: "assets/audio/ping.mp3" },
  { id: "sfx-title-out", startSec: 18.6, durationSec: 0.57, volume: 0.4, file: "assets/audio/whoosh-short.mp3" },
];

const PART3_SFX_BASE: SfxCue[] = [
  { id: "sfx-pop-intro", startSec: 0.28, durationSec: 0.72, volume: 0.42, file: "assets/audio/pop.mp3" },
  { id: "sfx-pop-wood", startSec: 15.45, durationSec: 0.36, volume: 0.45, file: "assets/audio/click-soft.mp3" },
  { id: "sfx-pop-water", startSec: 16.18, durationSec: 0.36, volume: 0.45, file: "assets/audio/click-soft.mp3" },
  { id: "sfx-pop-energy", startSec: 16.55, durationSec: 0.72, volume: 0.42, file: "assets/audio/pop.mp3" },
  { id: "sfx-whoosh-1", startSec: 17.6, durationSec: 0.57, volume: 0.4, file: "assets/audio/whoosh-short.mp3" },
  { id: "sfx-pop-warn", startSec: 21.43, durationSec: 0.72, volume: 0.4, file: "assets/audio/pop.mp3" },
  { id: "sfx-whoosh-2", startSec: 24.1, durationSec: 0.57, volume: 0.4, file: "assets/audio/whoosh.mp3" },
  { id: "sfx-ping-stat", startSec: 33.9, durationSec: 1.32, volume: 0.45, file: "assets/audio/ping.mp3" },
  { id: "sfx-whoosh-3", startSec: 38.0, durationSec: 0.57, volume: 0.4, file: "assets/audio/whoosh-short.mp3" },
  { id: "sfx-pop-straw", startSec: 50.93, durationSec: 0.72, volume: 0.45, file: "assets/audio/pop.mp3" },
  { id: "sfx-pop-bottle", startSec: 53.53, durationSec: 0.72, volume: 0.45, file: "assets/audio/pop.mp3" },
  { id: "sfx-whoosh-4", startSec: 63.3, durationSec: 0.57, volume: 0.4, file: "assets/audio/whoosh.mp3" },
  { id: "sfx-sparkle-end", startSec: 67.35, durationSec: 1.8, volume: 0.48, file: "assets/audio/sparkle.mp3" },
  { id: "sfx-chime-end", startSec: 69.25, durationSec: 2.5, volume: 0.42, file: "assets/audio/chime.mp3" },
];

const PART2_SFX_BASE: SfxCue[] = [
  { id: "p2-sfx-topic", startSec: 0.25, durationSec: 0.72, volume: 0.42, file: "assets/audio/pop.mp3" },
  { id: "p2-sfx-montage", startSec: 6.3, durationSec: 0.57, volume: 0.38, file: "assets/audio/whoosh-short.mp3" },
  { id: "p2-sfx-bag-1", startSec: 6.5, durationSec: 0.36, volume: 0.44, file: "assets/audio/click-soft.mp3" },
  { id: "p2-sfx-bag-2", startSec: 8.45, durationSec: 0.36, volume: 0.46, file: "assets/audio/click-soft.mp3" },
  { id: "p2-sfx-bag-3", startSec: 10.6, durationSec: 0.72, volume: 0.46, file: "assets/audio/pop.mp3" },
  { id: "p2-sfx-ua", startSec: 12.2, durationSec: 0.72, volume: 0.44, file: "assets/audio/pop.mp3" },
  { id: "p2-sfx-explain", startSec: 16.15, durationSec: 0.57, volume: 0.4, file: "assets/audio/whoosh.mp3" },
  { id: "p2-sfx-wood", startSec: 20.75, durationSec: 0.36, volume: 0.45, file: "assets/audio/click-soft.mp3" },
  { id: "p2-sfx-water", startSec: 21.37, durationSec: 0.36, volume: 0.45, file: "assets/audio/click-soft.mp3" },
  { id: "p2-sfx-energy", startSec: 21.77, durationSec: 0.72, volume: 0.42, file: "assets/audio/pop.mp3" },
  { id: "p2-sfx-warn", startSec: 22.7, durationSec: 0.72, volume: 0.4, file: "assets/audio/pop.mp3" },
  { id: "p2-sfx-cloth", startSec: 28.0, durationSec: 0.57, volume: 0.4, file: "assets/audio/whoosh-short.mp3" },
  { id: "p2-sfx-cloth-card", startSec: 28.4, durationSec: 0.72, volume: 0.42, file: "assets/audio/pop.mp3" },
  { id: "p2-sfx-shop", startSec: 38.9, durationSec: 0.57, volume: 0.4, file: "assets/audio/whoosh-short.mp3" },
  { id: "p2-sfx-habit", startSec: 46.6, durationSec: 0.72, volume: 0.44, file: "assets/audio/pop.mp3" },
  { id: "p2-sfx-reuse", startSec: 50.95, durationSec: 1.8, volume: 0.48, file: "assets/audio/sparkle.mp3" },
  { id: "p2-sfx-out", startSec: 54.35, durationSec: 0.57, volume: 0.4, file: "assets/audio/whoosh-short.mp3" },
];

const PART4_SFX_BASE: SfxCue[] = [
  { id: "p4-sfx-in", startSec: 0.0, durationSec: 0.57, volume: 0.4, file: "assets/audio/whoosh-short.mp3" },
  { id: "p4-sfx-topic", startSec: 0.25, durationSec: 0.72, volume: 0.42, file: "assets/audio/pop.mp3" },
  { id: "p4-sfx-xedien", startSec: 4.8, durationSec: 0.57, volume: 0.34, file: "assets/audio/whoosh-short.mp3" },
  { id: "p4-sfx-stat", startSec: 13.35, durationSec: 1.32, volume: 0.46, file: "assets/audio/ping.mp3" },
  { id: "p4-sfx-lithium", startSec: 20.85, durationSec: 0.36, volume: 0.45, file: "assets/audio/click-soft.mp3" },
  { id: "p4-sfx-battery", startSec: 21.69, durationSec: 0.36, volume: 0.45, file: "assets/audio/click-soft.mp3" },
  { id: "p4-sfx-charge", startSec: 22.53, durationSec: 0.72, volume: 0.42, file: "assets/audio/pop.mp3" },
  { id: "p4-sfx-grid", startSec: 26.4, durationSec: 0.72, volume: 0.4, file: "assets/audio/pop.mp3" },
  { id: "p4-sfx-metro", startSec: 32.3, durationSec: 0.57, volume: 0.42, file: "assets/audio/whoosh.mp3" },
  { id: "p4-sfx-walk", startSec: 44.0, durationSec: 0.72, volume: 0.42, file: "assets/audio/pop.mp3" },
  { id: "p4-sfx-pill", startSec: 56.8, durationSec: 0.72, volume: 0.42, file: "assets/audio/pop.mp3" },
  { id: "p4-sfx-rethink", startSec: 59.7, durationSec: 1.8, volume: 0.48, file: "assets/audio/sparkle.mp3" },
  { id: "p4-sfx-chime", startSec: 60.7, durationSec: 2.5, volume: 0.4, file: "assets/audio/chime.mp3" },
];

const PART5_SFX_BASE: SfxCue[] = [
  { id: "p5-sfx-1", startSec: 0.0, durationSec: 0.57, volume: 0.38, file: "assets/audio/whoosh-short.mp3" },
  { id: "p5-sfx-2", startSec: 6.45, durationSec: 0.57, volume: 0.36, file: "assets/audio/whoosh-short.mp3" },
  { id: "p5-sfx-3", startSec: 12.25, durationSec: 0.57, volume: 0.36, file: "assets/audio/whoosh-short.mp3" },
  { id: "p5-sfx-4", startSec: 16.95, durationSec: 0.57, volume: 0.36, file: "assets/audio/whoosh-short.mp3" },
  { id: "p5-sfx-team", startSec: 24.3, durationSec: 0.57, volume: 0.42, file: "assets/audio/whoosh.mp3" },
  { id: "p5-sfx-end-1", startSec: 28.15, durationSec: 1.8, volume: 0.5, file: "assets/audio/sparkle.mp3" },
  { id: "p5-sfx-end-2", startSec: 29.1, durationSec: 2.5, volume: 0.44, file: "assets/audio/chime.mp3" },
];

export const SFX_CUES: SfxCue[] = [
  ...INTRO_SFX,
  ...PART2_SFX_BASE.map((cue) => ({
    ...cue,
    startSec: Number((cue.startSec + PART2_OFFSET).toFixed(2)),
  })),
  ...PART3_SFX_BASE.map((cue) => ({
    ...cue,
    startSec: Number((cue.startSec + PART3_OFFSET).toFixed(2)),
  })),
  ...PART4_SFX_BASE.map((cue) => ({
    ...cue,
    startSec: Number((cue.startSec + PART4_OFFSET).toFixed(2)),
  })),
  ...PART5_SFX_BASE.map((cue) => ({
    ...cue,
    startSec: Number((cue.startSec + PART5_OFFSET).toFixed(2)),
  })),
];
