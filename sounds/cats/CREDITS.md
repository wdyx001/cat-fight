# 猫咪真实录音素材来源与许可（v0.7 ~ v1.0）

这里的 21 段 mp3 全部由 Wikimedia Commons 上的真实猫咪录音裁剪、淡入淡出并用 ffmpeg 做响度归一化（mono 44.1kHz，96–128kbps）而来。
它们用于《猫咪打架：幸福花园》的猫叫 / 呼噜 / 哈气 / 嚎叫音效，以及 Q「老吴」、C「内个」这两个猫叫技能
（「老吴」= 真实长猫叫升调模拟拉长的“嗷呜——”；「内个」= `chatter_*` 短音节连播模拟猫的连串短叫）；
原作者不为本游戏背书。

「老吴」「内个」是 B 站猫视频的空耳梗：猫在紧张 / 发情 / 对峙时拉长高亢的“嗷呜”听起来像“老吴”，
连串短促的“内个内个内个”也是猫叫。本游戏没有使用任何 B 站视频的原声或主播配音，只使用下列公开录音。
v0.8 起，这两招会用滑动共振峰滤波器（WebAudio 实时处理）把真实猫叫的元音塑形成 ao→u（老吴）/ ei→ə（内个），
素材文件本身没有改动。
v1.0 起：
- 「老吴」直接播放真实猫嚎录音 `laowu_1~3.mp3`（JMK《aggressie》，基频与用户参考视频 BV1wX8d6gEb2 里的“老吴”一致：约 240–370Hz、1.1–1.6s 的起伏长嚎）；
- 「内个」用 5 声真实短猫叫（`meow_4 / meow_8 / meow_1`）实时降速到约 290Hz、每声 0.29s，再把元音从“内”塑到“个”，模拟参考视频 0.25–1.75s 的 5 声连叫。
参考视频 BV1wX8d6gEb2（作者 24KFAKERrevolver）的音频只用于离线分析结构（频谱 / 基频 / 时长），没有作为素材打包进游戏。

| 游戏内文件 | 原始文件（Wikimedia Commons） | 作者 | 许可 | 处理 |
|---|---|---|---|---|
| `meow_1.mp3` | [File:2015-11-24.νιαούρισμα.Νιάου.noise reduced.flac](https://commons.wikimedia.org/wiki/File:2015-11-24.%CE%BD%CE%B9%CE%B1%CE%BF%CF%8D%CF%81%CE%B9%CF%83%CE%BC%CE%B1.%CE%9D%CE%B9%CE%AC%CE%BF%CF%85.noise_reduced.flac) | Tsester | **CC0 1.0**（公有领域贡献） | 截取 0.18–0.92s |
| `meow_2.mp3` | [File:Maullido de gata hembra joven.ogg](https://commons.wikimedia.org/wiki/File:Maullido_de_gata_hembra_joven.ogg) | George Miquilena | **CC0 1.0** | 全段 0–1.17s |
| `meow_3.mp3` | [File:Meow of a Siamese cat - freemaster2.wav](https://commons.wikimedia.org/wiki/File:Meow_of_a_Siamese_cat_-_freemaster2.wav) | freemaster2 | **CC0 1.0** | 截取 0–1.07s |
| `meow_4.mp3`、`meow_5.mp3`、`meow_6.mp3` | [File:GettingOutImpatient.ogg](https://commons.wikimedia.org/wiki/File:GettingOutImpatient.ogg) | Heismark | **Public domain**（作者释出） | 截取三个不同片段并分别响度归一化 |
| `meow_7.mp3`、`meow_8.mp3`、`meow_sad.mp3` | [File:Meow of a pleading cat.oga](https://commons.wikimedia.org/wiki/File:Meow_of_a_pleading_cat.oga) | Heismark | **Public domain**（作者释出） | 截取三段（含较长“委屈喵”） |
| `hiss_1.mp3` | [File:Cat hissing - Zabuhailo.wav](https://commons.wikimedia.org/wiki/File:Cat_hissing_-_Zabuhailo.wav) | Zabuhailo | **CC0 1.0** | 截取 0.90–2.15s，响度归一化（原录音较轻） |
| `yowl_1.mp3`、`yowl_2.mp3` | [File:Felis silvestris catus, aggressie, 2023-08-19 02h06, c.mp3](https://commons.wikimedia.org/wiki/File:Felis_silvestris_catus,_aggressie,_2023-08-19_02h06,_c.mp3) | JMK | **CC BY-SA 4.0** | 截取 0.28–2.88s 与 2.90–4.32s 两段，响度归一化 |
| `purr_loop.mp3` | [File:Whiskers' purr.ogg](https://commons.wikimedia.org/wiki/File:Whiskers%27_purr.ogg) | Adam Cuerden | **Public domain**（作者释出） | 截取 0.15–3.70s，淡入淡出 |
| `purr_loop2.mp3` | [File:Purring cat.oga](https://commons.wikimedia.org/wiki/File:Purring_cat.oga) | Mysid | **Public domain**（作者释出） | 截取 0.30–4.50s，淡入淡出 |
| `chatter_1.mp3` | 同上 `GettingOutImpatient.ogg`（由 `meow_4` 裁出） | Heismark | **Public domain** | 截取最前 0.14s，用作「内个」的短促音节 |
| `chatter_2.mp3` | 同上 `Meow of a pleading cat.oga`（由 `meow_8` 裁出） | Heismark | **Public domain** | 截取最前 0.13s |
| `chatter_3.mp3` | 同上 `2015-11-24.…noise reduced.flac`（由 `meow_1` 裁出） | Tsester | **CC0 1.0** | 截取最前 0.13s |
| `chatter_4.mp3` | 同上 `GettingOutImpatient.ogg`（由 `meow_6` 裁出） | Heismark | **Public domain** | 截取最前 0.12s |
| `laowu_1.mp3` | [File:Felis silvestris catus, aggressie, 2023-08-19 02h06, b.mp3](https://commons.wikimedia.org/wiki/File:Felis_silvestris_catus,_aggressie,_2023-08-19_02h06,_b.mp3) | JMK | **CC BY-SA 4.0** | 截取 1.12–2.27s（1.15s，基频约 350→290Hz），轻淡入淡出 + 响度归一化 |
| `laowu_2.mp3` | 同上 `…, b.mp3` | JMK | **CC BY-SA 4.0** | 截取 2.28–3.78s（1.50s，基频约 350→286Hz） |
| `laowu_3.mp3` | 同上 `…, b.mp3` | JMK | **CC BY-SA 4.0** | 截取 4.48–6.08s（1.60s，基频约 348→246Hz） |

## 许可说明

- CC0 / Public domain 文件可自由使用；本表仍保留作者署名以便溯源。
- `yowl_1.mp3` / `yowl_2.mp3` 与 `laowu_1.mp3` / `laowu_2.mp3` / `laowu_3.mp3` 来自 **CC BY-SA 4.0** 录音（作者 JMK）。
  这些裁剪片段作为原录音的衍生作品，同样以 **CC BY-SA 4.0** 提供（<https://creativecommons.org/licenses/by-sa/4.0/>）；
  再分发或修改时请保留作者署名与相同许可。
  如果本项目要闭源商用，请把这 5 个文件替换为自录 / CC0 的猫嚎 / 生气猫声，代码会自动退回合成猫嗓而不会出错。
- 素材通过 Wikimedia Commons 官方 API 查询许可信息后下载；裁剪 / 归一化只用于适配游戏时长与音量，没有改变原录音的猫声内容。
