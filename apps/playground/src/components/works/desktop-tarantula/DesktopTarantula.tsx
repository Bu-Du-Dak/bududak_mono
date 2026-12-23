"use client";
import { useState } from "react";
import styled from "styled-components";
import { Button, Muted, Panel, Row } from "../common/styles";

// 데스크톱 앱(Electron) 소개·다운로드. 앱 소스: github.com/Bu-Du-Dak/desktop-tarantula
const REPO = "https://github.com/Bu-Du-Dak/desktop-tarantula";
const ITCH = "https://bududak.itch.io/desktop-tarantula";
// 버전을 박은 주소라 새 릴리스가 나와도 링크가 깨지지 않는다 (설치한 앱은 자동 업데이트로 최신을 받는다)
const VERSION = "1.5.1";
const DL = `${REPO}/releases/download/v${VERSION}`;
const RAW = "https://raw.githubusercontent.com/Bu-Du-Dak/desktop-tarantula/main";
const INSTALL = [
  { label: "Mac · 터미널", cmd: `curl -fsSL ${RAW}/install.sh | bash` },
  { label: "Windows · PowerShell", cmd: `irm ${RAW}/install.ps1 | iex` },
];

const DOWNLOADS = [
  { label: "Mac (Apple 칩)", file: `Desktop-Tarantula-${VERSION}-mac-arm64.dmg` },
  { label: "Mac (Intel)", file: `Desktop-Tarantula-${VERSION}-mac-x64.dmg` },
  { label: "Windows", file: `Desktop-Tarantula-Setup-${VERSION}-win-x64.exe` },
];

const FEATURES = [
  ["탈피 성장", "먹이와 시간이 차면 탈피 전 → 탈피 → 말랑 → 한 령 성장. 스파이더링에서 성체까지 8령"],
  ["실제 종 21종", "나무위성 6 · 배회성 9 · 버로우성 6. 종마다 크기·성장 속도·걸음·색·먹성이 달라요"],
  ["사는 곳", "나무위성은 화면 위쪽, 배회성은 아래쪽, 버로우성은 굴을 파고 숨었다가 가끔 나와 돌아다녀요"],
  ["사냥과 식사", "귀뚜라미·밀웜을 주면 덮쳐서 입에 문 채 먹어요. 배고픈 성체는 두세 마리를 한꺼번에 물고, 버로우성은 굴 속으로, 나무위성은 은신처로 가져가요"],
  ["성격과 반응", "마우스를 대면 가끔 성격대로: 겁 많은 종은 도망, 사나운 종은 몸 앞을 들어 올려 앞다리를 V자로 벌리고 내리치고, 신대륙 종은 털을 날려요"],
  ["개체 성격 뽑기", "같은 종이라도 입양할 때 성격이 뽑혀요. 겁쟁이 · 먹보 · 장난꾸러기 · 잠꾸러기 · 탐험가, 드물게 애교쟁이 · 반전 성격까지"],
  ["놀아 주기와 친밀도", "깃털을 흔들면 덮치고 더듬고 털을 날려요. 쓰다듬기도 되고, 먹이 · 놀이로 친밀도가 쌓이면 덜 예민해지고 가끔 마우스 쪽으로 구경 와서 앞다리로 톡톡 건드려요"],
  ["꾸미기", "코르크 은신처 · 나뭇가지 · 물그릇. 은신처 입구에 머리를 넣고 쉬고, 가지에 오르고, 물을 홀짝이면 물이 줄어 다시 채워 줘요"],
  ["돌봄", "탈피 껍질과 다 먹고 뭉쳐 버린 먹이 찌꺼기를 클릭해서 치워 줘요"],
  ["타란튤라식 거미줄", "실을 뿜지 않고 걸어 다닌 자취가 실 매트가 돼요. 먹이가 실을 밟으면 진동으로 알아채고 달려와요"],
  ["암수와 수명", "주버나일이 되면 탈피 껍질로 암수를 알 수 있어요. 수컷은 성숙하면 짧게, 암컷은 오래 살아요"],
  ["4개 언어", "한국어 · English · 简体中文 · 日本語. 처음 켤 때 고르고, 메뉴에서 언제든 바꿀 수 있어요"],
  ["방해 없는 펫", "투명한 부분은 클릭이 뒤 창으로 통과. 컴퓨터 켤 때 자동 실행도 고를 수 있고, 새 버전은 자동으로 받아 끌 때 설치돼요"],
];

