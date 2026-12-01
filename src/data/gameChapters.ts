export type HotspotType = 'clue' | 'puzzle' | 'keypad';

export interface PuzzleOption {
  id: string;
  label: string;
  tag?: string;
  detail?: string;
  isCorrect: boolean;
  feedback: string;
}

export interface ClueReward {
  id: string;
  title: string;
  summary: string;
  codeFragment?: string;
  pillar: string;
}

export interface RoomHotspot {
  id: string;
  label: string;
  shortTag: string;
  x: number; // percentage 0..100
  y: number; // percentage 0..100
  type: HotspotType;
  atmosphereText: string;
  // For 'clue' type
  clueTitle?: string;
  clueBody?: string[];
  clueReward?: ClueReward;
  // For 'puzzle' type
  puzzleTitle?: string;
  puzzlePrompt?: string;
  puzzleContextItems?: {
    badge: string;
    headline: string;
    meta: string;
    body: string;
  }[];
  options?: PuzzleOption[];
  // For 'keypad' type
  keypadTitle?: string;
  keypadHint?: string;
  keypadAnswer?: string;
  keypadSuccessText?: string;
}

export interface RoomChapter {
  id: string;
  chapterNumber: number;
  title: string;
  location: string;
  topic: string;
  introStory: string;
  objectiveSummary: string;
  imageUrl: string;
  imageAlt: string;
  hints: [string, string];
  hotspots: RoomHotspot[];
  takeawayPoints: string[];
}

const ASSET_BASE = import.meta.env.BASE_URL;

export const TITLE_COVER_IMAGE = `${ASSET_BASE}src/assets/images/title_school_corridor_1795511093043.jpg`;

