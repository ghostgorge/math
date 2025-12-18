import { EducationLevel, Topic } from './types';

export const SYLLABUS: Topic[] = [
  // Junior High (初中)
  {
    id: 'jh-algebra',
    name: '数与代数',
    level: EducationLevel.JuniorHigh,
    concepts: ['实数的运算', '整式乘法与因式分解', '分式及其运算', '二次根式', '科学记数法']
  },
  {
    id: 'jh-equations',
    name: '方程与不等式',
    level: EducationLevel.JuniorHigh,
    concepts: ['一元一次方程', '二元一次方程组', '一元二次方程求根公式', '韦达定理', '一元一次不等式组', '分式方程']
  },
  {
    id: 'jh-functions',
    name: '函数基础',
    level: EducationLevel.JuniorHigh,
    concepts: ['一次函数与正比例函数', '反比例函数', '二次函数顶点式与图像', '函数的平移']
  },
  {
    id: 'jh-geometry',
    name: '平面几何',
    level: EducationLevel.JuniorHigh,
    concepts: ['勾股定理', '全等三角形判定', '相似三角形判定', '圆的周长与面积', '垂径定理', '圆周角定理', '多边形内角和']
  },
  {
    id: 'jh-stats',
    name: '统计与概率',
    level: EducationLevel.JuniorHigh,
    concepts: ['平均数、中位数与众数', '方差与标准差', '简单随机事件概率', '频率与概率']
  },

  // High School (高中)
  {
    id: 'hs-sets-funcs',
    name: '集合与函数',
    level: EducationLevel.HighSchool,
    concepts: ['集合的交并补运算', '函数的单调性与奇偶性', '复合函数', '函数的零点', '函数的最值']
  },
  {
    id: 'hs-elem-funcs',
    name: '基本初等函数',
    level: EducationLevel.HighSchool,
    concepts: ['指数函数图像与性质', '对数函数运算性质', '幂函数', '换底公式', '反函数']
  },
  {
    id: 'hs-trig',
    name: '三角函数',
    level: EducationLevel.HighSchool,
    concepts: ['同角三角函数关系', '诱导公式', '两角和与差的正弦余弦', '二倍角公式', '半角公式', '正弦定理与余弦定理', '辅助角公式', '三角函数图像变换']
  },
  {
    id: 'hs-sequence',
    name: '数列',
    level: EducationLevel.HighSchool,
    concepts: ['等差数列通项与求和', '等比数列通项与求和', '数列求和的裂项相消法', '错位相减法', '数学归纳法']
  },
  {
    id: 'hs-vectors',
    name: '平面与空间向量',
    level: EducationLevel.HighSchool,
    concepts: ['向量加减法与数乘', '平面向量的数量积', '向量共线与垂直的条件', '空间向量的坐标运算', '利用向量求空间角']
  },
  {
    id: 'hs-analytic-geo',
    name: '解析几何',
    level: EducationLevel.HighSchool,
    concepts: ['直线的点斜式方程', '点到直线的距离公式', '圆的标准方程', '椭圆的标准方程与性质', '双曲线的标准方程', '抛物线的标准方程', '直线与圆锥曲线的位置关系']
  },
  {
    id: 'hs-derivative',
    name: '导数及其应用',
    level: EducationLevel.HighSchool,
    concepts: ['导数的定义与几何意义', '基本初等函数的导数公式', '导数的四则运算', '复合函数求导', '利用导数研究函数单调性', '利用导数求极值与最值']
  },
  {
    id: 'hs-complex',
    name: '复数',
    level: EducationLevel.HighSchool,
    concepts: ['复数的四则运算', '复数的几何意义', '欧拉公式入门']
  },
  {
    id: 'hs-probability',
    name: '排列组合与概率',
    level: EducationLevel.HighSchool,
    concepts: ['排列与组合公式', '二项式定理', '条件概率', '全概率公式', '正态分布', '离散型随机变量的分布列']
  },

  // University (大学)
  {
    id: 'uni-limits',
    name: '极限与连续',
    level: EducationLevel.University,
    concepts: ['数列极限的定义', '两个重要极限', '无穷小量的比较', '闭区间上连续函数的性质', '夹逼定理']
  },
  {
    id: 'uni-diff',
    name: '一元函数微分学',
    level: EducationLevel.University,
    concepts: ['罗尔定理', '拉格朗日中值定理', '柯西中值定理', '洛必达法则', '泰勒公式 (Taylor Series)', '曲率与曲率半径']
  },
  {
    id: 'uni-int',
    name: '一元函数积分学',
    level: EducationLevel.University,
    concepts: ['牛顿-莱布尼茨公式', '换元积分法 (第一类/第二类)', '分部积分法', '广义积分', '定积分的应用(旋转体体积/弧长)']
  },
  {
    id: 'uni-space-geo',
    name: '空间解析几何',
    level: EducationLevel.University,
    concepts: ['平面与直线的方程', '二次曲面', '空间曲线的切线与法平面']
  },
  {
    id: 'uni-multi-diff',
    name: '多元函数微分学',
    level: EducationLevel.University,
    concepts: ['偏导数', '全微分', '多元复合函数求导', '隐函数求导', '梯度与方向导数', '拉格朗日乘数法']
  },
  {
    id: 'uni-multi-int',
    name: '重积分与线面积分',
    level: EducationLevel.University,
    concepts: ['二重积分(直角/极坐标)', '三重积分(柱面/球面坐标)', '第一类/第二类曲线积分', '格林公式', '第一类/第二类曲面积分', '高斯公式', '斯托克斯公式', '散度与旋度']
  },
  {
    id: 'uni-series',
    name: '无穷级数',
    level: EducationLevel.University,
    concepts: ['正项级数的审敛法', '交错级数与莱布尼茨判别法', '幂级数的收敛半径', '傅里叶级数']
  },
  {
    id: 'uni-ode',
    name: '常微分方程',
    level: EducationLevel.University,
    concepts: ['一阶线性微分方程', '伯努利方程', '二阶常系数齐次/非齐次线性微分方程', '可分离变量微分方程']
  },
  {
    id: 'uni-linear',
    name: '线性代数',
    level: EducationLevel.University,
    concepts: ['行列式的性质与计算', '矩阵的秩与逆', '向量组的线性相关性', '克拉默法则', '线性方程组解的结构', '特征值与特征向量', '相似矩阵与对角化', '施密特正交化', '二次型及其标准形']
  },
  {
    id: 'uni-prob',
    name: '概率论与数理统计',
    level: EducationLevel.University,
    concepts: ['贝叶斯公式', '常见分布(泊松/指数/正态)', '二维随机变量', '数学期望与方差', '协方差与相关系数', '切比雪夫不等式', '大数定律', '中心极限定理', '参数估计(矩估计/最大似然)']
  }
];