export default function DesktopTarantula() {
  const [copied, setCopied] = useState("");
  const copy = async (cmd: string) => {
    try {
      await navigator.clipboard.writeText(cmd);
      setCopied(cmd);
      setTimeout(() => setCopied(""), 1500);
    } catch {
      // 클립보드 권한이 없으면 명령어를 직접 선택해서 복사
    }
  };

  return (
    <Wrap>
      <Hero>
        <Icon src="/works/desktop-tarantula/icon.png" alt="" width={96} height={96} />
        <div>
          <h3>Desktop Tarantula</h3>
          <Muted>
            바탕화면을 돌아다니는 타란튤라 키우기 게임. 위에서 내려다보는 도트 그래픽으로, 스파이더링을 입양해
            먹이를 주고 탈피를 거듭하며 성체로 키워요 (Electron · TypeScript · Canvas)
          </Muted>
        </div>
      </Hero>

      <Shot src="/works/desktop-tarantula/demo.gif" alt="바탕화면에서 사냥하고 위협하는 타란튤라 데모" width={640} height={396} />
      <Shot src="/works/desktop-tarantula/picker.png" alt="종을 고르는 입양 화면" width={1000} height={560} />

      <Panel>
        <h3>설치</h3>
        <Muted>한 줄이면 끝나요 (경고 창 없이 설치하고 바로 실행)</Muted>
        {INSTALL.map(({ label, cmd }) => (
          <div key={label}>
            <Muted>{label}</Muted>
            <Code>
              <code>{cmd}</code>
              <Button onClick={() => copy(cmd)}>{copied === cmd ? "복사됨" : "복사"}</Button>
            </Code>
          </div>
        ))}
        <Row>
          {DOWNLOADS.map((d) => (
            <a key={d.file} href={`${DL}/${d.file}`}>
              <Button as="span">{d.label}</Button>
            </a>
          ))}
          <a href={ITCH} target="_blank" rel="noreferrer">
            <Button as="span">itch.io</Button>
          </a>
          <a href={REPO} target="_blank" rel="noreferrer">
            <Button as="span">GitHub</Button>
          </a>
        </Row>
        <Muted>
          정식 인증서로 서명하지 않은 앱이라 직접 받은 설치 파일은 처음 열 때 경고가 떠요. Mac은 시스템 설정 → 개인정보
          보호 및 보안 → 그래도 열기, Windows는 추가 정보 → 실행. 한 줄 설치는 경고 없이 바로 돼요
        </Muted>
      </Panel>

      <Grid>
        {FEATURES.map(([title, body]) => (
          <Panel key={title}>
            <h3>{title}</h3>
            <Muted>{body}</Muted>
          </Panel>
        ))}
      </Grid>
    </Wrap>
  );
}

const Wrap = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;
`;
const Hero = styled.div`
  display: flex;
  gap: 1.6rem;
  align-items: center;
  h3 {
    font-weight: ${({ theme }) => theme.typography.weights.bold};
    margin-bottom: 0.6rem;
  }
`;
const Icon = styled.img`
  flex: none;
  image-rendering: pixelated;
`;
const Shot = styled.img`
  width: 100%;
  height: auto;
  border-radius: ${({ theme }) => theme.radius};
  image-rendering: pixelated;
`;
const Code = styled.div`
  display: flex;
  gap: 0.8rem;
  align-items: center;
  code {
    flex: 1;
    min-width: 0;
    padding: 0.8rem 1rem;
    overflow-x: auto;
    white-space: nowrap;
    font-size: ${({ theme }) => theme.typography.sizes.xs};
    border: 0.1rem solid ${({ theme }) => theme.colors.border};
    border-radius: 0.6rem;
  }
`;
const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(26rem, 1fr));
  gap: 1.2rem;
`;
