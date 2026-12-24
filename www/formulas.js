window.FORMULAS = [
 {
  "chapter": "一、晶体结构与对称性",
  "items": [
   {
    "no": "1.1",
    "name": "晶体对称性的层级数目",
    "latex": [
     "7\\ \\text{大晶系}\\  \\rightarrow \\ 14\\ \\text{种布拉菲格子}\\  \\rightarrow \\ 32\\ \\text{种点群}\\  \\rightarrow \\ 230\\ \\text{种空间群}"
    ],
    "symbols": "布拉菲格子按平移对称＋宏观对称分 14 种（三斜 1、单斜 2、正交 4、三方 1、四方 2、六方 1、立方 3）；点群为宏观对称元素组合（无量纲计数）；空间群再加平移与微观对称元素（螺旋轴、滑移面）。",
    "usage": "判断晶体结构归属时，先定晶系（特征对称元素，如立方晶系有 4 个沿 ⟨111⟩ 的三次轴），再定布拉菲格子型式（P/I/F 等），最后按点群/空间群精细分类。",
    "src": "题 2"
   },
   {
    "no": "1.2",
    "name": "八种独立基本点对称操作",
    "latex": [
     "1,\\ 2,\\ 3,\\ 4,\\ 6,\\ m,\\ \\bar{1},\\ \\bar{4}"
    ],
    "symbols": "1、2、3、4、6 为 n 次旋转轴（转角 $360{^\\circ}/n$）；$m$ 为镜面反映；$\\bar{1}$ 为中心反演（$\\mathbf{r} \\rightarrow - \\mathbf{r}$）；$\\bar{4}$ 为四次旋转反演（转 90° 后反演的复合操作）。其余旋转反演轴均可由这 8 种复合：$\\bar{2} = m$、$\\bar{3} = 3 + \\bar{1}$、$\\bar{6} = 3/m$。",
    "usage": "因平移周期性限制，旋转轴只允许 $n = 1,2,3,4,6$（5 次及 7 次以上与平移对称不相容）；识别晶体宏观对称元素时以此 8 种为独立基元，是构造 32 种点群的基础。",
    "src": "题 3"
   },
   {
    "no": "1.3",
    "name": "二维六角格子的原胞基矢与原胞面积",
    "latex": [
     "\\mathbf{a}_{1} = a\\mathbf{i},\\quad\\quad\\mathbf{a}_{2} = \\frac{a}{2}\\mathbf{i} + \\frac{\\sqrt{3}}{2}a\\,\\mathbf{j}",
     "S = \\left| \\mathbf{a}_{1} \\times \\mathbf{a}_{2} \\right| = \\frac{\\sqrt{3}}{2}a^{2}"
    ],
    "symbols": "$a$ 为最近邻格点间距（m）；$\\mathbf{a}_{1},\\mathbf{a}_{2}$ 为原胞基矢（m），夹角 60°；$S$ 为原胞面积（m²）。",
    "usage": "取相邻格点连线的 60° 菱形为最小重复单元，每原胞恰含 1 个格点（4 个顶角各计 1/4），配位数 6；等价取法为维格纳——赛茨原胞（正六边形，面积相同）。若给的是蜂窝状格子（石墨烯型），它本身不是布拉菲格子，应取相邻六边形环心连线为基矢（长度 $\\sqrt{3}d$，$d$ 为原子间距），原胞面积 $\\frac{3\\sqrt{3}}{2}d^{2}$，含 2 个原子。",
    "src": "题 4"
   },
   {
    "no": "1.4",
    "name": "面心立方（FCC）的原胞基矢与原胞体积",
    "latex": [
     "\\mathbf{a}_{1} = \\frac{a}{2}\\left( \\mathbf{j} + \\mathbf{k} \\right),\\quad\\quad\\mathbf{a}_{2} = \\frac{a}{2}\\left( \\mathbf{k} + \\mathbf{i} \\right),\\quad\\quad\\mathbf{a}_{3} = \\frac{a}{2}\\left( \\mathbf{i} + \\mathbf{j} \\right)",
     "\\Omega = \\mathbf{a}_{1} \\cdot \\left( \\mathbf{a}_{2} \\times \\mathbf{a}_{3} \\right) = \\frac{a^{3}}{4}"
    ],
    "symbols": "$a$ 为立方晶胞边长（m）；基矢自某顶角指向三个相邻面心（m）；$\\Omega$ 为原胞体积（m³），晶胞体积为 $a^{3}$，含 4 个格点（$8 \\times \\frac{1}{8} + 6 \\times \\frac{1}{2} = 4$）。",
    "usage": "验证 $4 \\times \\frac{a^{3}}{4} = a^{3}$ ✓（每格点分得体积 $a^{3}/4$）。区分概念：原胞体积最小、只含 1 个格点、只反映平移周期性；晶胞（立方体）是体积整数倍、充分反映宏观对称性，便于晶面指标化。",
    "src": "题 6"
   },
   {
    "no": "1.5",
    "name": "原胞体积的混合积公式",
    "latex": [
     "\\Omega = \\mathbf{a}_{1} \\cdot \\left( \\mathbf{a}_{2} \\times \\mathbf{a}_{3} \\right)"
    ],
    "symbols": "$\\mathbf{a}_{1},\\mathbf{a}_{2},\\mathbf{a}_{3}$ 为正格子原胞基矢（m）；$\\Omega$ 为原胞体积（m³）。",
    "usage": "先算叉积 $\\mathbf{a}_{2} \\times \\mathbf{a}_{3}$（利用 $\\mathbf{i} \\times \\mathbf{j} = \\mathbf{k}$ 等右手系关系），再与 $\\mathbf{a}_{1}$ 点乘；任何布拉菲格子求原胞体积均用此式，也是求倒格子基矢（2.1 条）的前置步骤。",
    "src": "题 6、题 10"
   },
   {
    "no": "1.6",
    "name": "底心立方实质是简单四方（基矢变换）",
    "latex": [
     "\\mathbf{a}_{1}\\prime = \\frac{a}{2}\\left( \\mathbf{i} + \\mathbf{j} \\right),\\quad\\quad\\mathbf{a}_{2}\\prime = \\frac{a}{2}\\left( - \\mathbf{i} + \\mathbf{j} \\right),\\quad\\quad\\mathbf{a}_{3}\\prime = a\\,\\mathbf{k}"
    ],
    "symbols": "$a$ 为原立方晶胞边长（m）；变换后为底边 $a/\\sqrt{2}$、轴长 $a$ 的简单四方点阵。",
    "usage": "立方晶系的特征对称是 4 个沿 ⟨111⟩ 的三次轴；在上下底面心加格点会破坏其中 3 个，所剩对称恰为四方晶系——————故 14 种布拉菲格子中立方晶系只有 P、I、F，无底心立方。判断\"某带心结构是否为新的布拉菲格子\"时，用此法重新选基矢验证。",
    "src": "题 5"
   },
   {
    "no": "1.7",
    "name": "六角密积（HCP）的正格子原胞体积",
    "latex": [
     "\\Omega = \\frac{\\sqrt{3}}{2}a^{2}c"
    ],
    "symbols": "$a$ 为基面内最近邻间距（m）；$c$ 为轴向（六次轴方向）长度（m）。",
    "usage": "配合 HCP 基矢 $\\mathbf{a}_{1} = \\frac{a}{2}\\mathbf{i} + \\frac{\\sqrt{3}}{2}a\\mathbf{j}$、$\\mathbf{a}_{2} = - \\frac{a}{2}\\mathbf{i} + \\frac{\\sqrt{3}}{2}a\\mathbf{j}$、$\\mathbf{a}_{3} = c\\mathbf{k}$，由混合积算出；是求 HCP 倒格子基矢与倒格子原胞体积（2.4、2.3 条）的第一步。注意 HCP 基元含 2 个原子，但原胞体积只由布拉菲格子决定。",
    "src": "题 10"
   }
  ]
 },
 {
  "chapter": "二、倒格子与衍射",
  "items": [
   {
    "no": "2.1",
    "name": "倒格子基矢的定义",
    "latex": [
     "\\mathbf{b}_{1} = \\frac{2\\pi\\,\\mathbf{a}_{2} \\times \\mathbf{a}_{3}}{\\Omega},\\quad\\quad\\mathbf{b}_{2} = \\frac{2\\pi\\,\\mathbf{a}_{3} \\times \\mathbf{a}_{1}}{\\Omega},\\quad\\quad\\mathbf{b}_{3} = \\frac{2\\pi\\,\\mathbf{a}_{1} \\times \\mathbf{a}_{2}}{\\Omega}"
    ],
    "symbols": "$\\mathbf{a}_{i}$ 为正格子基矢（m）；$\\Omega$ 为正格子原胞体积（m³）；$\\mathbf{b}_{i}$ 为倒格子基矢（m⁻¹）。",
    "usage": "给定正格子基矢时，依次算三个循环叉积再除以 $\\Omega$；算完必须用互易关系 $\\mathbf{b}_{i} \\cdot \\mathbf{a}_{j} = 2\\pi\\delta_{ij}$ 抽查验证。倒格子只由布拉菲格子决定，与基元无关（如 HCP 的倒格子仍为简单六角格子）。",
    "src": "题 10"
   },
   {
    "no": "2.2",
    "name": "正倒格子互易关系",
    "latex": [
     "\\mathbf{a}_{i} \\cdot \\mathbf{b}_{j} = 2\\pi\\delta_{ij}"
    ],
    "symbols": "$\\delta_{ij}$ 为克罗内克符号（同指标为 1、异指标为 0）；$2\\pi$ 无量纲（点乘结果，rad 计）。",
    "usage": "既是倒格子基矢的等价定义，又是证明\"晶面族与倒格矢正交\"（2.5 条）的核心工具：把晶面内矢量与 $\\mathbf{K}_{h} = h_{1}\\mathbf{b}_{1} + h_{2}\\mathbf{b}_{2} + h_{3}\\mathbf{b}_{3}$ 点乘，利用 $\\delta_{ij}$ 使交叉项成对相消。",
    "src": "题 7、题 10"
   },
   {
    "no": "2.3",
    "name": "倒格子原胞体积",
    "latex": [
     "\\Omega^{*} = \\mathbf{b}_{1} \\cdot \\left( \\mathbf{b}_{2} \\times \\mathbf{b}_{3} \\right) = \\frac{(2\\pi)^{3}}{\\Omega}"
    ],
    "symbols": "$\\Omega^{*}$ 为倒格子原胞体积（m⁻³）；$\\Omega$ 为正格子原胞体积（m³）。",
    "usage": "不必对 $\\mathbf{b}_{i}$ 重新做混合积，直接由正格子体积换算。例：HCP 的 $\\Omega^{*} = \\frac{16\\pi^{3}}{\\sqrt{3}a^{2}c}$。",
    "src": "题 10"
   },
   {
    "no": "2.4",
    "name": "HCP 的倒格子基矢",
    "latex": [
     "\\mathbf{b}_{1} = \\frac{2\\pi}{a}\\mathbf{i} + \\frac{2\\pi}{\\sqrt{3}a}\\mathbf{j},\\quad\\quad\\mathbf{b}_{2} = - \\frac{2\\pi}{a}\\mathbf{i} + \\frac{2\\pi}{\\sqrt{3}a}\\mathbf{j},\\quad\\quad\\mathbf{b}_{3} = \\frac{2\\pi}{c}\\mathbf{k}"
    ],
    "symbols": "$a,c$ 为 HCP 正格子常数（m）；$\\mathbf{b}_{1},\\mathbf{b}_{2}$ 在基面内、模长 $4\\pi/\\left( \\sqrt{3}a \\right)$ 且夹角 120°（m⁻¹）；$\\mathbf{b}_{3}$ 沿轴向、模长 $2\\pi/c$（m⁻¹）。",
    "usage": "由定义式（2.1 条）逐步算叉积得到；用于判断倒格子形状（仍是简单六角格子）、构造倒格矢与布里渊区。",
    "src": "题 10"
   },
   {
    "no": "2.5",
    "name": "晶面族 $\\left( h_{1}h_{2}h_{3} \\right)$ 与倒格矢 $\\mathbf{K}_{h}$ 正交",
    "latex": [
     "\\mathbf{K}_{h} = h_{1}\\mathbf{b}_{1} + h_{2}\\mathbf{b}_{2} + h_{3}\\mathbf{b}_{3}\\ \\bot\\ \\left( h_{1}h_{2}h_{3} \\right)\\ \\text{晶面族}"
    ],
    "symbols": "$\\left( h_{1}h_{2}h_{3} \\right)$ 为米勒指数（整数）；$\\mathbf{b}_{i}$ 为倒格子基矢（m⁻¹）；$\\mathbf{K}_{h}$ 为该晶面族对应的倒格矢（m⁻¹）。",
    "usage": "取距原点最近晶面的截距矢量 $\\mathbf{A} = \\frac{\\mathbf{a}_{1}}{h_{1}} - \\frac{\\mathbf{a}_{2}}{h_{2}}$、$\\mathbf{B} = \\frac{\\mathbf{a}_{3}}{h_{3}} - \\frac{\\mathbf{a}_{2}}{h_{2}}$，用互易关系证明 $\\mathbf{K}_{h} \\cdot \\mathbf{A} = 0$、$\\mathbf{K}_{h} \\cdot \\mathbf{B} = 0$，即 $\\mathbf{K}_{h}$ 垂直于晶面内两个不平行矢量。米勒指数为负时写在指数上方横线。",
    "src": "题 7"
   },
   {
    "no": "2.6",
    "name": "晶面间距公式",
    "latex": [
     "d_{h_{1}h_{2}h_{3}} = \\frac{2\\pi}{\\left| \\mathbf{K}_{h} \\right|},\\quad\\quad\\mathbf{r} \\cdot \\mathbf{K}_{h} = 2\\pi h\\ \\left( \\text{第}\\ h\\ \\text{层晶面方程} \\right)"
    ],
    "symbols": "$d$ 为相邻晶面间距（m）；$\\left| \\mathbf{K}_{h} \\right|$ 为倒格矢模长（m⁻¹）；$\\mathbf{r}$ 为晶面上任一格点位矢（m）；$h$ 为层序（整数）。",
    "usage": "先由米勒指数写出 $\\mathbf{K}_{h}$ 并求模长，再取 $2\\pi$ 除之；是衔接布拉格方程（2.7 条）计算衍射角的桥梁。",
    "src": "题 7"
   },
   {
    "no": "2.7",
    "name": "布拉格方程（衍射条件）",
    "latex": [
     "2d\\sin\\theta = n\\lambda"
    ],
    "symbols": "$d$ 为晶面间距（m）；$\\theta$ 为掠射角（rad）；$n$ 为衍射级次（正整数）；$\\lambda$ 为入射波波长（m）。",
    "usage": "晶体衍射要求 $\\lambda$ 与 $d$ 同数量级（$d \\sim 10^{- 10}\\ m$）。判据：$\\sin\\theta = \\frac{n\\lambda}{2d}$，若 $\\frac{\\lambda}{2d} \\gg 1$（如可见光 $\\lambda \\sim 4000\\text{–}7600\\ \\text{Å}$ 对 $d \\sim 1\\ \\text{Å}$）则 $\\sin\\theta > 1$ 无解，不发生衍射——————这就是晶体衍射必须用 X 射线、电子束或中子束的原因。",
    "src": "题 8"
   },
   {
    "no": "2.8",
    "name": "布里渊区的构造与各區面积定理",
    "latex": [
     "\\text{第}\\ n\\ \\text{布里渊区}\\  \\Leftrightarrow \\ \\text{从原点出发跨过}\\ n - 1\\ \\text{条倒格矢中垂线到达的区域}，\\quad\\quad S_{n} = \\left( \\frac{2\\pi}{a} \\right)^{2}"
    ],
    "symbols": "中垂线即布拉格平面（到两个倒格点等距的点的轨迹）；$a$ 为二维正方晶格常数（m）；$S_{n}$ 为第 $n$ 区面积（m⁻²），恒等于倒格子原胞面积。",
    "usage": "作原点与所有倒格点连线的中垂线分割 k 空间，逐区填色计数并验证面积（如二维正方格子前五区分别为 1、4、8、12、24 块，每区面积均为 $(2\\pi/a)^{2}$）。高阶区由多块不连通碎片组成，不同方向区序不同。",
    "src": "题 9"
   }
  ]
 },
 {
  "chapter": "三、结合能与弹性",
  "items": [
   {
    "no": "3.1",
    "name": "幂律型原子间相互作用势",
    "latex": [
     "U(r) = - \\frac{A}{r^{m}} + \\frac{B}{r^{n}}\\quad\\quad(A,B,m,n > 0,\\ n > m)"
    ],
    "symbols": "$U(r)$ 为两原子相距 $r$ 时的相互作用势能（eV 或 J）；$A$ 为吸引项系数（eV·m\\^m）；$B$ 为排斥项系数（eV·m\\^n）；$m,n$ 为幂指数（无量纲），排斥须比吸引更\"陡\"（$n > m$）才稳定。",
    "usage": "作为晶体结合问题的通用模型（L——J 势为 $m = 6,n = 12$ 特例）。解题三步走：① 平衡条件定 $r_{0}$；② 结合能条件定系数；③ 对 $r$ 求导得力与弹性参量。",
    "src": "题 11、题 12、题 65"
   },
   {
    "no": "3.2",
    "name": "平衡条件与平衡间距",
    "latex": [
     "\\left. \\ \\frac{dU}{dr} \\right|_{r_{0}} = 0\\quad \\Rightarrow \\quad r_{0} = \\left( \\frac{nB}{mA} \\right)^{1/(n - m)}"
    ],
    "symbols": "$r_{0}$ 为平衡间距（m），其余同 3.1 条。",
    "usage": "势能在 $r_{0}$ 取极小（受力为零）。稳定平衡还要求 $d^{2}U/dr^{2}|_{r_{0}} > 0$，即 $n > m$。与结合能条件 $U\\left( r_{0} \\right) = - E_{b}$ 联立可反解势参数：如题 11 中 $\\beta = \\alpha r_{0}^{8}/5$、$\\alpha = 5r_{0}^{2}E_{b}$。",
    "src": "题 11、题 12"
   },
   {
    "no": "3.3",
    "name": "平衡相互作用能（结合能）",
    "latex": [
     "U_{0} = U\\left( r_{0} \\right) = - \\frac{(n - m)A}{n\\, r_{0}^{m}} < 0,\\quad\\quad A = \\frac{n\\,\\left| U_{0} \\right|\\, r_{0}^{m}}{n - m},\\quad\\quad B = \\frac{m\\,\\left| U_{0} \\right|\\, r_{0}^{n}}{n - m}"
    ],
    "symbols": "$U_{0}$ 为平衡时每对原子（每键）的相互作用能（eV），负值，其绝对值即结合能；$A,B$ 为势系数（单位同 3.1 条）。",
    "usage": "已知 $r_{0}$ 与结合能 $\\left| U_{0} \\right|$ 时，用反解式直接定出 $A、B$，无需解联立方程；随后所有涉及该势的计算（力、模量）都以这两个系数代入。",
    "src": "题 11、题 12"
   },
   {
    "no": "3.4",
    "name": "最大恢复力（理论断裂强度）与临界间距",
    "latex": [
     "r_{m} = \\left( \\frac{11}{3} \\right)^{1/8}r_{0}\\ \\ \\left( \\text{由}\\ r_{m}^{8} = \\frac{11}{3}r_{0}^{8} \\right)，\\quad\\quad\\left| F_{\\max} \\right| = \\frac{16\\alpha}{11\\, r_{m}^{3}}"
    ],
    "symbols": "$r_{m}$ 为临界间距（m），即势能曲线拐点（$d^{2}U/dr^{2} = 0$）处；$F_{\\max}$ 为原子间最大引力（N，1 eV/Å ≈ 1.602×10⁻⁹ N）；$\\alpha$ 为吸引项系数（J·m²）。",
    "usage": "对 $|F| = |dU/dr|$ 求极值（等价于 $d^{2}U/dr^{2} = 0$）得 $r_{m}$；外拉力一旦超过 $\\left| F_{\\max} \\right|$，原子间距无限增大——————固体断裂。一般幂律势做法相同：对力函数求导取零。",
    "src": "题 11"
   },
   {
    "no": "3.5",
    "name": "体积压缩模量（体弹性模量）",
    "latex": [
     "K = - V\\left( \\frac{\\partial p}{\\partial V} \\right) = V\\frac{d^{2}U}{dV^{2}}|_{V_{0}} = \\frac{mn\\,\\left| U_{0} \\right|}{9V_{0}}"
    ],
    "symbols": "$K$ 为体积压缩模量（Pa = N/m²）；$p = - dU/dV$ 为压强（Pa）；$V_{0}$ 为平衡体积（m³）；$\\left| U_{0} \\right|$ 为每个原子的结合能（J）；$m,n$ 为势幂指数。",
    "usage": "推导链：$V = N\\gamma r^{3}$ 换元（链式法则，平衡点 $dU/dr = 0$ 使二阶项消失）→ 算 $d^{2}U/dr^{2}|_{r_{0}}$ → 代入 $\\left| U_{0} \\right|$ 化简。使用要点：$K \\propto mn\\left| U_{0} \\right|/V_{0}$——————结合能越深、势阱越窄（幂次越高），材料越硬；$n > m$ 保证 $K > 0$。",
    "src": "题 12"
   },
   {
    "no": "3.6",
    "name": "线弹性（胡克定律）的微观近似",
    "latex": [
     "U(r) \\approx U\\left( r_{0} \\right) + \\frac{1}{2}U''\\left( r_{0} \\right)\\,\\left( r - r_{0} \\right)^{2},\\quad\\quad f = - \\frac{dU}{dr} \\approx - U''\\left( r_{0} \\right)\\left( r - r_{0} \\right)"
    ],
    "symbols": "$U''\\left( r_{0} \\right)$ 为势阱在平衡点的曲率（J/m²，即微观力常数）；$f$ 为原子间恢复力（N）；$\\left( r - r_{0} \\right)$ 为偏离平衡的位移（m），要求 $\\left| r - r_{0} \\right| \\ll r_{0}$。",
    "usage": "说明宏观弹性本质：原子被束缚在势能谷底，微小形变下恢复力与位移成正比（胡克定律）；弹性模量由曲率 $U''\\left( r_{0} \\right)$ 决定（结合能越大、势阱越窄，模量越大，见 3.5 条）。",
    "src": "题 13、题 66"
   }
  ]
 },
 {
  "chapter": "四、晶格振动与声子",
  "items": [
   {
    "no": "4.1",
    "name": "声子能量量子化",
    "latex": [
     "E_{i} = \\left( n_{i} + \\frac{1}{2} \\right)\\hslash\\omega_{i},\\quad\\quad n_{i} = 0,1,2,\\ldots"
    ],
    "symbols": "$\\omega_{i}$ 为第 $i$ 个简正模式角频率（rad/s）；$n_{i}$ 为该模式的声子数（无量纲整数）；$\\hslash\\omega_{i}$ 为单个声子能量（J）；$\\frac{1}{2}\\hslash\\omega_{i}$ 为零点能。",
    "usage": "$N$ 个原胞、每胞 $n$ 个原子的晶体共 $3nN$ 个独立谐振子模式；讨论晶格热学性质时，把晶体化为\"声子气体\"处理。",
    "src": "题 14、题 67"
   },
   {
    "no": "4.2",
    "name": "平均声子数（玻色——爱因斯坦分布）",
    "latex": [
     "\\bar{n}(\\omega) = \\frac{1}{e^{\\hslash\\omega/k_{B}T} - 1}"
    ],
    "symbols": "$\\bar{n}$ 为频率 $\\omega$ 模式的平均声子数（无量纲）；$T$ 为热力学温度（K）；$k_{B}T$ 为热能量尺度（J）。",
    "usage": "声子数不守恒（化学势 $\\mu = 0$），高温极限 $\\bar{n} \\approx k_{B}T/\\hslash\\omega$（经典均分），低温极限 $\\bar{n} \\approx e^{- \\hslash\\omega/k_{B}T}$（指数冻结）。一切晶格比热、热导积分的被积函数都以它为核心。",
    "src": "题 14、题 68"
   },
   {
    "no": "4.3",
    "name": "简正模式总数",
    "latex": [
     "\\text{模式数} = \\text{格波数目} = 3nN = \\text{总自由度数}"
    ],
    "symbols": "$N$ 为原胞数（个）；$n$ 为每胞原子数（个）；$3n$ 为频率支数（3 支声学支 + $3(n - 1)$ 支光学支）；周期性边界条件下允许的波矢 $q$ 共 $N$ 个取值。",
    "usage": "验证任何模式密度函数的归一性（$\\int\\rho(\\omega)d\\omega$ 应等于自由度数）；区分\"支\"（3n 条色散曲线）与\"模式\"（每支上 N 个 q 值）。",
    "src": "题 18、题 67"
   },
   {
    "no": "4.4",
    "name": "一维单原子链色散关系",
    "latex": [
     "\\omega(q) = 2\\sqrt{\\frac{\\beta}{m}}\\left| \\sin\\frac{qa}{2} \\right| = \\omega_{m}\\left| \\sin\\frac{qa}{2} \\right|,\\quad\\quad\\omega_{m} = \\sqrt{\\frac{4\\beta}{m}},\\quad\\quad q = \\frac{2\\pi l}{Na}"
    ],
    "symbols": "$m$ 为原子质量（kg）；$\\beta$ 为最近邻力常数（N/m）；$a$ 为晶格常数（m）；$\\omega_{m}$ 为最高频率（rad/s）；第一布里渊区 $q \\in \\lbrack - \\pi/a,\\pi/a\\rbrack$，$l$ 为整数，共 $N$ 个分立 q 值。",
    "usage": "由简谐近似下的运动方程代入格波解 $u_{n} = ue^{i(qna - \\omega t)}$ 得到；求模式密度（4.5 条）与讨论区边界 van Hove 奇异性的基础。",
    "src": "题 22"
   },
   {
    "no": "4.5",
    "name": "一维单原子链的模式密度",
    "latex": [
     "\\rho(\\omega) = \\sum_{q}^{}\\delta\\left( \\omega - \\omega(q) \\right) = \\frac{2N}{\\pi}\\left( \\omega_{m}^{2} - \\omega^{2} \\right)^{- 1/2},\\quad\\quad 0 < \\omega < \\omega_{m}"
    ],
    "symbols": "$\\rho(\\omega)d\\omega$ 为频率在 $\\omega \\sim \\omega + d\\omega$ 内的模式数（无量纲）；$N$ 为原子数；$\\omega_{m}$ 为最高频率（rad/s）；$\\omega > \\omega_{m}$ 时 $\\rho = 0$。",
    "usage": "推导步骤：δ 函数换元 $\\delta\\left( \\omega - \\omega(q) \\right) = \\sum_{i}^{}\\delta\\left( q - q_{i} \\right)/|d\\omega/dq|_{q_{i}}$ → 对 $\\pm q$ 两个根求和 → 得 $1/\\sqrt{\\omega_{m}^{2} - \\omega^{2}}$ 型发散。归一性验证：$\\int_{0}^{\\omega_{m}}\\rho\\, d\\omega = N$。$\\omega \\rightarrow \\omega_{m}$ 发散源于区边界色散平坦（van Hove 奇异性）。",
    "src": "题 22"
   },
   {
    "no": "4.6",
    "name": "等质量、力常数交替双原子链的色散关系",
    "latex": [
     "\\omega_{\\pm}^{2}(q) = \\frac{\\beta}{m}\\left\\lbrack 11 \\pm \\sqrt{101 + 20\\cos qa}\\, \\right\\rbrack"
    ],
    "symbols": "$m$ 为原子质量（kg）；$\\beta$ 为胞内力常数（N/m），胞间为 $10\\beta$；$\\omega_{-}$ 为声学支、$\\omega_{+}$ 为光学支（rad/s）。",
    "usage": "写两原子运动方程 → 代入格波解得久期方程 → 行列式为零解出。特殊点：$q = 0$ 时 $\\omega_{-} = 0$、$\\omega_{+} = \\sqrt{22\\beta/m}$；$q = \\pm \\pi/a$ 时 $\\omega_{-} = \\sqrt{2\\beta/m}$、$\\omega_{+} = \\sqrt{20\\beta/m}$；二者之间存在频率隙（无传播格波）。",
    "src": "题 23"
   },
   {
    "no": "4.7",
    "name": "长波声速",
    "latex": [
     "\\omega = v_{s}q\\ (q \\rightarrow 0),\\quad\\quad v_{s} = a\\sqrt{\\frac{5\\beta}{11m}}\\ \\ \\left( \\text{题 23 链} \\right)"
    ],
    "symbols": "$v_{s}$ 为声速（m/s）；$a$ 为晶格常数（m）；其余同 4.6 条。",
    "usage": "声学支在 $q \\rightarrow 0$ 时线性化（由 $\\sqrt{101 + 20\\cos qa} \\approx 11 - \\frac{5(qa)^{2}}{11}$ 展开）；一切德拜模型（4.9——4.12 条）都以 $\\omega = v_{s}q$ 的连续介质弹性波为出发点。",
    "src": "题 15、题 23"
   },
   {
    "no": "4.8",
    "name": "三维德拜态密度与截断",
    "latex": [
     "g(\\omega) = \\frac{9N\\omega^{2}}{\\omega_{D}^{3}}\\quad\\quad\\left( \\int_{0}^{\\omega_{D}}g\\, d\\omega = 3N \\right)"
    ],
    "symbols": "$g(\\omega)d\\omega$ 为 $\\omega \\sim \\omega + d\\omega$ 内模式数；$N$ 为原子数（个）；$\\omega_{D}$ 为德拜截断频率（rad/s）；总模式数按 $3N$ 截断。",
    "usage": "由线性色散 $\\omega = vq$ 与 $k$ 空间球壳计数导出；是计算德拜比热（4.10——4.12 条）与热导积分的起点。二维类似题为 $g(\\omega) = \\frac{S\\omega}{\\pi{\\bar{v}}^{2}}$（每支 $\\propto \\omega$）。",
    "src": "题 17、题 29、题 30"
   },
   {
    "no": "4.9",
    "name": "德拜温度",
    "latex": [
     "\\Theta_{D} = \\frac{\\hslash\\omega_{D}}{k_{B}}"
    ],
    "symbols": "$\\Theta_{D}$ 为德拜温度（K）；$\\omega_{D}$ 为德拜频率（rad/s）。",
    "usage": "把频率尺度换算为温度尺度，判据 $T \\ll \\Theta_{D}$ 为低温（只有长波声子激发）、$T \\gg \\Theta_{D}$ 为高温（近经典）。二维情形 $\\omega_{D} = \\bar{v}\\sqrt{4\\pi N/S}$（$\\bar{v}$ 由 $2/{\\bar{v}}^{2} = 1/v_{L}^{2} + 1/v_{T}^{2}$ 定义，$S$ 为面积、$n = N/S$ 为面密度）。",
    "src": "题 29、题 30"
   },
   {
    "no": "4.10",
    "name": "德拜低温比热（三维 T³ 律）",
    "latex": [
     "C_{V} = \\frac{12\\pi^{4}}{5}Nk_{B}\\left( \\frac{T}{\\Theta_{D}} \\right)^{3}\\quad\\quad\\left( T \\ll \\Theta_{D} \\right)"
    ],
    "symbols": "$C_{V}$ 为定容热容（J/K）；$N$ 为原子数；$k_{B}$ 为玻尔兹曼常数（J/K）。",
    "usage": "低温下把内能积分上限延拓至无穷，换元 $x = \\hslash\\omega/k_{B}T$ 后利用 $\\int_{0}^{\\infty}\\frac{x^{3}dx}{e^{x} - 1} = \\frac{\\pi^{4}}{15}$。适用原因：低温只有 $\\hslash\\omega \\lesssim k_{B}T$ 的长波声学声子被激发，\"晶体＝连续介质\"近似严格成立。幂次由维数决定：$g(\\omega) \\propto \\omega^{d - 1}$ 给出 $C \\propto T^{d}$。",
    "src": "题 17、题 29、题 38"
   },
   {
    "no": "4.11",
    "name": "二维德拜低温比热（T² 律）",
    "latex": [
     "C = 24\\zeta(3)\\, Nk_{B}\\left( \\frac{T}{\\Theta_{D}} \\right)^{2} \\approx 28.8\\, Nk_{B}\\left( \\frac{T}{\\Theta_{D}} \\right)^{2}\\quad\\quad\\left( T \\ll \\Theta_{D} \\right)"
    ],
    "symbols": "$\\zeta(3) \\approx 1.202$ 为黎曼 ζ 函数值（$\\int_{0}^{\\infty}\\frac{x^{2}dx}{e^{x} - 1} = 2\\zeta(3)$）；$N$ 为原子数；其余同上。",
    "usage": "二维每原子 2 个自由度（共 $2N$ 模式），两支声波纵、横各一支；推导与三维平行：态密度 $g \\propto \\omega$ → 内能 $\\propto T^{3}$ → 比热 $\\propto T^{2}$。",
    "src": "题 29"
   },
   {
    "no": "4.12",
    "name": "高温德拜热容（杜隆——珀蒂定律的量子修正）",
    "latex": [
     "C_{V} = 3Nk_{B}\\left\\lbrack 1 - \\frac{1}{20}\\left( \\frac{\\Theta_{D}}{T} \\right)^{2} + \\frac{1}{560}\\left( \\frac{\\Theta_{D}}{T} \\right)^{4} - \\cdots \\right\\rbrack\\ \\overset{\\ \\text{取至二阶}\\ }{\\rightarrow}\\ C_{V} = 3Nk_{B}\\left\\lbrack 1 - \\frac{1}{20}\\left( \\frac{\\Theta_{D}}{T} \\right)^{2} \\right\\rbrack"
    ],
    "symbols": "修正参量 $y = \\Theta_{D}/T \\ll 1$（高温条件）；$C_{V}$ 单位 J/K。",
    "usage": "由德拜比热积分 $C_{V} = 9Nk_{B}\\left( \\frac{T}{\\Theta_{D}} \\right)^{3}\\int_{0}^{\\Theta_{D}/T}\\frac{x^{4}e^{x}}{\\left( e^{x} - 1 \\right)^{2}}dx$ 出发，用小宗量展开 $\\frac{1}{e^{x} - 1} = \\frac{1}{x} - \\frac{1}{2} + \\frac{x}{12} - \\cdots$ 逐项积分。第一项即杜隆——珀蒂定律；负修正的物理原因是高频模式（$\\omega \\sim \\omega_{D}$）未完全经典化。",
    "src": "题 30"
   },
   {
    "no": "4.13",
    "name": "爱因斯坦比热公式",
    "latex": [
     "C_{V} = 3Nk_{B}\\left( \\frac{\\Theta_{E}}{T} \\right)^{2}\\frac{e^{\\Theta_{E}/T}}{\\left( e^{\\Theta_{E}/T} - 1 \\right)^{2}}"
    ],
    "symbols": "$\\Theta_{E} = \\hslash\\omega_{E}/k_{B}$ 为爱因斯坦温度（K）；模型假设 $3N$ 个频率全为 $\\omega_{E}$ 的独立谐振子。",
    "usage": "与德拜模型对比使用：$T \\rightarrow 0$ 时 $C_{V} \\propto e^{- \\Theta_{E}/T}$ 指数下降（快于实验幂律），低温失效——————因为丢失了低频长波模式；德拜模型则给出正确的 $T^{3}$。",
    "src": "题 17"
   },
   {
    "no": "4.14",
    "name": "Lyddane——Sachs——Teller（LST）关系",
    "latex": [
     "\\frac{\\omega_{LO}^{2}}{\\omega_{TO}^{2}} = \\frac{\\varepsilon(0)}{\\varepsilon(\\infty)} > 1"
    ],
    "symbols": "$\\omega_{LO},\\omega_{TO}$ 为长光学纵波/横波频率（rad/s）；$\\varepsilon(0)$ 为静态介电常数、$\\varepsilon(\\infty)$ 为高频介电常数（均无量纲）。",
    "usage": "极性（离子）晶体中长光学纵波伴随宏观退极化电场，附加恢复力抬高频率，故 $\\omega_{LO} > \\omega_{TO}$；非极性晶体（如金刚石）无劈裂、二者相等。由介电常数比值可估算劈裂程度。",
    "src": "题 16、题 69"
   },
   {
    "no": "4.15",
    "name": "声子热导率公式",
    "latex": [
     "\\kappa = \\frac{1}{3}\\, C_{ph}\\,\\bar{v}\\,\\bar{\\lambda}"
    ],
    "symbols": "$\\kappa$ 为热导率（W/(m·K)）；$C_{ph}$ 为声子热容（J/(m³·K)，体积比热）；$\\bar{v}$ 为声子平均群速（m/s）；$\\bar{\\lambda}$ 为声子平均自由程（m）。",
    "usage": "分析低温热导行为：$T \\rightarrow 0$ 时 $C_{ph} \\propto T^{3} \\rightarrow 0$；有限晶体中 $\\bar{\\lambda}$ 受边界/杂质限制 → $\\kappa \\rightarrow 0$；理想无限晶体中倒逆散射指数冻结（$\\bar{\\lambda} \\propto e^{\\Theta_{D}/bT}$）→ 弹道输运的表观发散，但热载体（声子）数目趋于零，不存在\"热超导\"。",
    "src": "题 70"
   }
  ]
 },
 {
  "chapter": "五、缺陷与扩散",
  "items": [
   {
    "no": "5.1",
    "name": "热缺陷平衡浓度（肖特基缺陷/空位）",
    "latex": [
     "\\frac{n}{N} = e^{- W/k_{B}T}"
    ],
    "symbols": "$n$ 为缺陷数（个）；$N$ 为原子数（格点数，个）；$W$ 为缺陷形成能（eV）；$k_{B}T$ 为热能量（eV）。",
    "usage": "标准玻尔兹曼估计（忽略形成熵）。计算示例（题 31，铜 1300 K）：$k_{B}T \\approx 0.112\\ eV$，$n_{v}/N = e^{- 1.2/0.112} \\approx 2.2 \\times 10^{- 5}$。两类缺陷浓度之比 $\\frac{n_{v}}{n_{i}} = e^{\\left( W_{i} - W_{v} \\right)/k_{B}T}$——————形成能差被指数放大，密堆积金属中空位浓度远高于间隙原子（约 11 个数量级）。",
    "src": "题 31、题 25"
   },
   {
    "no": "5.2",
    "name": "弗仑克尔缺陷平衡浓度",
    "latex": [
     "n_{F} = \\sqrt{N\\, N_{i}}\\mspace{6mu} e^{- E_{F}/\\left( 2k_{B}T \\right)},\\quad\\quad\\frac{n^{2}}{(N - n)\\left( N_{i} - n \\right)} = e^{- E_{F}/k_{B}T}"
    ],
    "symbols": "$n_{F}$ 为缺陷对数（空位——间隙原子对，个）；$N$ 为正常格点数（个）；$N_{i}$ 为可占间隙位数（个）；$E_{F}$ 为形成一个缺陷对的能量（eV）；指数上出现 $2k_{B}T$ 是因为一对缺陷由两个组态因子贡献。",
    "usage": "由自由能 $F = nE_{F} - k_{B}T\\ln W$ 极小（$\\partial F/\\partial n = 0$，斯特林近似）导出精确式；稀薄近似 $n \\ll N,N_{i}$ 下取平方根形式。离子晶体肖特基对类似：$n/N = e^{- E_{S}/2k_{B}T}$。",
    "src": "题 71、题 63"
   },
   {
    "no": "5.3",
    "name": "自扩散系数的 Arrhenius 关系",
    "latex": [
     "D = D_{0}\\, e^{- Q/k_{B}T},\\quad\\quad Q = u_{\\text{形成}} + u_{\\text{迁移}},\\quad\\quad D_{0} = \\frac{1}{6}a^{2}\\nu \\times \\left( \\text{几何/相关因子} \\right)"
    ],
    "symbols": "$D$ 为自扩散系数（m²/s）；$D_{0}$ 为指前因子（m²/s）；$Q$ 为扩散激活能（eV），等于空位形成能与迁移激活能之和；$a$ 为跳跃步长（m）；$\\nu$ 为原子振动（尝试）频率（s⁻¹）。",
    "usage": "分析影响因素：温度（指数主导）、激活能（与结合能/熔点正相关）、跳跃参数、扩散机制（空位/填隙）、晶体完整性。理论值偏小的主要原因：实际晶体中位错、晶界等\"短路通道\"激活能远低于体扩散，使实验表观值远大于完整晶体理论值。",
    "src": "题 27、题 28、题 72"
   }
  ]
 },
 {
  "chapter": "六、自由电子气",
  "items": [
   {
    "no": "6.1",
    "name": "k 空间状态计数与三维态密度",
    "latex": [
     "dZ = \\frac{V}{2\\pi^{2}}\\left( \\frac{2m}{\\hslash^{2}} \\right)^{3/2}E^{1/2}\\, dE,\\quad\\quad Z(E) = \\frac{V}{3\\pi^{2}}\\left( \\frac{2mE}{\\hslash^{2}} \\right)^{3/2}"
    ],
    "symbols": "$V = L^{3}$ 为晶体体积（m³）；$m$ 为电子质量（kg）；$Z(E)$ 为能量低于 $E$ 的状态总数（含自旋简并 2）；$dZ/dE$ 为态密度（J⁻¹），$\\propto \\sqrt{E}$。",
    "usage": "周期性边界条件 $k_{i} = 2\\pi n_{i}/L$ → 每 k 态占 $(2\\pi/L)^{3}$ → 乘自旋 2 → 球壳计数 $4\\pi k^{2}dk$ → 换元 $E = \\hslash^{2}k^{2}/2m$。二维对应式：$dZ = \\frac{mL^{2}}{\\pi\\hslash^{2}}dE$（态密度为常数）。",
    "src": "题 32、题 37"
   },
   {
    "no": "6.2",
    "name": "费米波矢与费米能（三维/二维）",
    "latex": [
     "k_{F} = \\left( 3\\pi^{2}n \\right)^{1/3},\\quad\\quad E_{F} = \\frac{\\hslash^{2}k_{F}^{2}}{2m} = \\frac{\\hslash^{2}}{2m}\\left( 3\\pi^{2}n \\right)^{2/3}\\ \\ \\left( \\text{三维} \\right)；\\quad\\quad E_{F} = \\frac{\\pi\\hslash^{2}n}{m},\\quad k_{F} = \\sqrt{2\\pi n}\\ \\ \\left( \\text{二维} \\right)"
    ],
    "symbols": "$n = N/V$ 为电子数密度（m⁻³，二维为面密度 m⁻²）；$k_{F}$ 为费米波矢（m⁻¹）；$E_{F}$ 为费米能（J 或 eV）。令 $N = Z\\left( E_{F} \\right)$ 即得。",
    "usage": "三维 $E_{F} \\propto n^{2/3}$、二维 $E_{F} \\propto n^{1}$——————标度关系反映态密度的维数依赖。典型量级：铜 $E_{F}^{0} \\approx 7.0\\ eV$，对应费米温度 $T_{F} = E_{F}^{0}/k_{B} \\approx 8 \\times 10^{4}\\ K$，远高于室温（$T/T_{F} \\sim 10^{- 2}$）。",
    "src": "题 36、题 37、题 33、题 34"
   },
   {
    "no": "6.3",
    "name": "Sommerfeld 展开",
    "latex": [
     "\\int_{0}^{\\infty}\\varphi(E)f(E)\\, dE = \\int_{0}^{\\mu}\\varphi(E)\\, dE + \\frac{\\pi^{2}}{6}\\left( k_{B}T \\right)^{2}\\varphi\\prime(\\mu) + \\frac{7\\pi^{4}}{360}\\left( k_{B}T \\right)^{4}\\varphi'''(\\mu) + \\cdots"
    ],
    "symbols": "$\\varphi(E)$ 为在 $\\mu$ 附近光滑的任意函数；$f(E) = \\left\\lbrack e^{(E - \\mu)/k_{B}T} + 1 \\right\\rbrack^{- 1}$ 为费米分布；$\\mu$ 为化学势（J）；适用条件 $k_{B}T \\ll E_{F}^{0}$。",
    "usage": "证明要点：恒等式 $1 - f(E) = f(2\\mu - E)$ 把积分改写到 $\\mu$ 两侧，泰勒展开后仅奇次项留存，逐项积分（$\\int_{0}^{\\infty}\\frac{x\\, dx}{e^{x} + 1} = \\frac{\\pi^{2}}{12}$，$\\int_{0}^{\\infty}\\frac{x^{3}dx}{e^{x} + 1} = \\frac{7\\pi^{4}}{120}$）。凡\"低温费米气体求 $N$、$U$、比热\"类问题一律先用此式。",
    "src": "题 32"
   },
   {
    "no": "6.4",
    "name": "化学势的低温修正",
    "latex": [
     "\\mu(T) = E_{F}^{0}\\left\\lbrack 1 - \\frac{\\pi^{2}}{12}\\left( \\frac{T}{T_{F}} \\right)^{2} \\right\\rbrack\\quad\\quad\\left( T_{F} \\equiv \\frac{E_{F}^{0}}{k_{B}} \\right)"
    ],
    "symbols": "$E_{F}^{0}$ 为绝对零度费米能（J）；$T_{F}$ 为费米温度（K）；修正来自粒子数守恒 $N(T) = N(0)$。",
    "usage": "由态密度 $D(E) = AE^{1/2}$ 对费米分布积分，令其等于 $T = 0$ 值，设 $\\mu = E_{F}^{0}(1 - \\delta)$ 微扰求解。二维系统态密度为常数，低温修正为指数小量（$\\sim k_{B}T\\, e^{- E_{F}/k_{B}T}$），与三维幂律不同。",
    "src": "题 32、题 33"
   },
   {
    "no": "6.5",
    "name": "电子平均动能",
    "latex": [
     "\\bar{E} = \\frac{U}{N} = \\frac{3}{5}E_{F}^{0}\\left\\lbrack 1 + \\frac{5\\pi^{2}}{12}\\left( \\frac{T}{T_{F}} \\right)^{2} \\right\\rbrack"
    ],
    "symbols": "$\\bar{E}$ 为每电子平均动能（J）；$T^{2}$ 项为两贡献之和：化学势下移（$- \\frac{5\\pi^{2}}{24}x^{2}$）与费米面热激发薄层（$+ \\frac{5\\pi^{2}}{8}x^{2}$）。",
    "usage": "解释\"常温与绝对零度电子平均动能十分相近\"：修正比例 $\\frac{5\\pi^{2}}{12}\\left( T/T_{F} \\right)^{2}$，对铜约 $5.6 \\times 10^{- 5}$——————泡利原理使只有费米面附近 $\\sim k_{B}T$ 窗口内的电子（约 0.4%）可被热激发。",
    "src": "题 32、题 34"
   },
   {
    "no": "6.6",
    "name": "二维费米气体的化学势（精确式）",
    "latex": [
     "\\mu(T) = k_{B}T\\ln\\left\\lbrack \\exp\\left( \\frac{n\\pi\\hslash^{2}}{mk_{B}T} \\right) - 1 \\right\\rbrack"
    ],
    "symbols": "$n = N/S$ 为单位面积电子数（m⁻²）；$m$ 为电子质量（kg）；其余同前。",
    "usage": "由常数态密度 $D_{0} = \\frac{Sm}{\\pi\\hslash^{2}}$ 直接积分粒子数 $N = D_{0}k_{B}T\\ln\\left( 1 + e^{\\mu/k_{B}T} \\right)$ 反解。极限检验：$T \\rightarrow 0$ 时 $\\mu \\rightarrow \\pi\\hslash^{2}n/m = E_{F}$；高温极限 $e^{x} - 1 \\approx x$ 回到玻尔兹曼结果 $\\mu \\approx k_{B}T\\ln\\left( \\frac{n\\pi\\hslash^{2}}{mk_{B}T} \\right)$。",
    "src": "题 33"
   },
   {
    "no": "6.7",
    "name": "电导率与热导率的玻尔兹曼积分式",
    "latex": [
     "\\sigma = \\frac{e^{2}}{3}\\int dE\\, D(E)v^{2}(E)\\tau(E)\\left( - \\frac{\\partial f_{0}}{\\partial E} \\right),\\quad\\quad\\kappa = \\frac{1}{3T}\\int dE\\, D(E)v^{2}(E)\\tau(E)(E - \\mu)^{2}\\left( - \\frac{\\partial f_{0}}{\\partial E} \\right)"
    ],
    "symbols": "$\\sigma$ 为电导率（S/m = Ω⁻¹·m⁻¹）；$\\kappa$ 为电子热导率（W/(m·K)）；$D(E)$ 为态密度（J⁻¹·m⁻³）；$\\tau(E)$ 为弛豫时间（s）；$- \\partial f_{0}/\\partial E$ 在费米面附近近似 δ 函数。",
    "usage": "低温弹性散射下 $\\tau$ 在费米面窄窗口内近似不变，两积分都由费米面处 $v^{2}\\tau$ 决定，相除即得维德曼——弗兰兹定律（6.8 条）；电导与热导由同一批电子承担、经受相同散射，这是两定律成立的物理本质。",
    "src": "题 39"
   },
   {
    "no": "6.8",
    "name": "维德曼——弗兰兹定律（洛伦兹数）",
    "latex": [
     "\\frac{\\kappa}{\\sigma T} = L = \\frac{\\pi^{2}k_{B}^{2}}{3e^{2}} \\approx 2.45 \\times 10^{- 8}\\ W \\cdot \\Omega \\cdot K^{- 2}"
    ],
    "symbols": "$L$ 为洛伦兹数（W·Ω/K²）；$e$ 为元电荷（C）；普适常数，与金属种类、散射细节无关。",
    "usage": "解释\"电导大的金属热导也大\"；用于由电导率估算热导率。注意特鲁德经典模型虽各自绝对值算错，比值却与此接近。",
    "src": "题 39"
   },
   {
    "no": "6.9",
    "name": "布洛赫——格律乃森电阻率定律（T⁵ 律）",
    "latex": [
     "\\rho \\propto \\left( \\frac{T}{\\Theta_{D}} \\right)^{5}\\int_{0}^{\\Theta_{D}/T}\\frac{x^{5}\\, dx}{\\left( e^{x} - 1 \\right)\\left( 1 - e^{- x} \\right)}\\ \\overset{\\ T \\ll \\Theta_{D}\\ }{\\rightarrow}\\ \\rho \\propto T^{5}"
    ],
    "symbols": "$\\rho$ 为电阻率（Ω·m）；低温下被激发声子波矢 $q_{\\max} \\sim k_{B}T/\\hslash v_{s}$ 很小且为小角散射。",
    "usage": "幂次分解 $T^{3} \\times T^{2} = T^{5}$：声子数目贡献 $T^{3}$（与比热同源）；动量弛豫效率因子 $1 - \\cos\\theta \\approx \\left( q/k_{F} \\right)^{2} \\propto T^{2}$。这解释了\"比热 $T^{3}$ 与电阻率 $T^{5}$ 幂指数之差为 2\"。",
    "src": "题 38"
   },
   {
    "no": "6.10",
    "name": "接触电势差",
    "latex": [
     "V_{A} - V_{B} = \\frac{E_{F}^{A} - E_{F}^{B}}{e} = \\frac{W_{B} - W_{A}}{e} > 0\\quad\\quad\\left( \\text{电子流动条件}\\ E_{F}^{A} > E_{F}^{B} \\right)"
    ],
    "symbols": "$E_{F}^{A},E_{F}^{B}$ 为两金属费米能级（eV，以同一零点计量）；$W_{A},W_{B}$ 为功函数（eV）；$e$ 为元电荷。",
    "usage": "电子自发地从费米能级高处流向低处，直至两费米能级（电化学势）相等；功函数小（费米能级高）的金属电位高、带正电。注意：玻尔兹曼统计无费米能级概念，其经典化学势 $\\mu^{cl} = - \\chi + k_{B}T\\ln\\left( n\\lambda_{T}^{3}/g \\right)$ 含温度因子，导出的接触势差随温度变化、与实验矛盾——————必须用费米统计。",
    "src": "题 35、题 46"
   }
  ]
 },
 {
  "chapter": "七、能带理论",
  "items": [
   {
    "no": "7.1",
    "name": "能带论的三大近似与单电子方程",
    "latex": [
     "\\left\\lbrack - \\frac{\\hslash^{2}}{2m}\\nabla^{2} + V_{eff}\\left( \\mathbf{r} \\right) \\right\\rbrack\\psi_{i}\\left( \\mathbf{r} \\right) = E_{i}\\,\\psi_{i}\\left( \\mathbf{r} \\right),\\quad\\quad V_{eff}\\left( \\mathbf{r} + \\mathbf{R}_{n} \\right) = V_{eff}\\left( \\mathbf{r} \\right)"
    ],
    "symbols": "$V_{eff}$ 为有效势（J，离子势场＋其他电子平均场）；$\\mathbf{R}_{n}$ 为晶格平移矢量（m）；$E_{i}$ 为单电子能级（J）。",
    "usage": "多体问题化简链条：绝热近似（离子质量 $M \\gg m_{e}$，视为固定）→ 单电子/平均场近似 → 周期势近似 → Bloch 电子与能带。是能带全部计算方法的出发点。",
    "src": "题 41、题 50"
   },
   {
    "no": "7.2",
    "name": "Bloch 定理",
    "latex": [
     "\\psi_{\\mathbf{k}}\\left( \\mathbf{r} \\right) = e^{i\\mathbf{k} \\cdot \\mathbf{r}}\\, u_{\\mathbf{k}}\\left( \\mathbf{r} \\right),\\quad\\quad u_{\\mathbf{k}}\\left( \\mathbf{r} + \\mathbf{R}_{n} \\right) = u_{\\mathbf{k}}\\left( \\mathbf{r} \\right)；\\quad\\quad\\text{等价形式}\\ \\ \\psi_{\\mathbf{k}}\\left( \\mathbf{r} + \\mathbf{R}_{n} \\right) = e^{i\\mathbf{k} \\cdot \\mathbf{R}_{n}}\\,\\psi_{\\mathbf{k}}\\left( \\mathbf{r} \\right)"
    ],
    "symbols": "$\\mathbf{k}$ 为简约波矢（m⁻¹），平移群不可约表示的标记；$u_{\\mathbf{k}}$ 为晶格周期函数；$\\hslash\\mathbf{k}$ 为准动量（kg·m/s），仅在相差倒格矢 $\\mathbf{G}$ 意义下守恒。",
    "usage": "证明思路：平移算符与 $\\widehat{H}$ 对易 → 共同本征态 → 本征值可乘性与幺正性给出 $e^{i\\mathbf{k} \\cdot \\mathbf{R}}$。取值原则：$\\mathbf{k}$ 与 $\\mathbf{k} + \\mathbf{G}$ 描述同一状态，故限制在第一布里渊区内（简约波矢）；周期性边界条件下 N 个原胞晶体恰有 N 个分立 k 值。",
    "src": "题 48"
   },
   {
    "no": "7.3",
    "name": "晶格周期性与能量倒格周期",
    "latex": [
     "E\\left( \\mathbf{k} \\right) = E\\left( \\mathbf{k} + \\mathbf{G} \\right)"
    ],
    "symbols": "$\\mathbf{G} = h\\mathbf{b}_{1} + k\\mathbf{b}_{2} + l\\mathbf{b}_{3}$ 为倒格矢（m⁻¹）。",
    "usage": "能带只需在第一布里渊区内标绘；跃迁选择定则 $\\mathbf{k}\\prime = \\mathbf{k} \\pm \\mathbf{G}$（准动量守恒可差倒格矢）。",
    "src": "题 48"
   },
   {
    "no": "7.4",
    "name": "群速度与电子平均速度",
    "latex": [
     "\\mathbf{v} = \\frac{1}{\\hslash}\\nabla_{\\mathbf{k}}E\\left( \\mathbf{k} \\right)\\quad\\quad\\left( \\text{一维}\\ v = \\frac{1}{\\hslash}\\frac{dE}{dk} \\right)"
    ],
    "symbols": "$\\mathbf{v}$ 为电子平均速度（m/s）；$E\\left( \\mathbf{k} \\right)$ 为能带函数（J）。",
    "usage": "电子平均速度不是 $\\hslash\\mathbf{k}/m$，必须对能带求梯度；区边界处 $E(k)$ 平坦 → $v = 0$（驻波、完全布拉格反射）。例（题 49）：$E(k) = \\frac{\\hslash^{2}}{ma^{2}}\\left( \\frac{7}{8} - \\cos ka + \\frac{1}{8}\\cos 2ka \\right)$ 给出 $v(k) = \\frac{\\hslash}{ma}\\left( \\sin ka - \\frac{1}{4}\\sin 2ka \\right)$。",
    "src": "题 49、题 53、题 62"
   },
   {
    "no": "7.5",
    "name": "有效质量",
    "latex": [
     "\\frac{1}{m^{*}} = \\frac{1}{\\hslash^{2}}\\frac{d^{2}E}{dk^{2}}\\ \\left( \\text{一维} \\right)，\\quad\\quad\\left( m^{* - 1} \\right)_{ij} = \\frac{1}{\\hslash^{2}}\\frac{\\partial^{2}E}{\\partial k_{i}\\,\\partial k_{j}}\\ \\left( \\text{张量} \\right)"
    ],
    "symbols": "$m^{*}$ 为有效质量（kg，可为负）；张量元单位 kg⁻¹；它把晶格周期势的作用折算进来，使 $a = F_{ext}/m^{*}$ 保持牛顿定律形式。",
    "usage": "带底曲率为正 → $m^{*} > 0$；带顶曲率为负 → $m^{*} < 0$（晶格转移给电子的动量与外力反向且占主导），带顶电子等价为空穴（电荷 $+ e$、质量 $\\left| m^{*} \\right|$）。例（题 49）：带底 $m^{*} = 2m$、带顶 $m^{*} = - \\frac{2}{3}m$。",
    "src": "题 49、题 62"
   },
   {
    "no": "7.6",
    "name": "紧束缚能带一般公式",
    "latex": [
     "E_{s}\\left( \\mathbf{k} \\right) = E_{s}^{at} + C_{s} - J\\sum_{\\mathbf{\\delta}}^{n.n.}e^{i\\mathbf{k} \\cdot \\mathbf{\\delta}}"
    ],
    "symbols": "$E_{s}^{at}$ 为孤立原子 s 能级（J）；$C_{s}$ 为晶体场引起的能级移位（J）；$J$ 为交叠积分（J，s 态 $J > 0$）；$\\mathbf{\\delta}$ 遍取最近邻格矢（m）。",
    "usage": "三步：① 列出全部最近邻格矢（FCC 12 个、BCC 8 个、二维三角格子 6 个）；② 分组求和化为余弦乘积（利用成对共轭项 $e^{ix} + e^{- ix} = 2\\cos x$）；③ 由极值定带底/带顶与带宽。",
    "src": "题 51、题 52、题 53"
   },
   {
    "no": "7.7",
    "name": "FCC / BCC / 二维三角格子的紧束缚能带（结果公式）",
    "latex": [
     "\\text{FCC（12 近邻）：}\\ E_{s}\\left( \\mathbf{k} \\right) = E_{0} - 4J\\left\\lbrack \\cos\\frac{k_{x}a}{2}\\cos\\frac{k_{y}a}{2} + \\cos\\frac{k_{y}a}{2}\\cos\\frac{k_{z}a}{2} + \\cos\\frac{k_{z}a}{2}\\cos\\frac{k_{x}a}{2} \\right\\rbrack",
     "\\text{BCC（8 近邻）：}\\ E\\left( \\mathbf{k} \\right) = E_{0} - 8J\\cos\\frac{k_{x}a}{2}\\cos\\frac{k_{y}a}{2}\\cos\\frac{k_{z}a}{2}",
     "\\text{二维三角格子（6 近邻）：}\\ E\\left( \\mathbf{k} \\right) = E_{0} - 2J\\cos\\left( k_{x}a \\right) - 4J\\cos\\frac{k_{x}a}{2}\\cos\\frac{\\sqrt{3}\\, k_{y}a}{2}"
    ],
    "symbols": "$E_{0} = E_{s}^{at} + C_{s}$（J）；$J$ 为交叠积分（J）；$a$ 为晶格常数（m）。",
    "usage": "带宽与有效质量：FCC 与 BCC 均为 $E_{0} - 12J$（或 $- 8J$）到 $E_{0} + 4J$（或 $+ 8J$）、带宽 $16J$，$k = 0$ 附近等能面为球面、$m^{*} = \\frac{\\hslash^{2}}{2Ja^{2}} > 0$，带顶 $m^{*} = - \\frac{\\hslash^{2}}{2Ja^{2}} < 0$；三角格子带宽 $9J$（带底 $E_{0} - 6J$、带顶 $E_{0} + 3J$），带底 $m_{xx}^{*} = m_{yy}^{*} = \\frac{\\hslash^{2}}{3Ja^{2}}$（六角对称保证各向同性），一般 k 处张量各向异性。",
    "src": "题 51、题 52、题 53"
   },
   {
    "no": "7.8",
    "name": "近自由电子近似：区边界能隙",
    "latex": [
     "E_{\\pm} = \\frac{E_{\\mathbf{k}}^{0} + E_{\\mathbf{k} - \\mathbf{G}}^{0}}{2} \\pm \\sqrt{\\left( \\frac{E_{\\mathbf{k}}^{0} - E_{\\mathbf{k} - \\mathbf{G}}^{0}}{2} \\right)^{2} + \\left| V_{\\mathbf{G}} \\right|^{2}}\\ \\overset{\\ \\text{区边界简并}\\ }{\\rightarrow}\\ E_{\\pm} = E^{0} \\pm \\left| V_{\\mathbf{G}} \\right|,\\quad\\quad E_{g} = 2\\left| V_{\\mathbf{G}} \\right|"
    ],
    "symbols": "$E_{\\mathbf{k}}^{0} = \\hslash^{2}k^{2}/2m$ 为自由电子能量（J）；$V_{\\mathbf{G}}$ 为周期势的倒格矢 $\\mathbf{G}$ 傅里叶分量（J）；$E_{g}$ 为能隙（J）。",
    "usage": "平面波展开 $\\psi_{\\mathbf{k}} = \\sum_{\\mathbf{G}}^{}c_{\\mathbf{k} - \\mathbf{G}}e^{i\\left( \\mathbf{k} - \\mathbf{G} \\right) \\cdot \\mathbf{r}}$ 代入薛定谔方程得久期方程；区边界处两自由电子态简并（$2\\mathbf{k} \\cdot \\mathbf{G} = G^{2}$），保留两分量解二阶行列式。每个不为零的 $V_{G}$ 在对应区边界\"劈开\"宽度 $2\\left| V_{G} \\right|$ 的能隙；$V_{G} = 0$（对称性禁戒）则无劈裂、能带交叉通过。波函数为驻波 $\\psi_{\\pm} \\propto e^{i\\mathbf{k} \\cdot \\mathbf{r}} \\pm e^{i\\left( \\mathbf{k} - \\mathbf{G} \\right) \\cdot \\mathbf{r}}$。",
    "src": "题 42、题 43、题 44、题 54"
   },
   {
    "no": "7.9",
    "name": "布拉格反射条件（区边界位置）",
    "latex": [
     "\\mathbf{k} \\cdot \\mathbf{G} = \\frac{G^{2}}{2}\\quad\\quad\\left( \\text{一维}\\ k = \\pm \\frac{\\pi}{a}, \\pm \\frac{2\\pi}{a},\\cdots \\right)"
    ],
    "symbols": "$\\mathbf{k}$ 为电子波矢（m⁻¹）；$\\mathbf{G}$ 为倒格矢（m⁻¹）；满足条件的 k 空间平面即布里渊区边界（布拉格平面）。",
    "usage": "定位禁带出现的位置（区边界/区面）；与 7.8 条联用判断\"哪个边界有无能隙\"：既要简并对存在（此条件），又要 $V_{G} \\neq 0$。例（题 54）：势 $V = - 4U\\cos\\frac{2\\pi x}{a}\\cos\\frac{2\\pi y}{a}$ 只含对角傅里叶分量 $V_{( \\pm 2\\pi/a, \\pm 2\\pi/a)} = - U$，故区边无缝、仅区角有能隙 $2U$。",
    "src": "题 43、题 44、题 54"
   },
   {
    "no": "7.10",
    "name": "金属 / 半导体 / 绝缘体的能带判据",
    "latex": [
     "\\text{金属} \\Leftrightarrow \\text{费米能级落在能带内部（部分填充带或带交叠）}；\\quad\\quad\\text{半导体/绝缘体} \\Leftrightarrow \\text{价带全满、导带全空，仅}\\ E_{g}\\ \\text{大小不同}"
    ],
    "symbols": "半导体 $E_{g} \\approx 0.1\\text{–}3\\ eV$（Si 1.12 eV、Ge 0.67 eV、GaAs 1.42 eV）；绝缘体 $E_{g} \\gtrsim 5\\ eV$（金刚石 5.5 eV）。",
    "usage": "满带不导电——————$E(k) = E( - k)$ 给出 $v(k) = - v( - k)$，电流成对抵消且满带内无空态可供重新分布；部分填充带导电——————外场使费米面电子获得 $\\Delta k = - eE\\Delta t/\\hslash$ 的同向增量。判据是\"费米面是否落在禁带中\"而非\"价电子数是否为偶数\"：Mg 因 3s 带与 3p 带交叠而为金属。",
    "src": "题 47"
   }
  ]
 },
 {
  "chapter": "八、其他（热膨胀、局域模、超导与磁性）",
  "items": [
   {
    "no": "8.1",
    "name": "热缺陷贡献的附加热膨胀系数",
    "latex": [
     "V(T) = V_{lat}(T) + n_{S}(T)\\,\\Omega,\\quad\\quad\\beta_{def} = \\frac{1}{V}\\frac{d\\left( n_{S}\\Omega \\right)}{dT} = \\frac{\\Omega N}{V} \\cdot \\frac{E_{S}}{k_{B}T^{2}}\\, e^{- E_{S}/k_{B}T}"
    ],
    "symbols": "$V_{lat}$ 为晶格（声子非简谐）膨胀部分体积（m³）；$n_{S}$ 为空位数（个）；$\\Omega$ 为原子体积（m³）；$\\beta_{def}$ 为缺陷附加体膨胀系数（K⁻¹）；$E_{S}$ 为空位形成能（J）。",
    "usage": "每形成一个肖特基缺陷（原子搬到表面）体积约增大一个原子体积；对温度求导并代入缺陷浓度公式。低温可忽略；高温（近熔点）浓度指数增长 → 热膨胀系数反常上翘。离子晶体肖特基对为 $n = Ne^{- E_{S}/2k_{B}T}$，附加项相应减半指数。弗仑克尔缺陷净体积变化小（可正可负）。",
    "src": "题 63"
   },
   {
    "no": "8.2",
    "name": "同位素质量缺陷的局域模频率",
    "latex": [
     "\\omega_{loc}^{2} = \\frac{4\\beta M}{M\\prime\\,(2M - M\\prime)} = \\frac{\\omega_{\\max}^{2}}{1 - \\left( 1 - \\frac{M\\prime}{M} \\right)^{2}},\\quad\\quad\\kappa = \\ln\\frac{2M - M\\prime}{M\\prime},\\quad\\quad u_{n} = u_{0}( - 1)^{|n|}e^{- \\kappa|n|}e^{- i\\omega_{loc}t}"
    ],
    "symbols": "$M$ 为基质原子质量（kg）；$M\\prime$ 为同位素缺陷质量（kg）；$\\beta$ 为近邻力常数（N/m）；$\\omega_{\\max} = 2\\sqrt{\\beta/M}$ 为完整链最高频率（rad/s）；$\\kappa$ 为局域化程度（m⁻¹，指数衰减常数）。",
    "usage": "设复波矢解 $u_{n} \\propto e^{- k(\\omega)|n|}$，局域模要求 $k(\\omega) = \\kappa + i\\pi$（相邻原子反相的指数衰减），联立缺陷处方程解出。存在条件：仅 $M\\prime < M$（轻同位素）才有带外局域模（$\\omega_{loc} > \\omega_{\\max}$）；重同位素只引起共振散射。极限校验：$M\\prime \\rightarrow M$ 时模融入带顶；$M\\prime \\ll M$ 时 $\\omega_{loc} \\rightarrow \\sqrt{2\\beta/M\\prime}$。",
    "src": "题 64、题 24"
   },
   {
    "no": "8.3",
    "name": "超导临界磁场与能隙",
    "latex": [
     "H_{c}(T) = H_{c}(0)\\left\\lbrack 1 - \\left( \\frac{T}{T_{c}} \\right)^{2} \\right\\rbrack,\\quad\\quad 2\\Delta \\approx 3.5\\, k_{B}T_{c},\\quad\\quad C_{es} \\propto e^{- \\Delta/k_{B}T}"
    ],
    "symbols": "$H_{c}$ 为临界磁场（A/m）；$T_{c}$ 为临界温度（K）；$\\Delta$ 为单粒子激发能隙之半（J，拆对需 $2\\Delta$）；$C_{es}$ 为超导态电子比热（J/K）。",
    "usage": "判断超导态被破坏的条件（超过 $H_{c}$ 或 $T_{c}$）；能隙的实验证据：单粒子隧道阈值 $eV = \\Delta$（N——I——S 结）、远红外拆对吸收边 $\\hslash\\omega = 2\\Delta$、低温比热指数下降。",
    "src": "题 56、题 58"
   },
   {
    "no": "8.4",
    "name": "BCS 理论主要定量结果",
    "latex": [
     "k_{B}T_{c} = 1.14\\,\\hslash\\omega_{D}\\, e^{- 1/N(0)V},\\quad\\quad\\frac{2\\Delta(0)}{k_{B}T_{c}} = 3.53,\\quad\\quad\\frac{\\Delta C\\left( T_{c} \\right)}{C_{n}\\left( T_{c} \\right)} \\approx 1.43"
    ],
    "symbols": "$N(0)$ 为费米面态密度（J⁻¹·m⁻³）；$V > 0$ 为电声有效吸引强度（J·m³）；$\\hslash\\omega_{D}$ 为德拜能量（J）；$\\Delta C/C_{n}$ 为 $T_{c}$ 处比热跳变与正常态比热之比（无量纲）。",
    "usage": "机制链条：交换虚声子产生有效吸引（同位素效应 $T_{c} \\propto M^{- 1/2}$ 的来源）→ 费米面上 $\\left( \\mathbf{k} \\uparrow , - \\mathbf{k} \\downarrow \\right)$ 结成库珀对 → 凝聚成相位相干宏观量子态、打开能隙。适用于弱耦合声子机制 s 波超导体；磁通量子 $\\Phi_{0} = h/2e$、约瑟夫森效应为配套的宏观量子结果。",
    "src": "题 56、题 57"
   },
   {
    "no": "8.5",
    "name": "顺磁与铁磁的磁化率温度依赖",
    "latex": [
     "\\chi = \\frac{C}{T}\\ \\left( \\text{居里定律} \\right)，\\quad\\quad\\chi = \\frac{C}{T - \\theta}\\ \\left( \\text{居里–外斯定律}，\\ T > T_{C} \\right)"
    ],
    "symbols": "$\\chi$ 为磁化率（无量纲，SI）；$C$ 为居里常数（K）；$\\theta$ 为外斯温度（K）；$T_{C}$ 为居里温度（K，$T < T_{C}$ 时铁磁自发磁化、有磁滞）。",
    "usage": "区分三类磁性：抗磁性 $\\chi < 0\\ \\left( - 10^{- 6} \\sim - 10^{- 5} \\right)$、来自感应磁矩（拉莫尔进动），基本与温度无关；顺磁性 $\\chi > 0\\ \\left( 10^{- 5} \\sim 10^{- 3} \\right)$、来自固有磁矩统计取向，服从居里（——外斯）定律，金属中另有近似与 T 无关的泡利顺磁；铁磁性来自量子交换作用，$T > T_{C}$ 转变为顺磁并服从居里——外斯定律。",
    "src": "题 60"
   }
  ]
 }
];