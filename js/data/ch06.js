/* 第6章 天井设计与施工（书 P.127–150，习题 P.150，共 5 题） */
window.JX_CHAPTERS.push({
  id: 'ch06',
  number: '06',
  title: '天井设计与施工',
  pageRange: 'P.127–150',
  exercisePage: 'P.150',
  questions: [
    {
      id: '6-1',
      question: '简述天井的概念及其类型。',
      source: '第6章 引言 · P.127',
      hasFormula: false,
      isDerived: false,
      textbookAnswer: `
        <p><strong>概念</strong>（P.127）：天井是矿山井下<strong>联系上下两个中段的垂直或倾斜巷道</strong>，主要用于下放矿石或废石及人行、切割、通风、充填、探矿、运送材料、工具和设备等。</p>
        <p><strong>类型（按用途分类）</strong>（P.127）：</p>
        <ul>
          <li><strong>通风天井</strong>（进风或回风）；</li>
          <li><strong>人行天井</strong>（设梯子及平台供人员上下，常兼设风水管缆）；</li>
          <li><strong>充填天井</strong>（下放充填材料）；</li>
          <li><strong>切割天井</strong>（为采矿拉槽切割提供自由面）；</li>
          <li><strong>溜井</strong>（溜放矿石天井的简称）。</li>
        </ul>
        <p>有时同一个天井可兼作几种用途。按空间倾角还可分为<strong>垂直天井</strong>（断面多用圆形或矩形）和<strong>斜天井</strong>（断面多用拱形或矩形，亦有方形、梯形、圆形）。</p>
      `,
      plainExplanation: `
        <p>竖井是“直达地面的总电梯”，而<strong>天井就是矿山内部打通“上下两层楼”的内部楼梯井/滑梯井</strong>（不一定要通地面）。</p>
        <p>干什么用就叫什么名字：走风的叫<strong>通风天井</strong>，走人的叫<strong>人行天井</strong>，灌充填料的叫<strong>充填天井</strong>，爆破拉开口子的叫<strong>切割天井</strong>，专门溜矿石的叫<strong>溜井</strong>。</p>
      `,
      examAnswer: `
        <p><strong>概念</strong>：天井是矿山井下联系上下两个中段的<strong>垂直或倾斜巷道</strong>，用于下放矿/废石及人行、切割、通风、充填、探矿、运料等。</p>
        <p><strong>按用途分类</strong>：<strong>通风天井、人行天井、充填天井、切割天井、溜井</strong>（溜放矿石天井的简称）等（同一天井可兼多用）。</p>
        <p>（按倾角分为垂直天井和斜天井。）</p>
      `
    },
    {
      id: '6-2',
      question: '简述溜井类型及其特点。',
      source: '第6章 6.1.2.3节 A · P.128–129（图 6-1～6-5）',
      hasFormula: false,
      isDerived: false,
      textbookAnswer: `
        <p>溜放矿石天井简称溜井。按外形特征与溜矿设施，国内矿山常用溜井分为 <strong>5 类</strong>：</p>
        <table>
          <thead>
            <tr><th>溜井类型</th><th>优点</th><th>缺点与要求</th></tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>垂直溜井</strong><br/>（图 6-1）</td>
              <td>结构简单、不易堵塞、使用方便、开掘容易；多用于单阶段出矿的大型矿山。</td>
              <td>放矿冲击力大、矿石易粉碎、对井壁冲击磨损大；要求岩石坚硬稳固、整体性好，矿石坚硬不易粉碎。</td>
            </tr>
            <tr>
              <td><strong>倾斜溜井</strong><br/>（图 6-2）</td>
              <td>可缓和矿石滚动速度、减小对底部冲击力；不易堵塞。</td>
              <td>长度较大；矿石对底板、两帮及贮矿段顶板和两帮冲击磨损较重；要求矿石坚硬不结块，<strong>倾角应大于 $60^\\circ$</strong>。</td>
            </tr>
            <tr>
              <td><strong>垂直分枝溜井</strong><br/>（图 6-3）</td>
              <td>可以<strong>多阶段放矿</strong>。</td>
              <td>分枝处不稳固、对侧磨损严重；分枝多时难控制各阶段出矿量（易堵死另一阶段）；下阶段放矿粉尘影响各有关阶段。</td>
            </tr>
            <tr>
              <td><strong>分段控制式溜井</strong><br/>（瀑布式/接力式，图 6-4）</td>
              <td>分段控制减少落差，可<strong>减轻中下部磨损</strong>，易于控制各阶段出矿。</td>
              <td>上口处易磨损，堵塞情况比垂直溜井多，闸门多、工程量大、管理复杂。</td>
            </tr>
            <tr>
              <td><strong>阶梯式直溜井</strong><br/>（图 6-5）</td>
              <td>可<strong>避开不稳定岩层</strong>（或岩溶地段），适用于地质复杂或缓倾斜矿床。</td>
              <td>上口多、磨损和堵塞次数多，矿石需中间转运，使用较少。</td>
            </tr>
          </tbody>
        </table>
      `,
      plainExplanation: `
        <p>溜井就是<strong>“靠重力滑矿石的地下大滑梯”</strong>，5 种滑梯各有脾气：</p>
        <ul>
          <li><strong>垂直溜井</strong>：一口直桶滑到底——最简单、最不堵，但矿石砸得太狠易碎易磨壁。</li>
          <li><strong>倾斜溜井</strong>：斜滑梯（&gt;60°）——缓冲了冲击力，但贴壁滑着磨地板和侧帮。</li>
          <li><strong>垂直分枝溜井</strong>：主干上开好几个斜投料口——省井但分叉口不结实，而且容易扬灰、“抢塞”主干。</li>
          <li><strong>分段控制式</strong>：像瀑布或接力赛一截截带闸门放——落差小保护下半截，但闸门多管理累。</li>
          <li><strong>阶梯式直溜井</strong>：错开修几段直筒躲开烂岩石/溶洞——矿石得中间转一手，平时少用。</li>
        </ul>
      `,
      examAnswer: `
        <p>按外形特征与溜矿设施分为 <strong>5 类</strong>：</p>
        <ol>
          <li><strong>垂直溜井</strong>：结构简单、不易堵塞、易开掘（多用于单阶段大型矿）；但冲击力大、矿易粉碎、井壁磨损重，需矿岩坚硬稳固。</li>
          <li><strong>倾斜溜井</strong>：缓和滚动速度、减小底部冲击、不易堵塞；但底板/帮壁磨损重，要求矿石坚硬不结块、<strong>倾角 $&gt;60^\\circ$</strong>。</li>
          <li><strong>垂直分枝溜井</strong>：可多阶段放矿；但分枝处不稳、对侧磨损重、出矿难控、粉尘窜扰各阶段。</li>
          <li><strong>分段控制式溜井</strong>（瀑布式/接力式）：减落差、轻磨损、易控各阶段出矿；但上口易磨、闸门多、堵塞较多、管理复杂。</li>
          <li><strong>阶梯式直溜井</strong>：适于地质复杂（避不稳定岩/岩溶）或缓倾斜矿床；但磨损与堵塞多、需中间转运、使用较少。</li>
        </ol>
      `
    },
    {
      id: '6-3',
      question: '溜井位置选择的依据是什么？',
      source: '第6章 6.1.2.3节 B-b · P.129',
      hasFormula: false,
      isDerived: false,
      textbookAnswer: `
        <p>根据教材 6.1.2.3 节“b 溜井位置选择”（P.129）原文：</p>
        <ul>
          <li>当采用<strong>箕斗提升</strong>时，溜井放在<strong>箕斗井的一侧</strong>。</li>
          <li>当采用<strong>平硐溜井开拓方案</strong>选择溜井位置时，应注意以下 <strong>4 个问题（依据）</strong>：
            <ol>
              <li><strong>地质条件</strong>：应布置在岩层<strong>坚硬、稳固，无断层、无破碎带</strong>的位置；</li>
              <li><strong>运输条件</strong>：上、下阶段<strong>运输距离最短，且无反向运输</strong>；井下开拓工程量小，施工方便，安全可靠；</li>
              <li><strong>与矿体相对位置</strong>：一般应布置在<strong>矿体下盘围岩中</strong>，以免留保安矿柱对生产造成影响；若围岩破碎而矿体稳固，则可布置在矿体内（有时可利用采区天井放矿）；</li>
              <li><strong>通风与卫生角度</strong>：应尽量<strong>避免设计在主要运输巷道内</strong>，一则对主要运输巷道干扰少，二则可保证主运输巷道的卫生条件。</li>
            </ol>
          </li>
        </ul>
      `,
      plainExplanation: `
        <p>选溜井位置记住<strong>“稳、近、下盘、避主巷”</strong>这 4 条：</p>
        <ul>
          <li><strong>稳（地质）</strong>：挑最硬实、没断层的石头打井，不然矿石天天砸，井壁塌了就废了。</li>
          <li><strong>近（运输）</strong>：放在上下两层运输路都最近的位置，别来回绕远路（无反向运输），还能少挖巷道。</li>
          <li><strong>下盘（保矿）</strong>：放矿体下面（下盘）最安全，不压住好矿体不用留矿柱；只有周围烂成渣、矿石本身硬时才反过来挖在矿体里。</li>
          <li><strong>避主巷（通风卫生）</strong>：溜井卸矿灰尘大、车又堵，别放进主要大巷子里。如果是箕斗竖井提升，直接贴着箕斗井旁边放。</li>
        </ul>
      `,
      examAnswer: `
        <p>箕斗提升时溜井置于<strong>箕斗井一侧</strong>；平硐溜井开拓时选址依据为 4 条：</p>
        <ol>
          <li><strong>地质条件</strong>：布置在岩层坚硬、稳固，无断层和破碎带处；</li>
          <li><strong>运输条件</strong>：上、下阶段运距最短且<strong>无反向运输</strong>，工程量小、施工方便、安全可靠；</li>
          <li><strong>与矿体位置</strong>：一般布置在<strong>矿体下盘围岩中</strong>（免留保安矿柱）；围岩破碎而矿体稳固时可布置在矿体内；</li>
          <li><strong>通风与卫生</strong>：尽量<strong>避开主要运输巷道</strong>，减少干扰并保障主巷卫生条件。</li>
        </ol>
      `
    },
    {
      id: '6-4',
      question: '分别简述普通法、吊罐法、爬罐法、深孔爆破法和钻进法适用条件及其优缺点。',
      source: '第6章 6.2节（含表 6-2）· P.130–150',
      hasFormula: false,
      isDerived: false,
      textbookAnswer: `
        <p>五种天井掘进方法的适用条件及优缺点汇总如下（严格依据表 6-2 及 6.2.1～6.2.5 节原文）：</p>
        <table>
          <thead>
            <tr><th>掘进方法</th><th>适用条件</th><th>主要优点</th><th>主要缺点</th></tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>普通法</strong><br/>（6.2.1，P.131–133）</td>
              <td>不受岩石条件和倾角限制；尤其用于不适宜吊/爬罐的<strong>短天井、盲天井</strong>，软岩/裂隙发育需<strong>随掘随支</strong>的天井，倾角常变的沿脉探矿天井，以及下部带特殊形状的天井。</td>
              <td>免除繁重装岩和排水工作（自下而上，设梯子间/岩石间）；<strong>适应各类岩层和倾角</strong>，设备简单。</td>
              <td>每循环需搭拆工作台、安全棚等；<strong>速度慢（20～30 m/月）、工效低、通风差、耗木大、劳动强度大、安全事故多</strong>。</td>
            </tr>
            <tr>
              <td><strong>吊罐法</strong><br/>（6.2.2，P.131、139–140）</td>
              <td>断面 $1.5\\times 1.5\\sim 2\\times 2\\,\\text{m}$（圆/矩），倾角 <strong>$&gt;65^\\circ$（表 6-2 为 $&gt;80^\\circ$）</strong>，高度一般 <strong>$30\\sim 60\\,\\text{m}$</strong>（表为 $30\\sim 100\\,\\text{m}$）；<strong>中硬以上（$f&gt;8$）岩石</strong>；<strong>上下中段均须有通道</strong>。</td>
              <td>不搭工作台/安全棚，省料省力；中心孔可作<strong>混合通风</strong>和爆破自由面，<strong>速度快（比普通法高 5～10 倍）、工效高（高 2～5 倍）、成本低（降 10%～15%）</strong>；设备轻便灵活。</td>
              <td><strong>不适于松软破碎岩层、盲天井及倾角 $&lt;65^\\circ$ 斜天井</strong>；高天井受中心孔偏斜限制；沿脉易偏斜引起贫化损失；凿岩仍有粉尘泥浆。</td>
            </tr>
            <tr>
              <td><strong>爬罐法</strong><br/>（6.2.3，P.131、140–141）</td>
              <td>断面 $1.2\\times 1.5\\sim 2.3\\times 2.3\\,\\text{m}$ 或更大（圆/矩），倾角 <strong>$45^\\circ\\sim 90^\\circ$ 及各种弯度</strong>；高度 <strong>$50\\sim 200\\,\\text{m}$</strong>（电动/柴油爬罐可达 $1000\\,\\text{m}$）；<strong>中硬以上</strong>能固定导轨的岩石；<strong>可开凿盲天井</strong>与需支护天井。</td>
              <td><strong>适应性极强</strong>（高天井、盲天井、缓倾角及弯曲天井、需支护天井均行）；较吊罐法<strong>更安全、机械化程度高、劳动强度小、速度快</strong>。</td>
              <td><strong>设备投资大</strong>、维护检修复杂；掘进前<strong>准备工程量大</strong>；工作面<strong>通风不及吊罐法好，粉尘大</strong>。</td>
            </tr>
            <tr>
              <td><strong>深孔爆破法</strong><br/>（6.2.4，P.131、141–145）</td>
              <td>断面基本不受限（最小 $0.6\\,\\text{m}^2$，各形状），倾角 <strong>$45^\\circ\\sim 90^\\circ$</strong>（表建议 $60^\\circ$ 以上），高度目前一般 <strong>$50\\,\\text{m}$ 以内</strong>（表建议 $30\\,\\text{m}$ 以内）；<strong>各种岩石均可</strong>（含不稳定岩层），均质且裂隙水不大为佳；上下中段须有通道。</td>
              <td>突出优点是<strong>工人不进入井筒内作业，安全条件极好</strong>；所需设备少、节约木材、成本低；投资比爬罐/钻进法低；<strong>可在不稳定岩层中施工</strong>。</td>
              <td><strong>高度受钻孔偏斜限制</strong>（高天井成本升、难控偏斜）；<strong>要求深孔精度高</strong>（偏斜率 $\\le 0.5\\%$）；分段过大易造成<strong>堵孔、挤死</strong>。</td>
            </tr>
            <tr>
              <td><strong>钻进法</strong><br/>（6.2.5，P.131、146–150）</td>
              <td><strong>圆形</strong>断面，直径一般 $0.9\\sim 2.4\\,\\text{m}$（最大 $3.6\\,\\text{m}$），倾角 $0^\\circ\\sim 90^\\circ$；实践中以<strong>中硬及中硬以下岩石、直径 $&lt;2\\,\\text{m}$、深度 $60\\,\\text{m}$ 左右</strong>（表为 $30\\sim 50\\,\\text{m}$）技术经济指标最佳；上下中段须有通道。</td>
              <td><strong>全面机械化，人员不入工作面</strong>，安全、劳动强度小；<strong>井壁光滑不超挖、稳定、通风阻力小</strong>；掘进速度快、工效高。</td>
              <td><strong>设备投资大、刀具和维修费用高、辅助工程量大、设备运转率不高</strong>，使用范围受限。</td>
            </tr>
          </tbody>
        </table>
        <p style="font-size:12.5px;color:var(--text-muted)">（注：表 6-2 与正文中高度/倾角区间略有差异，上表已并列保留原书各自表述，答题时注明典型值即可。）</p>
      `,
      plainExplanation: `
        <p>把五种挖天井的方法当成<strong>“五代装备升级”</strong>来记，对比超清：</p>
        <ul>
          <li><strong>普通法（人爬木架）</strong>：搭木头台子一级级往上爬着挖——啥岩石都能干、短井盲井兜底，就是又慢又累又危险。</li>
          <li><strong>吊罐法（电梯吊桶）</strong>：打通中心小孔穿根绳子把铁桶吊上去站里面挖——快得多、便宜、好通风，但<strong>不能打盲井、不能太歪（≥65°）、烂石头不行</strong>。</li>
          <li><strong>爬罐法（沿轨爬楼车）</strong>：在墙上钉铁轨，机器顺着铁轨往上爬——啥疑难杂症都能打（高井、盲井、弯井），就是<strong>买车贵、修车难、灰大</strong>。</li>
          <li><strong>深孔爆破法（打一束长炮往下炸）</strong>：<strong>人根本不用进井里！</strong>从顶上打透一捆平行深孔一节节崩——极安全、烂石头也能炸，就是孔一深容易打歪或挤死堵孔（一般 ≤50 m）。</li>
          <li><strong>钻进法（大钻头扩孔）</strong>：像打大号木头眼一样先把小洞打通再从下往上扩圆——<strong>最安全、井壁光滑如镜</strong>，就是钻机和滚刀贵得肉疼！</li>
        </ul>
      `,
      examAnswer: `
        <ol>
          <li><strong>普通法</strong>：适于短井、盲井、软岩需随掘随支及倾角常变天井。优：适应广、免装岩排水；缺：速度慢、工效低、通风差、耗木多、安全性差。</li>
          <li><strong>吊罐法</strong>：适于中硬以上（$f&gt;8$）、高 $30\\sim 60\\,\\text{m}$、倾角 $&gt;65^\\circ$（上下有通道）天井。优：不搭平台、利用中心孔通风和爆破、速度快、降成本；缺：不适于盲井、软岩及缓倾角天井，受中心孔偏斜限制。</li>
          <li><strong>爬罐法</strong>：适于高天井、盲天井、倾角 $45^\\circ\\sim 90^\\circ$ 及弯曲、需支护天井（中硬以上固定导轨）。优：适应性强、安全、机械化高、快；缺：投资大、维护复杂、准备工程量大、通风差粉尘大。</li>
          <li><strong>深孔爆破法</strong>：适于各类岩石（含不稳岩层）、高 $\\le 50\\,\\text{m}$、倾角 $45^\\circ\\sim 90^\\circ$（上下有通道）。优：<strong>人不入井安全好</strong>、设备少成本低；缺：受钻孔偏斜限制、易堵孔挤死、精度要求高。</li>
          <li><strong>钻进法</strong>：适于圆形断面、中硬以下岩层、直径 $&lt;2\\,\\text{m}$、深约 $60\\,\\text{m}$（上下有通道）。优：全面机械化、人不入面、井壁光滑稳定风阻小、快；缺：投资/刀具/维修费高、辅助工程量大。</li>
        </ol>
      `
    },
    {
      id: '6-5',
      question: '详述深孔爆破法掘进天井的工艺特点。',
      source: '第6章 6.2.4节 · P.141–145（式 6-2～6-4）',
      hasFormula: true,
      isDerived: false,
      textbookAnswer: `
        <p><strong>核心工艺原理</strong>（P.141）：先在天井下部掘出 $3\\sim 4\\,\\text{m}$ 高的补偿空间，再在上部硐室用深孔钻机沿天井全高钻凿一组平行深孔，然后<strong>分段装药、分段爆破</strong>形成天井，爆下岩石在下中段装运。最大特点是<strong>工人不进入天井内作业</strong>。成败关键是：<strong>钻孔垂直度好、孔布置适宜、爆破参数合理、起爆顺序得当</strong>。</p>
        <p><strong>主要工艺特点分 5 个方面</strong>：</p>
        <ol>
          <li><strong>掏槽方式（P.141–142，图 6-16）</strong>：分为<strong>以平行空孔为自由面的掏槽</strong>（用得较多）和<strong>以底部工作面为自由面的球状药包漏斗掏槽</strong>（对钻孔精度要求低、孔数少，但一次分段高度较低，集中药包长 $\\le 6$ 倍直径）。</li>
          <li><strong>深孔钻凿与偏斜控制（P.142–143）</strong>：常用潜孔、外回转冲击、牙轮或地质钻机（要求偏斜小、钻速快）。开孔磨平后埋设套管并接导正钻杆控制偏斜；<strong>钻孔偏斜率必须 $\\le 0.5\\%$</strong>，每钻进 $10\\,\\text{m}$ 测斜一次，偏孔须堵塞重钻，钻完逐孔测斜绘图。</li>
          <li><strong>爆破参数设计（P.143–144）</strong>：
            <ul>
              <li><strong>大直径空孔与孔距</strong>：1 号掏槽孔到空孔的距离最关键（防止“挤死”）。初始补偿系数（式 6-2）：
                $$n = \\frac{S_{\\text{空}}}{S_{\\text{实}}}$$
                理论在碎胀系数 $K=1.5$ 时 $n=0.5$ 即可容纳碎岩，但考虑偏斜误差，<strong>取 $n &gt; 0.7$</strong> 为宜。孔间距 $L$（式 6-3、6-4）：
                $$\\left(\\frac{D+d}{2}L - \\frac{\\pi D^2}{8} - \\frac{\\pi d^2}{8}\\right)K = \\frac{d+D}{2}L + \\frac{\\pi D^2}{8} + \\frac{\\pi d^2}{8}$$
                $$\\Rightarrow \\quad L = \\frac{\\pi}{4}\\frac{(D^2+d^2)(K+1)}{(D+d)(K-1)}$$
                式中：$D$ —— 空孔直径（$\\text{mm}$）；$d$ —— 1 号掏槽孔直径（$\\text{mm}$）；$K$ —— 岩石碎胀系数；$L$ —— 1 号掏槽孔到空孔中心距离（$\\text{mm}$）。</li>
              <li><strong>孔数与装药集中度</strong>：如 $\\phi 90\\,\\text{mm}$ 孔、$2.25\\sim 4.0\\,\\text{m}^2$ 断面布 $10\\sim 12$ 孔；小断面（$1.8\\sim 2.0\\,\\text{m}$ 见方）无需辅助孔。</li>
              <li><strong>分段高度</strong>：一次钻成、分段爆破；断面 $4\\,\\text{m}^2$、$n=0.55\\sim 0.7$ 时分段高可达 $5\\sim 7\\,\\text{m}$；$n&lt;0.5$ 时取 $2\\sim 4\\,\\text{m}$；岩层界面与破碎带作为分段界面。</li>
            </ul>
          </li>
          <li><strong>装药结构与起爆顺序（P.144–145，图 6-19）</strong>：
            <ul>
              <li>除第一分段自下而上装药外，其余分段均<strong>自上往下装药</strong>；下端堵塞不超过最小抵抗线，上部堵塞 $&gt;0.5\\,\\text{m}$。</li>
              <li><strong>掏槽孔采用间隔装药</strong>（药包与长 $200\\,\\text{mm}$ 竹筒相间，全长敷导爆索）以防过压堵死空孔；其余孔连续装药并全长敷导爆索。</li>
              <li><strong>起爆微差与顺序</strong>：非电导爆管+导爆索起爆，<strong>掏槽孔微差 $&gt;100\\,\\text{ms}$，周边孔 $&gt;200\\,\\text{ms}$</strong>；先爆第一段掏槽孔，然后<strong>第二段掏槽孔与第一段周边孔同时爆破</strong>（一般<strong>掏槽孔超前周边孔一个分段</strong>）。</li>
            </ul>
          </li>
          <li><strong>防堵孔与处理（P.145）</strong>：空孔补偿不足、装药过多/高度不均、软硬夹层及堵塞/起爆不当易造成堵孔挤死；堵高 $0.6\\sim 0.8\\,\\text{m}$ 时孔内少量装药爆通，更高时用相邻未堵孔逐段微爆削低。</li>
        </ol>
      `,
      plainExplanation: `
        <p>深孔爆破法掘天井就像<strong>“从二楼楼板垂直钻穿一束管子，然后从一楼往上像切香肠一样一节节炸通”</strong>，核心抓 4 个字：<strong>准、空、隔、序</strong>：</p>
        <ul>
          <li><strong>准（不钻歪）</strong>：必须靠导正杆和每 10 m 测斜把偏斜死死压在 <strong>≤ 0.5%</strong>，歪了下面全挤死。</li>
          <li><strong>空（有退路）</strong>：中间留大号空孔当“垃圾桶”，补偿系数 $n$ 要 &gt; 0.7（留够碎石膨胀空间），不然 1 号炮一响石渣挤成一块“再生岩”全废了！</li>
          <li><strong>隔（别炸太猛）</strong>：掏槽孔用药包夹竹筒<strong>间隔装药</strong>，留出缓冲空间。</li>
          <li><strong>序（先掏心再扩边）</strong>：下分段先炸中间心，上分段再掏心的同时把下分段边缘崩掉——<strong>掏槽孔永远超前周边孔一段</strong>，而且微差留够（100 ms / 200 ms）让碎石先掉下去腾地方！</li>
        </ul>
      `,
      examAnswer: `
        <p>深孔爆破法先在下部掘 $3\\sim 4\\,\\text{m}$ 补偿空间，在上部硐室全高一次钻成平行深孔，分段装药爆破，最大特点是<strong>人员不进入天井内作业</strong>。其工艺特点为：</p>
        <ol>
          <li><strong>掏槽方式</strong>：主要有<strong>平行空孔自由面掏槽</strong>（常用）和<strong>球状药包漏斗掏槽</strong>两种；</li>
          <li><strong>严格控偏</strong>：要求钻孔偏斜率 <strong>$\\le 0.5\\%$</strong>，每 $10\\,\\text{m}$ 测斜一次，偏孔堵塞补钻；</li>
          <li><strong>补偿空间与孔距参数</strong>：补偿系数 $n = S_{\\text{空}}/S_{\\text{实}}$（考虑孔偏取 <strong>$n&gt;0.7$</strong>）；1 号掏槽孔距空孔 $L = \\dfrac{\\pi}{4}\\dfrac{(D^2+d^2)(K+1)}{(D+d)(K-1)}$；分段高度一般 $2\\sim 7\\,\\text{m}$（视补偿系数与岩层界面定）；</li>
          <li><strong>装药结构</strong>：除首段自下向上装药外其余自上而下；<strong>掏槽孔用竹筒间隔装药</strong>并全长敷导爆索（防挤死），上部堵 $&gt;0.5\\,\\text{m}$；</li>
          <li><strong>起爆微差与顺序</strong>：掏槽孔微差 $&gt;100\\,\\text{ms}$，周边孔 $&gt;200\\,\\text{ms}$；<strong>掏槽孔超前周边孔一个分段</strong>（二段掏槽与一段周边同爆）；</li>
          <li><strong>防堵孔措施</strong>：防补偿不足/过装药/高低不齐挤死；浅堵少量药爆通，高堵借邻孔逐段微爆削低。</li>
        </ol>
      `
    }
  ]
});
