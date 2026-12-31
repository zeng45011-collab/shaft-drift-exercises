/* 第4章 斜井设计与施工（书 P.87–107，习题 P.106–107，共 6 题） */
window.JX_CHAPTERS.push({
  id: 'ch04',
  number: '04',
  title: '斜井设计与施工',
  pageRange: 'P.87–107',
  exercisePage: 'P.106–107',
  questions: [
    {
      id: '4-1',
      question: '与平硐相比，斜井开挖有哪些特点？',
      source: '第4章 引言 · P.87–88',
      hasFormula: false,
      isDerived: false,
      textbookAnswer: `
        <p>斜井开挖介于平巷和竖井之间（倾角 $&lt;10^\\circ$ 视为平巷开挖，倾角 $&gt;45^\\circ$ 同竖井开挖）。与平硐相比，斜井开挖有以下 <strong>9 个特点</strong>：</p>
        <ol>
          <li>对围岩的<strong>扰动范围比同断面的平巷大</strong>；倾角不同，对围岩稳定性的影响也不同，一般围岩稳定性随倾角增大而提高。</li>
          <li><strong>钻孔作业条件较差</strong>，对钻孔方向要求高，必须保证坡度准确。</li>
          <li><strong>装岩条件差</strong>，适用于斜井的装岩机械种类较少，装岩占用的劳动强度较大（占掘进循环时间约 $60\\%\\sim 70\\%$，P.99）。</li>
          <li><strong>通风、排水因开挖方向不同而异</strong>：由下向上倾斜开挖时，<strong>通风较为困难</strong>；由上向下倾斜开挖时，<strong>排水困难</strong>。</li>
          <li>为保证斜井准确成形和贯通，对<strong>测量工作要求高</strong>。</li>
          <li>凿岩爆破工作类似于平巷，但<strong>所需炮孔数和药量比平巷多</strong>，特别是靠底板边的炮孔所需药量更多。</li>
          <li><strong>底孔有时被水淹没</strong>，必须进行防水处理或使用抗水炸药。</li>
          <li>为防止斜井底板偏高，要求<strong>底孔倾角较斜井底板坡度大 $2^\\circ\\sim 5^\\circ$</strong>，深度较其他孔<strong>深 $10\\sim 20\\,\\text{cm}$</strong>，一般底孔间距不大于 <strong>$30\\sim 40\\,\\text{cm}$</strong>。</li>
          <li>运岩一般使用提升机提升矿车或箕斗；为防止提升时发生跑车事故，<strong>井口应设置防跑车安全设施</strong>。</li>
        </ol>
      `,
      plainExplanation: `
        <p>在平地上挖地道（平硐）很简单，但<strong>斜着往地底挖楼梯（斜井）</strong>就会冒出一堆麻烦：</p>
        <ul>
          <li><strong>受力更娇气、测量要精准</strong>：斜着切地层，围岩扰动更大，偏一度挖到下面可能就对不上中段口。</li>
          <li><strong>打眼铲渣更费劲</strong>：站都站不稳，机器种类少，铲石头得往坡上拽（占 60%～70% 时间）；而且炮孔和炸药都得加量，尤其是贴着底板那排孔要<strong>扎深 10～20 cm、多压 2°～5°、间隔 ≤ 30～40 cm</strong>，不然底板越挖越高、轨道铺不平。</li>
          <li><strong>水往低处流、热气往高处跑</strong>：从上往下挖容易<strong>淹水</strong>（底孔必须用防水药）；从下往上挖容易<strong>闷烟缺氧</strong>（通风难）。</li>
          <li><strong>随时怕溜车</strong>：提升机拉着车爬坡，万一断绳/忘挂钩就成“炮弹”，所以必须设防跑车装置。</li>
        </ul>
      `,
      examAnswer: `
        <ol>
          <li>对围岩扰动范围比同断面平巷大，稳定性一般随倾角增大而提高；</li>
          <li>钻孔条件较差，对钻孔方向及坡度准确性要求高；</li>
          <li>装岩条件差、适用机械少、劳动强度大；</li>
          <li>由下向上开挖<strong>通风困难</strong>，由上向下开挖<strong>排水困难</strong>；</li>
          <li>准确成形与贯通对<strong>测量工作要求高</strong>；</li>
          <li>炮孔数和炸药量比平巷多（尤以底孔为甚）；</li>
          <li>底孔易被水淹，须做防水处理或使用<strong>抗水炸药</strong>；</li>
          <li>防底板偏高：底孔倾角比底板坡度大 <strong>$2^\\circ\\sim 5^\\circ$</strong>，深度深 <strong>$10\\sim 20\\,\\text{cm}$</strong>，间距 $\\le 30\\sim 40\\,\\text{cm}$；</li>
          <li>采用提升机提升，必须设置<strong>防跑车安全设施</strong>。</li>
        </ol>
      `
    },
    {
      id: '4-2',
      question: '依据提升方式的不同，斜井可分为哪三种类型？',
      source: '第4章 引言 · P.87（表 4-1）',
      hasFormula: false,
      isDerived: false,
      textbookAnswer: `
        <p>斜井按提升容器（提升方式）可分为以下三种类型（表 4-1）：</p>
        <table>
          <thead>
            <tr><th>斜井类型</th><th>适用井筒倾角</th><th>补充说明</th></tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>串车提升斜井</strong></td>
              <td>一般取 $15^\\circ\\sim 20^\\circ$，最大不超过 $25^\\circ$</td>
              <td>轨道、人行道、管路和水沟相对位置有 4 种布置方式（4.1.1 节）。</td>
            </tr>
            <tr>
              <td><strong>箕斗提升斜井</strong></td>
              <td>一般取 $20^\\circ\\sim 30^\\circ$，个别情况可达到 $35^\\circ$</td>
              <td>专用于出矿，通常不设管路（洒水管除外）和电缆；《安全规程》规定禁止进风。</td>
            </tr>
            <tr>
              <td><strong>带式输送机斜井</strong></td>
              <td>一般不大于 $17^\\circ$，个别情况可达到 $18^\\circ$</td>
              <td>除皮带机外还设人行道与检修道（检修道宽 $\\ge 1\\,\\text{m}$）。</td>
            </tr>
          </tbody>
        </table>
      `,
      plainExplanation: `
        <p>斜坡上拉矿石有三种工具，<strong>坡越陡能用的工具就越少</strong>：</p>
        <ul>
          <li><strong>皮带（带式输送机）</strong>：最连续高效，但坡太陡矿石会顺着皮带滚下来，所以坡度<strong>≤ 17°（极限 18°）</strong>。</li>
          <li><strong>矿车串着拉（串车）</strong>：一串小矿车用钢丝绳拉，坡度一般 <strong>15°～20°（最大 25°）</strong>。</li>
          <li><strong>大斗子拉（箕斗）</strong>：兜得深不怕洒，能爬最陡的坡，一般 <strong>20°～30°（极限 35°）</strong>。</li>
        </ul>
      `,
      examAnswer: `
        <p>依据提升方式（提升容器）不同，斜井分为三种类型：</p>
        <ol>
          <li><strong>带式输送机斜井</strong>：倾角一般 $\\le 17^\\circ$（个别达 $18^\\circ$）；</li>
          <li><strong>串车提升斜井</strong>：倾角一般 $15^\\circ\\sim 20^\\circ$（最大不超过 $25^\\circ$）；</li>
          <li><strong>箕斗提升斜井</strong>：倾角一般 $20^\\circ\\sim 30^\\circ$（个别达 $35^\\circ$）。</li>
        </ol>
      `
    },
    {
      id: '4-3',
      question: '斜井断面尺寸确定的步骤有哪些？',
      source: '第4章 4.1.4节 & 4.1.6节实例 · P.89–93',
      hasFormula: true,
      isDerived: false,
      textbookAnswer: `
        <p>教材 4.1.4 节（P.89–90）指出：斜井断面尺寸主要根据提升设备、管路和水沟的布置及通风需求确定，确定上述布置和间隙后，<strong>按平巷断面尺寸确定的方法进行计算</strong>。结合 4.1.6 节设计实例（P.91–93），完整步骤为：</p>
        <ol>
          <li><strong>选择斜井断面形状与支护形式</strong>：斜井服务年限长，多选<strong>拱形断面</strong>（如半圆拱、圆弧拱或三心拱），采用混凝土或锚喷支护。</li>
          <li><strong>确定井筒内设施布置与安全间隙</strong>（4.1.4 节）：
            <ul>
              <li>非人行道侧提升设备与支架间隙 <strong>$\\ge 300\\,\\text{mm}$</strong>（设水沟管路时相应增加）；</li>
              <li>双钩串车提升时，两设备之间间隙 <strong>$\\ge 300\\,\\text{mm}$</strong>；</li>
              <li>人行道宽度 <strong>$\\ge 1.0\\,\\text{m}$</strong>、高度 <strong>$\\ge 1.9\\,\\text{m}$</strong>，设躲避硐室（间距 $\\le 50\\,\\text{m}$，高 $\\ge 1.9\\,\\text{m}$，深宽均 $\\ge 1.0\\,\\text{m}$）；</li>
              <li>无轨斜井兼作主要人行道时，人行道有效宽 $\\ge 1.0\\,\\text{m}$、高 $\\ge 1.9\\,\\text{m}$ 且设坚固隔离设施；</li>
              <li>设人车的井筒上下人站台宽 $\\ge 1.0\\,\\text{m}$，长 $\\ge$ 一组人车总长的 $1.5\\sim 2.5$ 倍；</li>
              <li>提升设备宽度按<strong>最大宽度</strong>选取（有人的按人车宽）。</li>
            </ul>
          </li>
          <li><strong>计算斜井净宽度 $B_0$</strong>：例如单轨串车斜井 $B_0 = C + A + D$（非人行道侧间隙 + 最大设备宽 + 人行道侧宽，单位 $\\text{mm}$）。</li>
          <li><strong>确定拱形几何参数及道床参数</strong>：如半圆拱 $f_0 = R = B_0/2$；选钢轨型号及轨枕、道砟参数（$h_6, h_5$）。</li>
          <li><strong>确定墙高 $h_3$ 与净高度 $H_0$</strong>：按行人高度（$1900\\,\\text{mm}$）、管路架设等要求计算取大值。例如半圆拱按行人要求：
            $$h_3 = 1900 + h_5 - \\sqrt{R^2 - (B_0/2 - 100)^2}$$
            式中单位均为 $\\text{mm}$；$h_5$ 为底板至道砟面高度，$R$ 为拱半径。</li>
          <li><strong>计算净断面积 $S_0$、净周长 $P$ 并进行风速验算</strong>（串车斜井兼作通风井时）：$S_0 = B_0(h_2 + 0.39B_0)$，$P = 2.57B_0 + 2h_2$（半圆拱），验算 $v = Q/S_0 \\le v_{\\text{允}}$。</li>
          <li><strong>进行水沟、管缆、支护及人行道设计，计算掘进断面与材料工程量，按 1:50 绘制断面施工图</strong>。</li>
        </ol>
      `,
      plainExplanation: `
        <p>算斜井断面和第1章算平巷<strong>几乎是同一套流水线</strong>，只要记住斜井比平巷多几个“防撞安全规矩”：</p>
        <p><strong>定形状 → 摆好车/皮带/人行道/水沟位置并卡紧安全间隙（≥300 mm、人行道宽 ≥1 m 高 ≥1.9 m） → 加出净宽 $B_0$ → 定拱高和道床 → 算墙高 $h_3$ 和净高 → 算面积周长并验算风速 → 配水沟管线支护 → 算工程量画 1:50 图。</strong></p>
      `,
      examAnswer: `
        <ol>
          <li>选择断面形状（多为拱形）与支护形式；</li>
          <li>确定井筒内设施布置方式及安全间隙（设备与支架、双钩串车之间均 $\\ge 300\\,\\text{mm}$；人行道宽 $\\ge 1.0\\,\\text{m}$、高 $\\ge 1.9\\,\\text{m}$；躲避硐间距 $\\le 50\\,\\text{m}$；设人车时按最大设备宽并设站台）；</li>
          <li>计算净宽度 $B_0$（如 $B_0 = C + A + D$）；</li>
          <li>确定拱部参数（如半圆拱 $f_0=R=B_0/2$）及道床参数（$h_5, h_6$）；</li>
          <li>按行人、管缆等要求计算墙高 $h_3$ 取大值，确定净高度；</li>
          <li>计算净断面积 $S_0$、净周长 $P$，并进行风速校核（$Q/S_0 \\le v_{\\text{允}}$）；</li>
          <li>设计水沟、管缆、支护与人行道台阶/扶手，计算掘进断面及材料工程量，按 $1:50$ 绘制断面图。</li>
        </ol>
      `
    },
    {
      id: '4-4',
      question: '斜井井筒内设施包括哪几部分？',
      source: '第4章 4.2节 · P.93–96',
      hasFormula: false,
      isDerived: false,
      textbookAnswer: `
        <p>根据教材 4.2 节目录与正文，斜井井筒内设施包括以下 <strong>6 个部分</strong>：</p>
        <ol>
          <li><strong>斜井中段吊桥</strong>（4.2.1 节，P.93–95）：斜井轨道与中间中段轨道的连接设施（常用重锤启动式，由正轨、尖轨、支点连接板、枕木、大梁、重锤、钢丝绳、滑轮及定位卡等组成）。</li>
          <li><strong>水沟</strong>（4.2.2 节，P.95）：分纵向水沟（坡度同斜井倾角，一般混凝土浇灌）和横向水沟（设于含水层下方、带式输送机接头硐室下方及井下车场连接处附近，逐段截水）。</li>
          <li><strong>人行道</strong>（4.2.3 节，P.95–96）：坡度 $10^\\circ\\sim 15^\\circ$ 设人行踏步；$15^\\circ\\sim 35^\\circ$ 设踏步及扶手；$&gt;35^\\circ$ 设梯子和扶手（未设坚固隔离设施的，提升时禁止行人）。</li>
          <li><strong>躲避硐室</strong>（4.2.4 节，P.96）：间距 <strong>$\\le 50\\,\\text{m}$</strong>，高度 <strong>$\\ge 1.9\\,\\text{m}$</strong>，深度和宽度均 <strong>$\\ge 1.0\\,\\text{m}$</strong>。</li>
          <li><strong>管路和电缆</strong>（4.2.5 节，P.96）：通常敷设在副斜井井筒内，要求与平巷相同（倾角小、长度大时也可采用垂直钻孔下送）。</li>
          <li><strong>轨道（防滑固定设施）</strong>（4.2.6 节，P.96）：倾角大于 $10^\\circ$ 时必须采取防滑措施（每隔 $30\\sim 50\\,\\text{m}$ 设混凝土防滑底梁或固定装置固定轨道）。</li>
        </ol>
      `,
      plainExplanation: `
        <p>一条斜井不能只是光秃秃的斜洞，里面必须塞进 6 样“标配设施”：</p>
        <ul>
          <li><strong>连各层楼的桥</strong>：中段吊桥（车要下中段就放下，不进中段就用重锤吊起来）。</li>
          <li><strong>排水的沟</strong>：纵向水沟 + 横向截水沟。</li>
          <li><strong>人走的路</strong>：踏步/扶手/梯子（看坡度大小配）。</li>
          <li><strong>避车的小洞</strong>：躲避硐室（≤ 50 m 一个，高 ≥ 1.9 m、宽深 ≥ 1.0 m）。</li>
          <li><strong>水电气线</strong>：管路和电缆（放副斜井更安全）。</li>
          <li><strong>防溜的轨</strong>：轨道（超过 10° 就要用混凝土底梁把铁轨钉牢防下滑）。</li>
        </ul>
      `,
      examAnswer: `
        <p>斜井井筒内设施主要包括以下 <strong>6 部分</strong>：</p>
        <ol>
          <li><strong>斜井中段吊桥</strong>（沟通斜井轨道与中段轨道）；</li>
          <li><strong>水沟</strong>（纵向水沟与横向截水沟）；</li>
          <li><strong>人行道</strong>（按坡度设踏步、扶手或梯子）；</li>
          <li><strong>躲避硐室</strong>（间距 $\\le 50\\,\\text{m}$，高 $\\ge 1.9\\,\\text{m}$，深宽均 $\\ge 1.0\\,\\text{m}$）；</li>
          <li><strong>管路和电缆</strong>（通常设于副斜井内）；</li>
          <li><strong>轨道及防滑设施</strong>（倾角 $&gt;10^\\circ$ 时须设防滑底梁等固定措施）。</li>
        </ol>
      `
    },
    {
      id: '4-5',
      question: '斜井中有哪几种防跑车措施？请简述。',
      source: '第4章 4.3.2.4节 · P.102–103',
      hasFormula: false,
      isDerived: false,
      textbookAnswer: `
        <p>斜井提升应设常闭式防跑车装置，各水平车场设阻车器或阻车栏。防跑车措施分为<strong>井口预防跑车</strong>和<strong>井内阻挡已跑车</strong>两大类：</p>
        <ol>
          <li><strong>井口预防跑车安全措施（防发生）</strong>：
            <ul>
              <li><strong>防止断绳跑车</strong>：严格按规定使用钢丝绳，经常上油防锈，地滚安设齐全，建立定期检查制度（防止磨损、锈蚀疲劳和冲击断裂）；</li>
              <li><strong>防止脱钩跑车</strong>：使用符合要求的插销，提高铺轨质量，采用绳套连接；</li>
              <li><strong>防止误操作/未挂钩跑车</strong>：井口设<strong>逆止阻车器</strong>（图 4-16，矿车只能单向上提，踩踏板才可下行）或安全挡车帘等，井口设与卷扬机联动的阻车器。</li>
            </ul>
          </li>
          <li><strong>井内阻挡已跑车的安全措施（防扩大）</strong>：井颈及掘进工作面上方应分别设保险杠并由专人（信号工）看管（工作面上方保险杠随推进前移）。常用装置有：
            <ul>
              <li><strong>钢丝绳挡车帘</strong>（图 4-17）：设于工作面上方 $20\\sim 40\\,\\text{m}$ 处，用钢管作立柱、钢丝绳与 $\\phi 25\\,\\text{mm}$ 圆钢编帘；手拉上提放行，放松下落挡车；</li>
              <li><strong>悬吊式自动挡车器</strong>（图 4-18）：常设于斜井井筒中部；正常运行时矿车轻碰摆杆不触发横杆，一旦脱钩跑车猛烈撞击摆杆，触发横杆打开使挡车钢轨一端迅速落下截住跑车。</li>
            </ul>
          </li>
        </ol>
        <p>平时须经常检修、维护并定期试验各类挡车器是否有效。</p>
      `,
      plainExplanation: `
        <p>斜井防跑车就是<strong>“两道防线”——先不让车跑，万一跑了再拦死</strong>：</p>
        <ul>
          <li><strong>第一道（井口预防）</strong>：管好<strong>绳</strong>（上油检查防断）、管好<strong>钩和轨</strong>（好插销+绳套+好铁轨防脱钩）、管好<strong>井口闸</strong>（<strong>逆止阻车器</strong>像单向棘轮，拉上去行，放下去必须踩踏板才放行，防挂钩工走神）。</li>
          <li><strong>第二道（井内拦截）</strong>：万一车还是窜下去了，坡上有两张“救命网”——工作面上方 20～40 m 挂着<strong>钢丝绳挡车帘</strong>（平时放下拦车），井筒中部挂着<strong>悬吊式自动挡车器</strong>（正常慢碰不落，跑车猛撞立刻甩下钢轨死死别住）。</li>
        </ul>
      `,
      examAnswer: `
        <p>斜井防跑车措施分为<strong>井口预防</strong>和<strong>井内阻挡</strong>两类：</p>
        <ol>
          <li><strong>井口预防跑车</strong>：①严格检查保养钢丝绳（上油防锈、安地滚）防断绳；②采用合格插销、绳套连接、提高铺轨质量防脱钩；③井口设<strong>逆止阻车器</strong>（联动卷扬机）或挡车帘防未挂钩跑车。</li>
          <li><strong>井内阻挡已跑车</strong>（井颈及工作面上方设保险杠并专人看管）：①<strong>钢丝绳挡车帘</strong>（工作面上方 $20\\sim 40\\,\\text{m}$，可移动手控）；②<strong>悬吊式自动挡车器</strong>（设于井筒中部，跑车撞击摆杆触发挡车钢轨落下拦截）。</li>
        </ol>
      `
    },
    {
      id: '4-6',
      question: '斜井施工排水的主要措施有哪些？',
      source: '第4章 4.3.2.5节 · P.103–105',
      hasFormula: false,
      isDerived: false,
      textbookAnswer: `
        <p>斜井施工排水需采取<strong>综合治水措施</strong>与<strong>具体的排水方法</strong>相结合：</p>
        <ol>
          <li><strong>六字综合治水措施（堵截疏排）</strong>（P.104）：
            <ul>
              <li><strong>避</strong>：井筒位置尽量避开含水层；</li>
              <li><strong>防</strong>：井口标高高于最大洪水位 $2\\,\\text{m}$（注：4.3.1 节井颈施工 P.97 写为 $1.0\\,\\text{m}$ 以上），井口周围挖排水沟防地表水入井；靠近含水层/溶洞或有涌水预兆时先打探水钻孔探水或泄水；</li>
              <li><strong>泄</strong>：周边打大钻孔用深井泵/气升泵降水疏干，或用超前钻孔/超前小井疏干，或泄水至下部平巷；</li>
              <li><strong>堵</strong>：采用地面预注浆、工作面预注浆或壁后注浆封堵涌水；</li>
              <li><strong>截</strong>：在底板每隔 $10\\sim 15\\,\\text{m}$ 挖横向水沟截住淋帮水，引入纵向水沟排出；</li>
              <li><strong>排</strong>：按涌水量选用相应排水方式，集中涌水处砌壁预留放水管和阀门（兼作壁后注浆）。</li>
            </ul>
          </li>
          <li><strong>四种具体排水方法（P.104–105）</strong>：
            <ul>
              <li><strong>潜水泵排水</strong>：气动或电动，体积小、搬移方便、可靠，但效率低、扬程不高，常配合提升容器或卧泵使用；</li>
              <li><strong>喷射泵排水</strong>：利用另一水泵供给高压水产生负压吸水（无活动易损件，图 4-19/4-20，单吸垂高 $&lt;4\\sim 5\\,\\text{m}$，扬程垂高 $&lt;50\\,\\text{m}$）；</li>
              <li><strong>卧泵排水</strong>：涌水量超过 <strong>$20\\sim 30\\,\\text{m}^3/\\text{h}$</strong> 时，设离心水泵（台车）分段排水（工作面→临时水仓→地表）；</li>
              <li><strong>矿车（箕斗）排水</strong>：涌水量不大（小于 <strong>$5\\sim 7\\,\\text{m}^3/\\text{h}$</strong>）时，用潜水泵将水排入矿车/箕斗/吊桶随渣提至地面。</li>
            </ul>
          </li>
        </ol>
      `,
      plainExplanation: `
        <p>斜井治水就记一个<strong>“六字心法” + “按水量挑水泵”</strong>：</p>
        <ul>
          <li><strong>六字心法</strong>：能躲就<strong>避</strong>、地面筑高<strong>防</strong>洪水、提前打孔<strong>泄</strong>水、打浆把缝<strong>堵</strong>死、每隔 10～15 m 挖横沟<strong>截</strong>水，最后剩下的才靠机器往外<strong>排</strong>。</li>
          <li><strong>按水量挑工具</strong>：水量很小（<strong>&lt;5～7 m³/h</strong>）直接舀进矿车/箕斗跟着石头拉走；中等水量用小巧的<strong>潜水泵</strong>或高压水负压抽水的<strong>喷射泵</strong>；水量大（<strong>&gt;20～30 m³/h</strong>）就上大功率<strong>卧式离心泵</strong>一节节接力抽上地面。</li>
        </ul>
      `,
      examAnswer: `
        <p>斜井施工排水包括<strong>综合治水</strong>与<strong>排水方法</strong>两方面：</p>
        <ol>
          <li><strong>综合治水六字措施</strong>：<strong>避</strong>（避开含水层）、<strong>防</strong>（井口高于洪水位、设排水沟、先探水）、<strong>泄</strong>（钻孔/小井/下部平巷疏干）、<strong>堵</strong>（预注浆或壁后注浆）、<strong>截</strong>（每隔 $10\\sim 15\\,\\text{m}$ 设横向截水沟）、<strong>排</strong>（按水量选排水法并留放水管）。</li>
          <li><strong>常用排水方法</strong>：①<strong>潜水泵排水</strong>（常配合提升容器或卧泵）；②<strong>喷射泵排水</strong>（高压水产生负压吸水）；③<strong>卧泵排水</strong>（涌水量 $&gt;20\\sim 30\\,\\text{m}^3/\\text{h}$ 时分段离心泵排）；④<strong>矿车（箕斗）排水</strong>（涌水量 $&lt;5\\sim 7\\,\\text{m}^3/\\text{h}$ 时随渣提升）。</li>
        </ol>
      `
    }
  ]
});