export const GAME_CHAPTERS: RoomChapter[] = [
  {
    id: 'ch1-broadcast',
    chapterNumber: 1,
    title: '제1구역 · 진실과 거짓의 주파수',
    location: '1층 학교 방송실',
    topic: '가짜뉴스 판별과 확증 편향',
    introStory:
      '자정이 넘은 시각, 방송실 철문이 갑자기 잠겼다. 모니터에서는 출처 불명의 긴급 속보들이 깜빡이고 있다. 진짜 사실을 가려내어 출입문 비밀번호 4자리를 찾아내야 한다.',
    objectiveSummary: '팩트체크 메모와 모니터 뉴스, 마이크 단서를 조사해 출입문 암호 4자리를 해제하세요.',
    imageUrl: `${ASSET_BASE}src/assets/images/room1_broadcast_studio_1795511092627.jpg`,
    imageAlt: '어두운 밤 모니터가 켜져 있는 중학교 방송실 내부',
    hints: [
      '프린터 옆 메모를 먼저 확인하면 진짜 공문서와 가짜 찌라시를 구별하는 3가지 기준을 알 수 있습니다.',
      '모니터에서 찾은 공식 공문서 번호(08)와 마이크 퀴즈에서 얻은 돌파 코드(35)를 순서대로 합쳐 0835를 입력하세요.',
    ],
    takeawayPoints: [
      '공식 도메인(.go.kr 등)과 작성 부서·날짜를 먼저 확인한다.',
      '공포심·분노를 자극하는 제목(클릭베이트)에 속지 않고 최소 2곳 이상 교차 검증한다.',
      '내 생각과 같은 정보만 믿으려는 확증 편향을 경계한다.',
    ],
    hotspots: [
      {
        id: 'ch1-printer',
        label: '프린터 출력물',
        shortTag: '메모 조사',
        x: 13,
        y: 67,
        type: 'clue',
        atmosphereText: '방금 출력된 듯 아직 따뜻한 종이 한 장이 프린터 트레이에 놓여 있다.',
        clueTitle: '방송부 팩트체크 수칙 메모',
        clueBody: [
          '1. 공식 출처 확인: 학교·교육청 공식 도메인(.go.kr 등)과 작성 부서가 명확한지 본다.',
          '2. 날짜·맥락 확인: 예전 기사나 상관없는 사진을 오늘 일처럼 짜깁기하지 않았는지 확인한다.',
          '3. 교차 검증: "충격", "지금 공유 안 하면 손해" 같은 감정 자극 문구를 의심한다.',
          '※ 탈출 암호 규칙: [진짜 공문서 코드 2자리] + [확증 편향 돌파 코드 2자리]',
        ],
        clueReward: {
          id: 'clue-ch1-rule',
          title: '팩트체크 3원칙 & 암호 공식',
          summary: '공식 출처·날짜 확인·교차 검증. 암호는 [진짜 공문서 2자리] + [마이크 코드 2자리].',
          pillar: '정보 판별력',
        },
      },
      {
        id: 'ch1-monitor',
        label: '방송실 모니터',
        shortTag: '뉴스 판별',
        x: 33,
        y: 52,
        type: 'puzzle',
        atmosphereText: '듀얼 모니터 화면에 내일 학교 등교 여부에 관한 3건의 게시물이 동시에 떠 있다.',
        puzzleTitle: '긴급 속보 중 진짜 정보 찾기',
        puzzlePrompt: '세 개의 게시물을 꼼꼼히 대조하여, 실제로 신뢰할 수 있는 공식 정보 하나를 선택하세요.',
        puzzleContextItems: [
          {
            badge: '게시물 17',
            headline: '[충격] 내일 우리 학교 급식실 붕괴?! 지금 바로 공유하세요!!',
            meta: '작성자: @rumor_school_99 · 작성일: 미표기 · 첨부: 흐릿한 공사장 사진',
            body: '익명 제보에 따르면 내일 건물 전체가 무너진다고 합니다. 믿거나 말거나 빨리 퍼트리세요.',
          },
          {
            badge: '게시물 42',
            headline: '[단독] 학교 시설 안전 문제로 무기한 휴교 확정',
            meta: '작성자: 개인 블로그 · 작성일: 날짜 부분 검은색으로 가려짐',
            body: '블로그 글 캡처 이미지. 아래쪽 작은 글씨에 "2020년 태풍 당시 작성" 흔적이 남아 있다.',
          },
          {
            badge: '게시물 08',
            headline: '[공지] 동절기 급식실 배관 정기 점검 및 대체 급식 안내',
            meta: '출처: middle.sen.go.kr (교육청 공식 도메인) · 2026.11.24 학교행정실',
            body: '내일 정상 등교하며, 배관 점검으로 인해 1일간 간편식이 제공됩니다. 문의: 교무실 내선 204.',
          },
        ],
        options: [
          {
            id: 'opt-17',
            label: '게시물 17 — 익명 SNS 속보를 믿고 친구들에게 공유한다',
            isCorrect: false,
            feedback: '함정입니다! 출처가 불명확한 익명 계정과 과장된 공포 조장 문구는 대표적인 허위 정보(클릭베이트)의 특징입니다.',
          },
          {
            id: 'opt-42',
            label: '게시물 42 — 날짜가 가려진 블로그 단독 글을 선택한다',
            isCorrect: false,
            feedback: '조작된 정보입니다! 과거(2020년) 글을 날짜만 가려 현재 일처럼 속이는 맥락 왜곡 수법에 주의해야 합니다.',
          },
          {
            id: 'opt-08',
            label: '게시물 08 — 공식 도메인(.go.kr)과 날짜·담당 부서가 확인된 공지',
            isCorrect: true,
            feedback: '정확합니다! 공식 도메인, 작성 날짜, 담당 부서가 명확하고 과장 없는 [08]번 공지가 신뢰할 수 있는 정보입니다.',
          },
        ],
        clueReward: {
          id: 'clue-ch1-news',
          title: '진짜 공문서 번호: 08',
          summary: '공식 도메인과 날짜가 검증된 08번 공지 확보. 암호 앞 두 자리는 [08].',
          codeFragment: '08',
          pillar: '정보 판별력',
        },
      },
      {
        id: 'ch1-mic',
        label: '방송용 마이크',
        shortTag: '음성 단서',
        x: 39,
        y: 65,
        type: 'puzzle',
        atmosphereText: '스탠드 마이크 스피커에서 기괴한 목소리가 흘러나온다. "네가 믿고 싶은 것만 믿어..."',
        puzzleTitle: '알고리즘과 확증 편향 깨기',
        puzzlePrompt:
          '영상 플랫폼 알고리즘이 내가 한 번 클릭한 자극적인 음모론만 계속 추천해 주어, 반대 의견은 전혀 보이지 않게 되었습니다. 이를 극복하는 가장 올바른 방법은?',
        options: [
          {
            id: 'mic-a',
            label: '추천 영상에 자주 뜨고 조회수가 높으면 사실로 받아들인다.',
            isCorrect: false,
            feedback: '위험한 생각입니다. 알고리즘은 진실 여부가 아니라 체류 시간이 긴 자극적 영상을 우선 추천합니다.',
          },
          {
            id: 'mic-b',
            label: '출처를 따져 보고, 다른 관점의 공신력 있는 자료도 직접 검색해 비교한다.',
            isCorrect: true,
            feedback: '정답입니다! 필터 버블과 확증 편향에서 벗어나려면 능동적으로 다양한 신뢰 출처를 교차 검증해야 합니다.',
          },
          {
            id: 'mic-c',
            label: '댓글에서 내 생각에 동의하는 사람들의 말만 골라 읽는다.',
            isCorrect: false,
            feedback: '자신의 기존 믿음에 부합하는 정보만 골라 받아들이는 확증 편향이 더 심해집니다.',
          },
        ],
        clueReward: {
          id: 'clue-ch1-bias',
          title: '확증 편향 돌파 코드: 35',
          summary: '알고리즘 필터 버블을 넘어 교차 검증 완료. 암호 뒤 두 자리는 [35].',
          codeFragment: '35',
          pillar: '정보 판별력',
        },
      },
      {
        id: 'ch1-door',
        label: '잠긴 철문 자물쇠',
        shortTag: '탈출 잠금',
        x: 83,
        y: 51,
        type: 'keypad',
        atmosphereText: '쇠사슬과 디지털 자물쇠로 굳게 잠긴 방송실 출입문이다. 4자리 숫자를 입력해야 열린다.',
        keypadTitle: '방송실 출입문 보안 장치',
        keypadHint: '단서: [진짜 공문서 번호 2자리] + [확증 편향 돌파 코드 2자리]',
        keypadAnswer: '0835',
        keypadSuccessText: '철컥— 묵직한 자물쇠가 풀리며 어두운 2층 사물함 복도로 통하는 문이 열렸다!',
      },
    ],
  },
  {
    id: 'ch2-hallway',
    chapterNumber: 2,
    title: '제2구역 · 그림자의 단톡방',
    location: '2층 사물함 복도',
    topic: '사이버 폭력 대응과 디지털 발자국',
    introStory:
      '방송실을 빠져나오자 끝없는 사물함 복도가 펼쳐진다. 바닥에 떨어진 깨진 스마트폰에서 단톡방 알림음이 끊임없이 울리고, 비상구 계단문은 굳게 잠겨 있다.',
    objectiveSummary: '바닥의 스마트폰과 열린 사물함, 복도 경고문을 조사해 비상구 암호 4자리를 알아내세요.',
    imageUrl: `${ASSET_BASE}src/assets/images/room2_dark_hallway_1795511093354.jpg`,
    imageAlt: '사물함 하나가 열려 있고 바닥에 스마트폰이 빛나는 어두운 중학교 복도',
    hints: [
      '사물함 속 수첩에서 학교폭력·사이버 폭력 긴급 신고 번호(117)를 확인하세요.',
      '스마트폰 단톡방 미션에서 얻은 증거 확보 코드(9)를 신고 번호 뒤에 붙여 1179를 입력하세요.',
    ],
    takeawayPoints: [
      '사이버 명예훼손은 사실을 말하더라도 비방 목적이 있으면 처벌받을 수 있다.',
      '단톡방에서 웃으며 동조하거나 방관하는 태도도 2차 가해가 될 수 있다.',
      '피해 증거는 대화 내용·작성 시간·계정(URL)이 함께 보이도록 캡처하고 117이나 어른에게 알린다.',
    ],
    hotspots: [
      {
        id: 'ch2-locker',
        label: '열려 있는 사물함',
        shortTag: '수첩 단서',
        x: 27,
        y: 40,
        type: 'clue',
        atmosphereText: '204번 사물함 문이 반쯤 열려 있다. 안쪽에는 학생회 안전 수첩이 끼워져 있다.',
        clueTitle: '사이버 폭력 대처 & 법률 수첩',
        clueBody: [
          '• 사이버 명예훼손: 온라인에 남을 비방할 목적으로 글을 올리면 [사실]을 적었더라도 처벌받는다.',
          '• 2차 가해 금지: 동의 없이 찍은 굴욕 사진에 웃거나(ㅋㅋㅋ) 다른 방에 퍼 나르는 행위도 가해가 된다.',
          '• 긴급 신고 및 상담 번호: 117 (학교폭력·사이버 폭력 24시간 신고센터)',
          '※ 비상구 암호 조합: [긴급 신고 번호 3자리] + [단톡방 증거 코드 1자리]',
        ],
        clueReward: {
          id: 'clue-ch2-note',
          title: '사이버 폭력 신고 번호: 117',
          summary: '법적 책임과 2차 가해 주의. 암호 앞 세 자리는 신고 번호 [117].',
          codeFragment: '117',
          pillar: '사이버 폭력 대응',
        },
      },
      {
        id: 'ch2-phone',
        label: '바닥의 스마트폰',
        shortTag: '단톡방 대응',
        x: 50,
        y: 84,
        type: 'puzzle',
        atmosphereText: '금 간 액정 위로 반 단톡방 대화가 실시간으로 올라온다. 누군가 친구 서준이의 어색한 사진을 올리고 조롱하기 시작했다.',
        puzzleTitle: '단톡방 사이버 폭력 목격 시 올바른 행동',
        puzzlePrompt: '단톡방에서 친구를 괴롭히는 상황과 마주쳤을 때, 가장 안전하고 책임감 있는 대응은 무엇일까요?',
        puzzleContextItems: [
          {
            badge: '단톡방 화면',
            headline: '"야 이 사진 좀 봐 ㅋㅋㅋ 완전 웃기지 않냐? 다른 반 애들한테도 보내자"',
            meta: '참여자 24명 · 오후 11:48 · 피해 학생이 방에서 나간 상태',
            body: '몇몇 친구들은 동조하며 웃고 있고, 나머지 친구들은 읽고도 아무 말 없이 지켜보고 있다.',
          },
        ],
        options: [
          {
            id: 'phone-a',
            label: '나만 안 하면 되니까 조용히 방을 나가거나 아무 말도 하지 않는다.',
            isCorrect: false,
            feedback: '방관은 가해자에게 "계속해도 괜찮다"는 잘못된 신호를 줍니다. 피해를 멈추기 위한 안전한 행동이 필요합니다.',
          },
          {
            id: 'phone-b',
            label: '대화 내용·작성 시간·계정이 나오게 캡처해 증거를 모으고, 어른이나 117에 알리며 친구를 돕는다.',
            isCorrect: true,
            feedback: '정확합니다! 증거 캡처(내용+날짜·시간+계정) 후 신뢰할 수 있는 보호자·선생님·117에 도움을 요청하는 것이 최선입니다.',
          },
          {
            id: 'phone-c',
            label: '가해자와 똑같이 심한 욕설을 단톡방에 도배해 맞대응한다.',
            isCorrect: false,
            feedback: '맞대응 욕설은 또 다른 사이버 모욕죄나 쌍방 분쟁으로 번질 수 있어 안전하지 않습니다.',
          },
        ],
        clueReward: {
          id: 'clue-ch2-phone',
          title: '증거 확보 코드: 9',
          summary: '대화 내용·시간·계정을 모두 포함해 안전하게 증거 확보 완료. 마지막 자리 [9].',
          codeFragment: '9',
          pillar: '사이버 폭력 대응',
        },
      },
      {
        id: 'ch2-alarm',
        label: '벽면 비상 경고판',
        shortTag: '디지털 발자국',
        x: 68,
        y: 48,
        type: 'puzzle',
        atmosphereText: '비상벨 옆 벽면에 붉은 잉크로 "한 번 남긴 발자국은 사라지지 않는다"라고 적혀 있다.',
        puzzleTitle: '디지털 발자국의 특성 이해하기',
        puzzlePrompt: '온라인에 올린 글이나 사진, 댓글을 "나중에 지우면 그만"이라고 생각하면 위험한 이유는 무엇일까요?',
        options: [
          {
            id: 'foot-a',
            label: '누군가 이미 화면 캡처나 저장을 했거나 서버 검색 기록으로 남아 지우기 어렵기 때문이다.',
            isCorrect: true,
            feedback: '정답입니다! 디지털 공간에 남긴 정보(디지털 발자국)는 복제·확산이 빨라 완전한 삭제가 어렵습니다.',
          },
          {
            id: 'foot-b',
            label: '내가 삭제 버튼을 누르면 다른 사람 휴대폰에 저장된 사진도 자동으로 사라지기 때문이다.',
            isCorrect: false,
            feedback: '오해입니다! 이미 타인이 저장·공유한 파일은 원작자가 삭제해도 사라지지 않습니다.',
          },
          {
            id: 'foot-c',
            label: '일주일이 지나면 인터넷의 모든 댓글 기록은 자동으로 초기화되기 때문이다.',
            isCorrect: false,
            feedback: '인터넷 기록은 자동으로 사라지지 않으며 오래 남아 미래의 나에게 영향을 줄 수 있습니다.',
          },
        ],
        clueReward: {
          id: 'clue-ch2-footprint',
          title: '디지털 발자국 검증 완료',
          summary: '온라인 기록의 영구성을 이해하고 신중한 업로드 습관을 확인했습니다.',
          pillar: '사이버 폭력 대응',
        },
      },
      {
        id: 'ch2-door',
        label: '비상구 계단문',
        shortTag: '탈출 잠금',
        x: 83,
        y: 52,
        type: 'keypad',
        atmosphereText: '붉은 비상구 표지판 아래 철문이 자물쇠로 막혀 있다. 암호 4자리를 입력해야 위층으로 갈 수 있다.',
        keypadTitle: '비상구 계단문 잠금장치',
        keypadHint: '단서: [학교폭력·사이버 폭력 신고번호 3자리] + [단톡방 증거 코드 1자리]',
        keypadAnswer: '1179',
        keypadSuccessText: '비상구 잠금이 해제되었다! 계단을 따라 3학년 컴퓨터실 앞으로 진입합니다.',
      },
    ],
  },
  {
    id: 'ch3-lab',
    chapterNumber: 3,
    title: '제3구역 · 거울 속의 가짜 얼굴',
    location: '3학년 컴퓨터실',
    topic: 'AI 딥페이크 · 개인정보 · 저작권 CCL',
    introStory:
      '컴퓨터실에 들어서자 서버 팬이 윙윙거리며 돌아간다. 누군가 학생들의 사진과 개인정보를 노리고 함정을 파 놓았다. 보안, AI 윤리, 저작권 3가지 관문을 모두 통과해야 문이 열린다.',
    objectiveSummary: '교사용 PC, 그래픽 태블릿, 칠판 CCL 도표를 조사해 4자리 보안 토큰을 완성하세요.',
    imageUrl: `${ASSET_BASE}src/assets/images/room3_computer_lab_1795511092532.jpg`,
    imageAlt: '교사용 모니터와 태블릿, 칠판, 서버 랙이 보이는 어두운 중학교 컴퓨터실',
    hints: [
      'PC(피싱 예방: 2단계 인증 -> 2), 태블릿(딥페이크 금지 -> 4), 칠판(저작권 CCL -> 07)에서 각각 숫자를 얻으세요.',
      '세 관문에서 얻은 숫자들을 차례로 조합해 2407을 서버 보안문에 입력하세요.',
    ],
    takeawayPoints: [
      '수상한 URL과 http 비보안 로그인 창(피싱)을 피하고, 사이트별 다른 비밀번호 + 2단계 인증을 사용한다.',
      '동의 없이 타인의 얼굴로 AI 딥페이크를 제작·유포하는 것은 심각한 인권 침해이자 범죄다.',
      '창작물 활용 시 저작권 이용허락표시(CCL: BY, NC, ND, SA)를 반드시 확인한다.',
    ],
    hotspots: [
      {
        id: 'ch3-pc',
        label: '교사용 PC 모니터',
        shortTag: '피싱 보안',
        x: 37,
        y: 54,
        type: 'puzzle',
        atmosphereText: '무료 교내 Wi-Fi에 연결되자마자 "학급 이벤트 당첨! 학교 아이디로 로그인하세요"라는 창이 떠올랐다.',
        puzzleTitle: '피싱 사이트 구별 & 계정 보안',
        puzzlePrompt: '화면에 뜬 수상한 로그인 창과 비밀번호 관리법 중 가장 안전하고 올바른 대처는 무엇일까요?',
        puzzleContextItems: [
          {
            badge: '감지된 URL',
            headline: 'http://sch00l-prize-login.xyz/auth',
            meta: '보안 연결(HTTPS) 없음 · 학교 공식 주소 철자(o→0) 교묘히 변조',
            body: '지금 로그인하면 문화상품권을 즉시 지급한다며 비밀번호와 주민등록번호 입력을 요구하고 있다.',
          },
        ],
        options: [
          {
            id: 'pc-a',
            label: '학교 공지와 비슷하게 생겼으니 급하게 아이디와 비밀번호를 입력한다.',
            isCorrect: false,
            feedback: '피싱 사이트 함정! 철자를 살짝 바꾼 가짜 주소(sch00l)에 개인정보를 입력하면 계정을 탈취당합니다.',
          },
          {
            id: 'pc-b',
            label: '비보안(http)·변조 URL이므로 즉시 닫고, 평소 사이트마다 다른 비밀번호와 2단계 인증을 설정한다.',
            isCorrect: true,
            feedback: '완벽합니다! URL 진위 확인, 비밀번호 분산, 2단계 인증(2FA)이 가장 확실한 방어선입니다.',
          },
          {
            id: 'pc-c',
            label: '기억하기 쉽게 모든 사이트 비밀번호를 내 전화번호 뒤 8자리로 통일한다.',
            isCorrect: false,
            feedback: '유추하기 쉬운 비밀번호와 재사용은 한 곳이 뚫리면 모든 계정이 위험해지는 원인입니다.',
          },
        ],
        clueReward: {
          id: 'clue-ch3-pc',
          title: '보안 토큰 1번째: 2 (2단계 인증)',
          summary: '피싱 URL 차단 및 2단계 인증 보안 원칙 확인. 토큰 첫 자리 [2].',
          codeFragment: '2',
          pillar: 'AI·보안·저작권',
        },
      },
      {
        id: 'ch3-tablet',
        label: '태블릿과 스캐너',
        shortTag: '딥페이크 윤리',
        x: 68,
        y: 74,
        type: 'puzzle',
        atmosphereText: '책상 위 태블릿에 반 친구의 얼굴 사진을 AI 합성 앱으로 불러오려는 창이 멈춰 있다.',
        puzzleTitle: '생성형 AI와 딥페이크·초상권 윤리',
        puzzlePrompt: '동의 없이 친구의 얼굴 사진을 AI로 합성(딥페이크)해 웃긴 영상이나 허위 이미지를 만들어 공유하려 할 때, 옳은 판단은?',
        options: [
          {
            id: 'tab-a',
            label: '친한 친구끼리 장난이고 돈을 버는 게 아니므로 허락 없이 만들어도 괜찮다.',
            isCorrect: false,
            feedback: '큰 착각입니다. 장난이라도 동의 없는 얼굴 합성·유포는 심각한 초상권 침해와 사이버 폭력에 해당합니다.',
          },
          {
            id: 'tab-b',
            label: 'SNS에 공개된 사진이면 누구나 AI 학습이나 합성에 마음대로 사용해도 법적으로 문제없다.',
            isCorrect: false,
            feedback: '공개된 사진이라도 타인의 얼굴(초상권)을 동의 없이 변형·악용할 권리는 누구에게도 없습니다.',
          },
          {
            id: 'tab-c',
            label: '초상권·인격권을 침해하는 행위이며, 특히 성적 허위영상물(딥페이크)은 제작·유포·소지 모두 중범죄이므로 절대 하지 않는다.',
            isCorrect: true,
            feedback: '정답입니다! 기술은 타인에게 상처를 주거나 범죄에 쓰여서는 안 되며, AI 생성물은 윤리적 책임을 지켜 사용해야 합니다.',
          },
        ],
        clueReward: {
          id: 'clue-ch3-deepfake',
          title: '보안 토큰 2번째: 4',
          summary: '초상권 보호와 딥페이크 범죄 예방 원칙 통과. 토큰 두 번째 자리 [4].',
          codeFragment: '4',
          pillar: 'AI·보안·저작권',
        },
      },
      {
        id: 'ch3-chalkboard',
        label: '칠판의 CCL 도표',
        shortTag: '저작권 퍼즐',
        x: 24,
        y: 24,
        type: 'puzzle',
        atmosphereText: '어둠 속 칠판에 저작권 이용허락표시(CCL) 기호와 수행평가 포스터 제작 미션이 적혀 있다.',
        puzzleTitle: '수행평가 포스터에 쓸 수 있는 이미지 찾기',
        puzzlePrompt:
          '학교 동아리 홍보 포스터(비영리 목적)를 만들면서, 이미지 크기를 자르고 그 위에 안내 문구를 [수정·편집]해서 넣으려고 합니다. 다음 중 저작권을 지키며 쓸 수 있는 이미지는?',
        puzzleContextItems: [
          {
            badge: 'CCL 기호 안내',
            headline: 'BY(저작자 표시) · NC(비영리) · ND(변경 금지) · SA(동일조건 변경허락)',
            meta: '이번 미션 조건: 비영리 동아리 홍보 + 이미지 편집(수정) 필요',
            body: 'ND(변경 금지) 조건이 붙은 작품은 원본 그대로만 써야 하며 자르거나 글씨를 얹는 수정이 금지됩니다.',
          },
        ],
        options: [
          {
            id: 'ccl-a',
            label: '포털 검색에서 마음에 들어서 저장한 인기 웹툰 공식 일러스트 (출처·허락 없음)',
            isCorrect: false,
            feedback: '저작권 무단 도용입니다! 인터넷에 떠도는 이미지도 모두 저작권자의 허락이나 이용 조건이 필요합니다.',
          },
          {
            id: 'ccl-b',
            label: '[CC BY-ND] 사진 — 저작자를 표시하고 크기를 잘라 문구를 넣는다.',
            isCorrect: false,
            feedback: 'ND(변경 금지) 조건에서는 이미지를 자르거나 문구를 덧붙여 수정할 수 없습니다.',
          },
          {
            id: 'ccl-c',
            label: '[CC BY-NC] 일러스트 — 원작자 출처를 표시하고 비영리 포스터에 맞게 편집해 사용한다.',
            isCorrect: true,
            feedback: '정확합니다! BY(저작자 표시)와 NC(비영리)만 지키면 변경 금지(ND)가 없으므로 자유롭게 편집해 사용할 수 있습니다.',
          },
        ],
        clueReward: {
          id: 'clue-ch3-ccl',
          title: '보안 토큰 마지막: 07',
          summary: 'CCL 조건(BY, NC, ND) 정확히 판별 완료. 토큰 마지막 두 자리 [07].',
          codeFragment: '07',
          pillar: 'AI·보안·저작권',
        },
      },
      {
        id: 'ch3-door',
        label: '서버 보안 출입문',
        shortTag: '보안 해제',
        x: 75,
        y: 39,
        type: 'keypad',
        atmosphereText: '서버실 옆 비상 출구문이 4자리 보안 토큰 입력을 기다리고 있다.',
        keypadTitle: '컴퓨터실 보안 인증 콘솔',
        keypadHint: '단서: PC 보안(1자리) + 태블릿 AI윤리(1자리) + 칠판 저작권(2자리)',
        keypadAnswer: '2407',
        keypadSuccessText: '보안 토큰이 일치했습니다! 이제 학교 밖으로 나가는 마지막 교문 경비실만 남았습니다.',
      },
    ],
  },
  {
    id: 'ch4-gate',
    chapterNumber: 4,
    title: '제4구역 · 자정의 디지털 시민성',
    location: '교문 앞 경비실',
    topic: '표현의 자유·혐오 예방과 디지털 웰빙',
    introStory:
      '안개 낀 교문 앞 경비실에 도착했다. 자물쇠가 채워진 철문 너머로 바깥 도로가 보인다. 마지막 2개의 디지털 시민성 테스트를 통과하고 원격 제어 콘솔을 열어 완전히 탈출하자.',
    objectiveSummary: 'CCTV 모니터와 잠긴 철문 밖 유혹을 조사해 최종 탈출 암호 4자리를 입력하세요.',
    imageUrl: `${ASSET_BASE}src/assets/images/room4_school_gate_1795511096060.jpg`,
    imageAlt: '안개 낀 밤 잠긴 학교 철문을 비추는 경비실 내부와 원격 키패드 콘솔',
    hints: [
      'CCTV 모니터에서 표현의 자유 문제를 풀면 앞 두 자리(12)를, 철문 밖 디지털 웰빙 문제를 풀면 뒤 두 자리(00)를 얻습니다.',
      '원격 제어 콘솔에 자정의 끝을 의미하는 1200을 입력해 교문을 여세요.',
    ],
    takeawayPoints: [
      '표현의 자유는 타인의 인권을 존중하고 혐오·차별·명예훼손을 하지 않는 책임과 함께한다.',
      '스스로 스마트폰 사용 시간을 조절하고 오프라인 휴식 시간을 지키는 디지털 웰빙을 실천한다.',
    ],
    hotspots: [
      {
        id: 'ch4-cctv',
        label: '경비실 CCTV 모니터',
        shortTag: '시민 의식',
        x: 77,
        y: 70,
        type: 'puzzle',
        atmosphereText: '모니터에 한 이용자가 악성 댓글을 달면서 "이것도 내 표현의 자유야!"라고 외치는 영상이 재생된다.',
        puzzleTitle: '표현의 자유와 책임의 경계',
        puzzlePrompt: '온라인에서 내 의견을 자유롭게 말할 때 반드시 지켜야 할 디지털 시민의 원칙으로 옳은 것은?',
        options: [
          {
            id: 'cctv-a',
            label: '익명 게시판에서는 어떤 비하 표현이나 욕설을 써도 표현의 자유로 보호된다.',
            isCorrect: false,
            feedback: '틀렸습니다. 익명성 뒤에서도 타인의 명예나 인권을 침해하는 모욕·혐오 표현은 정당화될 수 없습니다.',
          },
          {
            id: 'cctv-b',
            label: '내 의견이 존중받길 바라는 만큼, 상대방의 인권을 침해하거나 혐오·폭력을 선동하지 않는 선을 지킨다.',
            isCorrect: true,
            feedback: '훌륭합니다! 건강한 디지털 시민 사회는 자유와 타인에 대한 존중·책임이 균형을 이룰 때 만들어집니다.',
          },
          {
            id: 'cctv-c',
            label: '나와 생각이 다른 사람에게는 거친 말을 써도 토론 과정이므로 괜찮다.',
            isCorrect: false,
            feedback: '비판과 비난은 다릅니다. 논리적 의견 교환과 상대를 깎아내리는 혐오·인신공격은 엄연히 구분해야 합니다.',
          },
        ],
        clueReward: {
          id: 'clue-ch4-speech',
          title: '최종 코드 앞 두 자리: 12',
          summary: '자유와 존중의 디지털 시민 원칙 확인. 최종 코드 앞자리 [12].',
          codeFragment: '12',
          pillar: '디지털 시민 의식',
        },
      },
      {
        id: 'ch4-gate-view',
        label: '안개 속 철제 교문',
        shortTag: '디지털 웰빙',
        x: 50,
        y: 42,
        type: 'puzzle',
        atmosphereText: '교문 너머 어둠 속에서 끝없이 이어지는 숏폼 영상 알림 빛이 손짓하며 발걸음을 붙잡는다.',
        puzzleTitle: '알고리즘 과몰입과 디지털 웰빙',
        puzzlePrompt: '새벽까지 스마트폰 숏폼과 게임에서 벗어나지 못하는 습관을 개선하고, 건강한 디지털 웰빙을 실천하는 가장 좋은 방법은?',
        options: [
          {
            id: 'well-a',
            label: '하루 사용 시간 목표와 앱 타이머를 정하고, 잠들기 1시간 전에는 기기를 멀리 두는 디지털 디톡스를 실천한다.',
            isCorrect: true,
            feedback: '정답입니다! 기술의 주인은 알고리즘이 아니라 바로 나 자신입니다. 스스로 멈추는 힘이 진짜 디지털 리터러시입니다.',
          },
          {
            id: 'well-b',
            label: '잠이 올 때까지 계속 영상을 보다가 배터리가 0%가 되면 자연스럽게 잔다.',
            isCorrect: false,
            feedback: '수면 부족과 스마트폰 과의존으로 이어져 일상생활과 집중력에 큰 악영향을 줍니다.',
          },
          {
            id: 'well-c',
            label: '친구가 보낸 메시지에 새벽이라도 즉시 답장해야 하므로 알림을 최대로 켜 둔다.',
            isCorrect: false,
            feedback: '밤늦은 시간에는 방해 금지 모드를 활용해 몸과 마음이 쉴 수 있는 경계를 세우는 것이 건강합니다.',
          },
        ],
        clueReward: {
          id: 'clue-ch4-wellbeing',
          title: '최종 코드 뒤 두 자리: 00',
          summary: '자정(12:00)을 넘어 건강한 내일로 나아가는 디지털 웰빙 완료. 뒷자리 [00].',
          codeFragment: '00',
          pillar: '디지털 시민 의식',
        },
      },
      {
        id: 'ch4-console',
        label: '교문 원격 제어 콘솔',
        shortTag: '최종 탈출',
        x: 47,
        y: 75,
        type: 'keypad',
        atmosphereText: '붉은 LED 버튼이 깜빡이는 교문 개방 콘솔이다. 마지막 4자리 암호를 입력하면 철문이 열린다.',
        keypadTitle: '교문 최종 개방 콘솔',
        keypadHint: '단서: CCTV 시민 의식(12) + 교문 디지털 웰빙(00)',
        keypadAnswer: '1200',
        keypadSuccessText: '삐빅— 육중한 철문이 천천히 열리며 새벽 공기가 밀려 들어온다. 모든 디지털 함정을 돌파했습니다!',
      },
    ],
  },
];
