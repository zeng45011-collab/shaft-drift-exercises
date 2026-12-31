/* 第2章 巷道交岔点设计与施工（书 P.45–56，习题 P.56，共 4 题） */
window.JX_CHAPTERS.push({
  id: 'ch02',
  number: '02',
  title: '巷道交岔点设计与施工',
  pageRange: 'P.45–56',
  exercisePage: 'P.56',
  questions: [
    {
      id: '2-1',
      question: '简述巷道交岔点定义及其类型。',
      source: '第2章 引言及 2.1节 · P.45–46',
      hasFormula: false,
      isDerived: false,
      textbookAnswer: `
        <p><strong>定义</strong>（P.45）：井下巷道<strong>相交或分岔部分</strong>，称为巷道交岔点。</p>
        <p><strong>分类</strong>：</p>
        <ol>
          <li><strong>按相交巷道空间位置分</strong>（P.45）：
            <ul>
              <li><strong>平巷（面）交岔点</strong>：两条水平巷道相交地点；</li>
              <li><strong>斜巷（面）交岔点</strong>：倾斜巷道（斜井、斜坡道等）与水平巷道相交地点；</li>
              <li><strong>立面交岔点</strong>：应用于斜井吊桥车场；</li>
              <li><strong>立体交岔点</strong>：用于行人以及采区巷道。</li>
            </ul>
          </li>
          <li><strong>按支护方式分</strong>（P.45）：
            <ul>
              <li><strong>砌碹交岔点</strong>（混凝土砌筑支护）；</li>
              <li><strong>锚喷支护交岔点</strong>（锚杆、喷射混凝土支护）；</li>
              <li><strong>简易交岔点</strong>（棚式支护或料石墙配型钢梁支护，多用于围岩条件好、服务年限短的采区巷道或小型矿井）。</li>
            </ul>
          </li>
          <li><strong>按结构形式分</strong>（2.1 节，P.45–46）：
            <ul>
              <li><strong>穿尖交岔点</strong>：一般用于围岩坚固稳定、跨度小的巷道（最大宽度 $\\le 5\\,\\text{m}$，巷道转角 $> 45^\\circ$），两巷道自然相交，断面不渐变，拱高低、长度短、工程量少、通风阻力小，但拱部承载能力较柱墙式小；</li>
              <li><strong>柱墙式交岔点（牛鼻子交岔点）</strong>：应用广泛，适用于各类岩层和各种规模巷道（特别是井下车场和主要运输巷道），分岔处断面逐渐扩大，最大断面处常砌筑碹垛加强支护。</li>
            </ul>
          </li>
        </ol>
      `,
      plainExplanation: `
        <p>巷道交岔点就是<strong>地下巷道的“路口/岔道口”</strong>。分类按 3 个角度看：</p>
        <ul>
          <li><strong>怎么交汇（空间）</strong>：平路口（平面）、斜坡接平路（斜面）、立交桥式（立面/立体）。</li>
          <li><strong>用啥撑着（支护）</strong>：混凝土浇壳（砌碹）、打钉喷浆（锚喷）、木头/钢梁简易搭架（简易）。</li>
          <li><strong>长啥样（结构，最常考）</strong>：<strong>穿尖式</strong>是两条路直接怼一块穿过去，省钱省事但不扛压，只在硬石头小巷子用；<strong>柱墙式（牛鼻子）</strong>是把岔口做成渐渐变宽的喇叭口，中间再砌个敦实的“鼻梁柱”（碹垛）顶着，啥大巷子都扛得住。</li>
        </ul>
      `,
      examAnswer: `
        <p><strong>定义</strong>：井下巷道相交或分岔部分称为巷道交岔点。</p>
        <p><strong>主要类型</strong>：</p>
        <ol>
          <li><strong>按结构形式</strong>：①<strong>穿尖交岔点</strong>（围岩坚固稳定、宽度 $\\le 5\\,\\text{m}$、转角 $> 45^\\circ$，自然相交不渐变，承载力较小）；②<strong>柱墙式（牛鼻子）交岔点</strong>（适用广，断面渐变扩大，最大断面处设碹垛）。</li>
          <li><strong>按空间位置</strong>：平巷（面）、斜巷（面）、立面及立体交岔点。</li>
          <li><strong>按支护方式</strong>：砌碹、锚喷支护和简易交岔点（棚式或料石墙配型钢梁）。</li>
        </ol>
      `
    },
    {
      id: '2-2',
      question: '柱墙式交岔点的类型有哪些？',
      source: '第2章 2.1.2节 · P.46',
      hasFormula: false,
      isDerived: false,
      textbookAnswer: `
        <p>柱墙式交岔点（又称牛鼻子交岔点）按照交岔点内<strong>线路数目、运输方向及选用道岔类型</strong>不同，可归纳为<strong>三类六种</strong>（图 2-3）：</p>
        <ol>
          <li><strong>单开交岔点</strong>（图 2-3(a)）：包括<strong>单线单开</strong>和<strong>双线单开</strong>交岔点；</li>
          <li><strong>对称交岔点</strong>（图 2-3(b)）：包括<strong>单线对称</strong>和<strong>双线对称</strong>交岔点；</li>
          <li><strong>分支交岔点</strong>（图 2-3(c)）：包括<strong>单侧分支</strong>和<strong>双侧分支</strong>交岔点。</li>
        </ol>
        <p><strong>共同点</strong>：从分岔起，断面逐渐扩大，在最大断面（两分岔巷道中间）常常要砌筑碹垛以增强支护能力。</p>
        <p><strong>不同点</strong>：单开交岔点和对称交岔点的轨道线路<strong>用道岔连接</strong>，而分支交岔点内侧<strong>没有道岔</strong>，因此确定平面尺寸的方法也不相同。</p>
      `,
      plainExplanation: `
        <p>把铁轨分岔想象成<strong>“三条腿的 Y 型路口”</strong>：</p>
        <ul>
          <li><strong>单开式</strong>：直行主路不动，往旁边斜着分出一条岔道（像“├”拐歪）。有单轨、双轨两种。</li>
          <li><strong>对称式</strong>：一条路从正中间对称劈成左右两股（像正统“Y”字）。也有单轨、双轨两种。</li>
          <li><strong>分支式</strong>：巷道分成两条，但<strong>岔口肚子里没有道岔</strong>（例如转角处没有铁轨切换），分单侧、双侧两种。</li>
        </ul>
        <p>记法：<strong>“单开、对称、分支”三大类，每类各分两种，合计三类六种。</strong></p>
      `,
      examAnswer: `
        <p>按线路数目、运输方向及道岔类型不同，柱墙式交岔点分为<strong>三类六种</strong>：</p>
        <ol>
          <li><strong>单开交岔点</strong>：单线单开、双线单开；</li>
          <li><strong>对称交岔点</strong>：单线对称、双线对称；</li>
          <li><strong>分支交岔点</strong>：单侧分支、双侧分支。</li>
        </ol>
        <p>（共同点：断面渐变扩大，中间常设碹垛；不同点：单开和对称内有道岔，分支内侧无道岔。）</p>
      `
    },
    {
      id: '2-3',
      question: '简述单线单开交岔点几何计算步骤。',
      source: '第2章 2.2.1.1节 · P.47–48（式 2-1～2-12）',
      hasFormula: true,
      isDerived: false,
      textbookAnswer: `
        <p>计算前先绘出轨道连线图，确定<strong>已知参数</strong>：道岔分岔前水平长度 $a$、分岔后斜长 $b$、道岔连接线长度 $d$、辙岔角 $\\alpha$、巷道断面宽度 $B_1, B_2, B_3$、线路中心线距碹垛一侧边墙距离 $b_2, b_3$、弯道曲率半径 $R$（单位统一用 $\\text{mm}$ 或 $\\text{m}$，以下按教材图 2-4 以 $\\text{mm}$ 表示，碹垛面宽 $500\\,\\text{mm}$）。</p>
        <p>按顺序计算的<strong> 7 个步骤及原公式</strong>如下：</p>
        <ol>
          <li><strong>确定弯道曲线半径中心 $O$ 的位置</strong>（式 2-1）：
            $$D = (b + d)\\cos\\alpha - R\\sin\\alpha$$
            $$H = R\\cos\\alpha + (b + d)\\sin\\alpha$$
            式中：$D, H$ 为圆心 $O$ 距道岔中心的横轴、纵轴坐标长度（若 $D>0$，$O$ 点在道岔中心右侧；若 $D<0$，位于左侧）。</li>
          <li><strong>求交岔点角 $\\theta$</strong>（$OC$ 与 $OA$ 的夹角，式 2-2）：
            $$\\theta = \\arccos\\left(\\frac{H - b_2 - 500}{R + b_3}\\right)$$</li>
          <li><strong>求从碹垛面到岔心的距离 $l_1$</strong>（式 2-3）：
            $$l_1 = (R + b_3)\\sin\\theta \\pm D$$
            （注：按圆心 $O$ 在道岔中心左右侧位置取“$+$”或“$-$”，表 2-1 常规单开式写作 $(R+b_3)\\sin\\theta + D$。）</li>
          <li><strong>求交岔点最大断面宽度 $TN$、长度 $NM$ 与跨度 $TM$</strong>（式 2-4～2-6）：
            $$TN = B_2 + 500 + B_3\\cos\\theta$$
            $$NM = B_3\\sin\\theta$$
            $$TM = \\sqrt{TN^2 + NM^2}$$</li>
          <li><strong>求从碹垛面至基本轨起点的跨度（总长度）$L_1$</strong>（式 2-7）：
            $$L_1 = l_1 + a$$</li>
          <li><strong>求交岔点断面变化部分（斜墙）长度 $L_0$</strong>（式 2-8～2-9）：选定斜墙斜率 $i = TP/PQ$（固定斜率：轨距 $600\\,\\text{mm}$ 常取 $0.25$ 或 $0.30$；轨距 $900\\,\\text{mm}$ 常取 $0.20$ 或 $0.25$），则：
            $$L_0 = PQ = \\frac{TP}{i} = \\frac{TN - B_1}{i}$$
            若采用任意斜率：①以基本轨起点为斜墙起点，$L_0 = l_1 + a - NM$（式 2-11）；②以尖轨尖端为斜墙起点（$r=t$，$t$ 为道岔悬距），$L_0 = l_1 + a - NM - t$（式 2-12）。</li>
          <li><strong>求交岔点扩大断面起点 $Q$ 至基本轨起点的距离 $r$</strong>（式 2-10）：
            $$r = L_1 - NM - L_0$$</li>
        </ol>
        <p>（说明：以上各几何长度统一用 $\\text{mm}$ 或 $\\text{m}$，如用 $\\text{m}$ 则公式中 $500$ 写为 $0.5$。最终求得施工所需参数 $L_1, L_0, r, TN, TM$；若需施工碹胎尺寸，还应按 2.2.2 节每隔 $1\\,\\text{m}$ 逐断面求中间宽度 $B_n$、拱高 $f_n$ 与墙高 $h_{3n}$。）</p>
      `,
      plainExplanation: `
        <p>单线单开交岔点计算看着公式吓人，其实就是<strong>初中直角三角函数“一步步找坐标”</strong>，跟着图 2-4 顺藤摸瓜：</p>
        <ol>
          <li><strong>先钉圆规针尖 $O$</strong>：道岔弯过去接圆弧，先算出圆心相对道岔中心横着走多远 $D$、竖着走多远 $H$。</li>
          <li><strong>卡出角度 $\\theta$</strong>：利用“牛鼻子墙（500 mm）”把支巷拱面刚好切齐的位置找出来，算出夹角 $\\theta$。</li>
          <li><strong>算岔心到墙的距离 $l_1$</strong>：知道圆心和角度，用正弦一算就得。</li>
          <li><strong>算大喇叭口最大有多宽 $TN$、多长 $NM$、斜跨多大 $TM$</strong>：用勾股定理合成 $TM$，用来选支护厚度！</li>
          <li><strong>算总长 $L_1$</strong>：岔心到墙 $l_1$ 加上道岔前面尾巴 $a$。</li>
          <li><strong>决定斜墙拉多长 $L_0$</strong>：宽度差 $(TN - B_1)$ 除以坡度斜率 $i$。</li>
          <li><strong>最后倒减出起点 $r$</strong>：总长减掉 $NM$ 再减掉 $L_0$，就知道从哪开始扩挖啦！</li>
        </ol>
      `,
      examAnswer: `
        <p>已知道岔参数 $a, b, d, \\alpha$、巷道宽 $B_1, B_2, B_3$、边墙距 $b_2, b_3$ 及曲线半径 $R$（统一单位 $\\text{mm}$，牛鼻子宽 $500\\,\\text{mm}$），步骤如下：</p>
        <ol>
          <li>求圆心坐标：$D=(b+d)\\cos\\alpha-R\\sin\\alpha$，$H=R\\cos\\alpha+(b+d)\\sin\\alpha$；</li>
          <li>求交岔点角：$\\theta=\\arccos\\dfrac{H-b_2-500}{R+b_3}$；</li>
          <li>求碹垛面到岔心距：$l_1=(R+b_3)\\sin\\theta\\pm D$；</li>
          <li>求最大断面尺寸：$TN=B_2+500+B_3\\cos\\theta$，$NM=B_3\\sin\\theta$，$TM=\\sqrt{TN^2+NM^2}$；</li>
          <li>求总跨度（至基本轨起点）：$L_1=l_1+a$；</li>
          <li>求斜墙变化段长：$L_0=(TN-B_1)/i$（任意斜率时为 $l_1+a-NM$ 或减悬距 $t$）；</li>
          <li>求扩大断面起点距基本轨起点距离：$r=L_1-NM-L_0$。</li>
        </ol>
      `
    },
    {
      id: '2-4',
      question: '巷道交岔点施工方法有哪些？',
      source: '第2章 2.4.1节 · P.54–55',
      hasFormula: false,
      isDerived: false,
      textbookAnswer: `
        <p>交岔点施工应采用光面爆破、锚喷支护，条件允许时尽量一次成巷。按<strong>围岩稳定性由好到差</strong>，主要施工方法有以下四种：</p>
        <ol>
          <li><strong>全断面一次掘进法</strong>（图略，P.54）：适用于<strong>稳定和稳定性较好</strong>的岩层。全断面一次掘进，随掘随锚喷支护，一次完成。</li>
          <li><strong>分步掘进（先掘一巷再刷帮挑顶）法</strong>（P.54）：适用于<strong>中等稳定岩层或巷道断面较大</strong>时，为避免顶板一次暴露面积过大：锚喷支护时，先掘出一条巷道并锚喷边墙，其余围岩喷厚 $30\\sim 50\\,\\text{mm}$ 混凝土（必要时加打锚杆）作临时支护，再刷帮挑顶并永久锚喷；砌碹支护时，由主巷向支巷全断面掘砌，至大断面处改小断面向两支巷掘进、架棚临时支护并掘过柱墩端面 $2\\,\\text{m}$ 先支护，再向柱墩刷砌，最后封顶并砌筑柱墩端面。</li>
          <li><strong>先掘砌柱墩再刷砌扩大断面法</strong>（P.54，图 2-11）：适用于<strong>稳定性较差</strong>的岩层。分为正向掘进和反向掘进：先掘通主巷或导硐并砌好一侧边墙，小断面横向掘出岔口并掘进支巷 $2\\,\\text{m}$，先砌好<strong>柱墩及巷口 $2\\,\\text{m}$ 处的墙和拱</strong>，然后再刷砌扩大断面部分并收尾。</li>
          <li><strong>导硐施工法</strong>（P.54–55，图 2-12）：适用于<strong>稳定性差的松软岩层</strong>，不允许一次暴露面积过大。先以小断面导硐将交岔点各巷口、柱墩、边墙掘砌好，再从主巷向岔口方向挑顶砌拱；施工中<strong>暂时保留中间岩柱</strong>以缩短围岩暴露时间，待交岔点刷砌完毕后再用放小炮的方法拆除中间岩柱。</li>
        </ol>
      `,
      plainExplanation: `
        <p>挖路口的核心逻辑就一条：<strong>“岩石越结实，越敢一把挖开；岩石越酥碎，越要切小块、先垫住最怕塌的地方！”</strong></p>
        <ul>
          <li><strong>硬岩（稳）</strong>：一把挖通 + 马上打锚喷（全断面一次法）。</li>
          <li><strong>中等岩石/大断面</strong>：先挖出一条道撑好，再慢慢往旁边扩宽削顶（分步法）。</li>
          <li><strong>较差岩石</strong>：岔口最扛重的是中间“牛鼻子柱墩”，所以先把柱墩和两边门洞建结实，再把中间大肚子刷开砌墙（先砌柱墩法）。</li>
          <li><strong>松软烂岩石</strong>：拿小巷子（导硐）绕一圈先把骨架建起来，<strong>中间留个土柱子顶着天花板</strong>，全建牢了再小炮崩掉中间柱子（导硐法）。</li>
        </ul>
      `,
      examAnswer: `
        <p>按围岩稳定性由好到差，交岔点施工方法有 4 种：</p>
        <ol>
          <li><strong>全断面一次掘进法</strong>：适于稳定、稳定性较好的岩层，随掘随支、一次完成；</li>
          <li><strong>分步掘进（先掘一巷再刷帮挑顶）法</strong>：适于中等稳定岩层或较大断面，先掘一巷并作临时支护（喷砼 $30\\sim 50\\,\\text{mm}$），再刷帮挑顶支护；</li>
          <li><strong>先掘砌柱墩再刷砌扩大断面法</strong>：适于稳定性较差岩层（分正、反向掘进），先砌好柱墩及巷口 $2\\,\\text{m}$ 拱墙，再刷砌扩大部分；</li>
          <li><strong>导硐施工法</strong>：适于松软不稳定岩层，先小断面导硐掘砌各巷口、柱墩、边墙，暂留中间岩柱维护顶板，挑顶砌拱完成后再放小炮拆除岩柱。</li>
        </ol>
      `
    }
  ]
});
