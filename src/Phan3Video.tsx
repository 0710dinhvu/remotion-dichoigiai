import React from "react";
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useVideoConfig } from "remotion";
import { CaptionOverlay } from "./components/CaptionOverlay";
import { IntroScene, Part2Scene, Part4Scene, Part5Scene, Scene1, Scene2A, Scene2B, Scene2C, Scene3, Scene4 } from "./components/Scenes";
import { FPS, PART2_OFFSET, PART3_OFFSET, PART4_OFFSET, PART5_OFFSET, SCENE_WINDOWS, SFX_CUES, TOTAL_FRAMES, secToFrames } from "./data/timeline";
import { loadBeVietnamPro } from "./fonts";

export const Phan3Video: React.FC = () => {
  loadBeVietnamPro();
  const { fps } = useVideoConfig();

  // Intro news theme volume curve (0.00s -> 4.64s, crossfades smoothly into BGM)
  const introMusicVolume = (frame: number): number => {
    const t = frame / fps;
    if (t < 0.08) {
      return interpolate(t, [0, 0.08], [0, 0.55], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
    }
    if (t < 0.28) return 0.55;
    if (t < 0.65) {
      return interpolate(t, [0.28, 0.65], [0.55, 0.3], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
    }
    if (t < 3.6) return 0.3;
    return interpolate(t, [3.6, 4.64], [0.3, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  };

  // Speech-aware BGM volume ducking curve (in timeline frames)
  const bgmVolume = (frame: number): number => {
    const t = frame / fps;
    // Wait for introthoisu.mp3 (0 -> 3.70s), then crossfade into BGM (3.70 -> 4.80s)
    if (t < 3.7) return 0;
    if (t < 4.8) {
      return interpolate(t, [3.7, 4.8], [0, 0.1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
    }
    if (t < 15.8) return 0.1;
    // Title card swell (16.40 -> 18.80s)
    if (t < 16.4) {
      return interpolate(t, [15.8, 16.4], [0.1, 0.24], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
    }
    if (t < 18.8) return 0.24;

    // Part 2 timeline (18.80s -> 73.30s)
    if (t < PART3_OFFSET) {
      const p2 = t - PART2_OFFSET;
      if (p2 < 5.05) return 0.09;
      if (p2 < 5.45) {
        return interpolate(p2, [5.05, 5.45], [0.09, 0.17], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
      }
      if (p2 < 11.85) return 0.17;
      if (p2 < 12.15) {
        return interpolate(p2, [11.85, 12.15], [0.17, 0.09], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
      }
      if (p2 < 50.65) return 0.09;
      if (p2 < 51.25) {
        return interpolate(p2, [50.65, 51.25], [0.09, 0.23], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
      }
      return 0.22;
    }

    // Part 3 timeline (73.30s -> 147.30s)
    if (t < PART4_OFFSET) {
      const p3 = t - PART3_OFFSET;
      if (p3 < 1.55) return 0.22;
      if (p3 < 1.9) {
        return interpolate(p3, [1.55, 1.9], [0.22, 0.09], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
      }
      if (p3 < 17.25) return 0.09;
      if (p3 < 17.6) {
        return interpolate(p3, [17.25, 17.6], [0.09, 0.15], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
      }
      if (p3 < 17.85) {
        return interpolate(p3, [17.6, 17.85], [0.15, 0.09], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
      }
      if (p3 < 67.45) return 0.09;
      if (p3 < 68.15) {
        return interpolate(p3, [67.45, 68.15], [0.09, 0.25], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
      }
      if (p3 < 73.3) return 0.25;
      return interpolate(p3, [73.3, 74.0], [0.25, 0.09], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
    }

    // Part 4 timeline (147.30s -> 210.60s)
    if (t < PART5_OFFSET) {
      const p4 = t - PART4_OFFSET;
      if (p4 < 59.5) return 0.09;
      if (p4 < 60.15) {
        return interpolate(p4, [59.5, 60.15], [0.09, 0.25], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
      }
      if (p4 < 62.6) return 0.25;
      return interpolate(p4, [62.6, 63.3], [0.25, 0.09], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
    }

    // Part 5 Outro timeline (210.60s -> 243.70s)
    const p5 = t - PART5_OFFSET;
    if (p5 < 27.9) return 0.09;
    if (p5 < 28.6) {
      return interpolate(p5, [27.9, 28.6], [0.09, 0.28], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
    }
    if (p5 < 31.1) return 0.28;
    return interpolate(p5, [31.1, 33.1], [0.28, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  };

  return (
    <AbsoluteFill style={{ backgroundColor: "#0D1D17" }}>
      {/* Visual Scenes */}
      <Sequence
        from={secToFrames(SCENE_WINDOWS.intro.startSec)}
        durationInFrames={secToFrames(SCENE_WINDOWS.intro.durationSec)}
      >
        <IntroScene />
      </Sequence>

      <Sequence
        from={secToFrames(SCENE_WINDOWS.part2.startSec)}
        durationInFrames={secToFrames(SCENE_WINDOWS.part2.durationSec)}
      >
        <Part2Scene />
      </Sequence>

      <Sequence
        from={secToFrames(SCENE_WINDOWS.scene1.startSec)}
        durationInFrames={secToFrames(SCENE_WINDOWS.scene1.durationSec)}
      >
        <Scene1 />
      </Sequence>

      <Sequence
        from={secToFrames(SCENE_WINDOWS.scene2a.startSec)}
        durationInFrames={secToFrames(SCENE_WINDOWS.scene2a.durationSec)}
      >
        <Scene2A />
      </Sequence>

      <Sequence
        from={secToFrames(SCENE_WINDOWS.scene2b.startSec)}
        durationInFrames={secToFrames(SCENE_WINDOWS.scene2b.durationSec)}
      >
        <Scene2B />
      </Sequence>

      <Sequence
        from={secToFrames(SCENE_WINDOWS.scene2c.startSec)}
        durationInFrames={secToFrames(SCENE_WINDOWS.scene2c.durationSec)}
      >
        <Scene2C />
      </Sequence>

      <Sequence
        from={secToFrames(SCENE_WINDOWS.scene3.startSec)}
        durationInFrames={secToFrames(SCENE_WINDOWS.scene3.durationSec)}
      >
        <Scene3 />
      </Sequence>

      <Sequence
        from={secToFrames(SCENE_WINDOWS.scene4.startSec)}
        durationInFrames={secToFrames(SCENE_WINDOWS.scene4.durationSec)}
      >
        <Scene4 />
      </Sequence>

      <Sequence
        from={secToFrames(SCENE_WINDOWS.part4.startSec)}
        durationInFrames={secToFrames(SCENE_WINDOWS.part4.durationSec)}
      >
        <Part4Scene />
      </Sequence>

      <Sequence
        from={secToFrames(SCENE_WINDOWS.part5.startSec)}
        durationInFrames={secToFrames(SCENE_WINDOWS.part5.durationSec)}
      >
        <Part5Scene />
      </Sequence>

      {/* Captions Layer */}
      <CaptionOverlay />

      {/* Part 2 Voiceover Tracks */}
      <Sequence from={secToFrames(PART2_OFFSET + 12.0)} durationInFrames={secToFrames(3.85)}>
        <Audio src={staticFile("assets/audio/p2_vo_c2_ua.mp3")} volume={1} />
      </Sequence>
      <Sequence from={secToFrames(PART2_OFFSET + 16.3)} durationInFrames={secToFrames(11.4)}>
        <Audio src={staticFile("assets/audio/p2_vo_c3_tuigiay.mp3")} volume={1} />
      </Sequence>
      <Sequence from={secToFrames(PART2_OFFSET + 28.15)} durationInFrames={secToFrames(10.5)}>
        <Audio src={staticFile("assets/audio/p2_vo_c3_tuivai.mp3")} volume={1} />
      </Sequence>
      <Sequence from={secToFrames(PART2_OFFSET + 39.05)} durationInFrames={secToFrames(7.1)}>
        <Audio src={staticFile("assets/audio/p2_vo_c4_thayvi.mp3")} volume={1} />
      </Sequence>
      <Sequence from={secToFrames(PART2_OFFSET + 46.45)} durationInFrames={secToFrames(4.15)}>
        <Audio src={staticFile("assets/audio/p2_vo_c4_thoiquen.mp3")} volume={1} />
      </Sequence>

      {/* Part 3 Voiceover Tracks */}
      <Sequence from={secToFrames(PART3_OFFSET + 17.75)} durationInFrames={secToFrames(6.19)}>
        <Audio src={staticFile("assets/audio/vo_c2_b2.mp3")} volume={1} />
      </Sequence>
      <Sequence from={secToFrames(PART3_OFFSET + 24.2)} durationInFrames={secToFrames(13.49)}>
        <Audio src={staticFile("assets/audio/vo_c2_b3.mp3")} volume={1} />
      </Sequence>
      <Sequence from={secToFrames(PART3_OFFSET + 56.65)} durationInFrames={secToFrames(6.38)}>
        <Audio src={staticFile("assets/audio/vo_c3_b3.mp3")} volume={1} />
      </Sequence>

      {/* Part 4 Voiceover Tracks */}
      <Sequence from={secToFrames(PART4_OFFSET + 0.2)} durationInFrames={secToFrames(5.55)}>
        <Audio src={staticFile("assets/audio/p4_vo_1_xedien.mp3")} volume={1} />
      </Sequence>
      <Sequence from={secToFrames(PART4_OFFSET + 6.15)} durationInFrames={secToFrames(9.45)}>
        <Audio src={staticFile("assets/audio/p4_vo_2_co2.mp3")} volume={1} />
      </Sequence>
      <Sequence from={secToFrames(PART4_OFFSET + 15.95)} durationInFrames={secToFrames(10.05)}>
        <Audio src={staticFile("assets/audio/p4_vo_3_sanxuat.mp3")} volume={1} />
      </Sequence>
      <Sequence from={secToFrames(PART4_OFFSET + 26.2)} durationInFrames={secToFrames(5.95)}>
        <Audio src={staticFile("assets/audio/p4_vo_4_nguondien.mp3")} volume={1} />
      </Sequence>
      <Sequence from={secToFrames(PART4_OFFSET + 32.45)} durationInFrames={secToFrames(9.15)}>
        <Audio src={staticFile("assets/audio/p4_vo_5_metro.mp3")} volume={1} />
      </Sequence>
      <Sequence from={secToFrames(PART4_OFFSET + 42.0)} durationInFrames={secToFrames(11.1)}>
        <Audio src={staticFile("assets/audio/p4_vo_6_dibo.mp3")} volume={1} />
      </Sequence>
      <Sequence from={secToFrames(PART4_OFFSET + 53.45)} durationInFrames={secToFrames(6.15)}>
        <Audio src={staticFile("assets/audio/p4_vo_7_songxanh.mp3")} volume={1} />
      </Sequence>

      {/* Part 5 Recap Voiceover Tracks */}
      <Sequence from={secToFrames(PART5_OFFSET + 0.05)} durationInFrames={secToFrames(6.35)}>
        <Audio src={staticFile("assets/audio/p5_vo_1_b1.mp3")} volume={1} />
      </Sequence>
      <Sequence from={secToFrames(PART5_OFFSET + 6.5)} durationInFrames={secToFrames(5.68)}>
        <Audio src={staticFile("assets/audio/p5_vo_2_b2.mp3")} volume={1} />
      </Sequence>
      <Sequence from={secToFrames(PART5_OFFSET + 12.32)} durationInFrames={secToFrames(4.52)}>
        <Audio src={staticFile("assets/audio/p5_vo_3_b3.mp3")} volume={1} />
      </Sequence>
      <Sequence from={secToFrames(PART5_OFFSET + 17.05)} durationInFrames={secToFrames(7.15)}>
        <Audio src={staticFile("assets/audio/p5_vo_4_b4.mp3")} volume={1} />
      </Sequence>

      {/* Intro News Theme Music (0.00s -> 4.64s) */}
      <Sequence from={0} durationInFrames={secToFrames(4.64)}>
        <Audio src={staticFile("assets/audio/introthoisu.mp3")} volume={introMusicVolume} />
      </Sequence>

      {/* Background Music */}
      <Sequence from={0} durationInFrames={TOTAL_FRAMES}>
        <Audio src={staticFile("assets/audio/bgm_ukulele.mp3")} volume={bgmVolume} />
      </Sequence>

      {/* Sound Effects */}
      {SFX_CUES.map((cue) => (
        <Sequence
          key={cue.id}
          from={Math.round(cue.startSec * FPS)}
          durationInFrames={Math.max(1, Math.round(cue.durationSec * FPS))}
        >
          <Audio src={staticFile(cue.file)} volume={cue.volume} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
