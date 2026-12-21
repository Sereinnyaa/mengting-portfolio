import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, ArrowUpRight, FileDown, Github, Mail } from 'lucide-react'

const projects = [
  {
    id: '01',
    company: '阿里国际',
    title: '供应链答疑 Agent',
    role: 'AI 产品 · Agent · 评测体系',
    summary: '商家问的是同一个问题，换个发货场景，答案就可能变了。我把答错的对话一轮轮拆开看，找到遗漏的条件，再用原问题检验修改效果。',
    metrics: [['91%', '回答准确率'], ['65 → 82', '用户满意度'], ['+35pp', '质量提升']],
    visual: 'agent',
  },
  {
    id: '02',
    company: '阿里国际',
    title: '履约体验决策大脑',
    role: 'AI 产品 · 决策支持 · 策略闭环',
    summary: '系统显示订单已经恢复，买家为什么还在催？复盘重复咨询时，我发现买家更想知道包裹走到了哪一步、还要等多久。',
    metrics: [['买得到', '个性化方案'], ['送得到', '异常主动治理'], ['服务好', '体验持续优化']],
    visual: 'fulfillment',
  },
  {
    id: '03',
    company: '焦点科技',
    title: 'AI 洽谈助手',
    role: 'AI 产品 · 跨境 B2B · 快速原型',
    summary: '买家和供应商打过招呼，接下来聊什么？我把起订量、打样等问题放到输入框上方。每次给三条建议，买家可以改好再发。',
    metrics: [['理解', '商品与供应商语境'], ['辅助', '实时沟通决策'], ['迭代', '反馈驱动优化']],
    visual: 'focus',
  },
  {
    id: '04',
    company: '个人项目',
    title: '兜兜',
    role: 'iOS · 城市漫游 Personal Agent · 独立设计与开发',
    summary: '我常常走过一条街，才想起收藏过的店就在附近。如果兜兜知道店还开着，逛完也赶得上和朋友见面，就轻轻提醒我一下。',
    metrics: [['感知', '位置与可用时间'], ['提醒', '按紧迫程度分级'], ['记忆', '区分这次与平时']],
    visual: 'doudou',
    link: 'https://doudou-walk.pocketbay.app/',
    linkLabel: '了解兜兜',
  },
  {
    id: '05',
    company: '个人项目',
    title: 'TripSage',
    role: '旅行 Agent · RAG · 工具调用',
    summary: '“出发时间改到周五下午，其他照旧。”我想让差旅助手记住上次的偏好，也能随时改条件、查车次，顺手核对公司的报销规定。',
    metrics: [['规划', '完整差旅行程'], ['查询', '实时交通方案'], ['检索', '差旅政策知识']],
    visual: 'tripsage',
    link: 'https://tripsage.pocketbay.app/',
    linkLabel: '访问 TripSage',
  },
  {
    id: '06',
    company: '团队项目',
    title: 'AutoDeck',
    role: 'PPT Agent · 内容规划 · 自动生成',
    summary: '有人攒了一堆资料，有人只有一个题目。带队做 AutoDeck 时，我给这两种起点各留了一个入口，让用户先改大纲，再生成可以继续编辑的 PPT。',
    metrics: [['输入', '主题或文件'], ['规划', '演示叙事结构'], ['输出', '可编辑幻灯片']],
    visual: 'autodeck',
    link: 'https://github.com/Sereinnyaa/AutoDeck',
    linkLabel: '查看 AutoDeck 源码',
  },
]

const expertise = [
  ['01', 'Agent 交互', '改一次出发时间，哪些条件应该保留？我会把这些细节做进交互里，让人随时能改主意。'],
  ['02', 'RAG 与评测', '遇到答错的问题，我会顺着对话去查，看看是没找到资料、漏看了条件，还是用错了工具。'],
  ['03', '用户研究', '做洽谈助手时，我请买家聊了聊上次采购的经历，再对照聊天记录，找出对话停在哪一步。'],
  ['04', '快速原型', '有些问题点两下就明白了。比如改一趟车，直接改卡片和再说一句话，哪种更顺手？'],
  ['05', '实验分析', '推荐的问题有人点，也有人发。再往后看一周，买家和供应商有没有继续聊下去？'],
]

const traits = [
  ['好奇心强', '对没弄明白的事情，总想再往下追一层。'],
  ['目标导向', '比起“做了什么”，更习惯先想清楚“要解决什么”。'],
  ['沉稳细心', '对数据、逻辑和体验里的小问题比较敏感。'],
  ['复盘迭代', '做完不是结束，会回头看看哪里还能更好。'],
]

const galleryRows = [
  [
    ['assets/focus-assistant.webp', '焦点科技 AI 洽谈助手'],
    ['assets/qa-office.webp', '阿里国际办公经历'],
    ['assets/tripsage-home.webp', 'TripSage 首页'],
    ['assets/autodeck-output.webp', 'AutoDeck 生成结果'],
    ['assets/fulfillment-life.webp', '阿里国际团队活动'],
  ],
  [
    ['assets/qa-evaluation.webp', '答疑 Agent 评测归因体系'],
    ['assets/fulfillment-brain.webp', '履约体验决策大脑'],
    ['assets/tripsage-results.webp', 'TripSage 实时方案'],
    ['assets/focus-life-v2.webp', '焦点科技经历'],
    ['assets/autodeck-input.webp', 'AutoDeck 输入界面'],
  ],
]

function Fade({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.14 }} transition={{ duration: .7, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  )
}

function MagneticAvatar() {
  const [pose, setPose] = useState({ x: 0, y: 0, rotateX: 0, rotateY: 0 })

  useEffect(() => {
    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType && event.pointerType !== 'mouse') {
        setPose({ x: 0, y: 0, rotateX: 0, rotateY: 0 })
        return
      }

      const px = event.clientX / window.innerWidth
      const py = event.clientY / window.innerHeight
      const horizontalProgress = Math.max(-1, Math.min(1, (px - .5) * 2))
      const downwardProgress = Math.max(0, Math.min(1, (py - .2) / .8))

      setPose({
        x: horizontalProgress * 4,
        y: downwardProgress * 28,
        rotateX: (.5 - py) * 1.6,
        rotateY: horizontalProgress * 1.4,
      })
    }
    const onPointerLeave = () => setPose({ x: 0, y: 0, rotateX: 0, rotateY: 0 })
    window.addEventListener('pointermove', onPointerMove)
    document.documentElement.addEventListener('pointerleave', onPointerLeave)
    return () => {
      window.removeEventListener('pointermove', onPointerMove)
      document.documentElement.removeEventListener('pointerleave', onPointerLeave)
    }
  }, [])

  return (
    <motion.div
      className="avatar-shell"
      animate={pose}
      transition={{ type: 'spring', stiffness: 78, damping: 24, mass: .82 }}
    >
      <div className="avatar-glow" />
      <div className="orbit orbit-a"><i /><i /><i /></div>
      <div className="orbit orbit-b"><i /><i /></div>
      <img src="assets/hero-avatar-rimless-glasses.webp" alt="喻梦婷佩戴无边框眼镜的 3D 头像" />
    </motion.div>
  )
}

function ImageShowcase() {
  const section = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: section, offset: ['start end', 'end start'] })
  const rowOneX = useTransform(scrollYProgress, [0, 1], ['-4%', '-24%'])
  const rowTwoX = useTransform(scrollYProgress, [0, 1], ['-24%', '-4%'])
  return (
    <section className="image-showcase" ref={section} aria-label="项目与经历图片展示">
      {galleryRows.map((row, rowIndex) => (
        <motion.div className="showcase-row" style={{ x: rowIndex === 0 ? rowOneX : rowTwoX }} key={rowIndex}>
          {[...row, ...row].map(([src, alt], index) => (
            <figure key={`${src}-${index}`}>
              <img src={src} alt={alt} />
              <figcaption>{alt}</figcaption>
            </figure>
          ))}
        </motion.div>
      ))}
    </section>
  )
}

function MediaTile({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  return <figure className={className}><img src={src} alt={alt} /><figcaption>{alt}</figcaption></figure>
}

function DoudouFilm() {
  const player = useRef<HTMLVideoElement>(null)
  const [started, setStarted] = useState(false)
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    const video = player.current!
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) video.pause()
    })
    observer.observe(video)
    return () => observer.disconnect()
  }, [])
  return (
    <div className="doudou-film">
      <video ref={player} controls={started} playsInline preload="none" aria-label="兜兜产品概念片"
        src="https://doudou-walk.pocketbay.app/film.mp4"
        onError={() => setFailed(true)} />
      {failed ? <a href="https://doudou-walk.pocketbay.app/" target="_blank" rel="noreferrer">视频加载失败，前往项目页观看 ↗</a>
        : !started && <button onClick={() => {
          setStarted(true)
          player.current?.play().catch(() => setStarted(false))
        }}>
          <img src="assets/doudou.png" alt="" />
          <span>带上兜兜，随便走走。<small>▶　播放概念片</small></span>
        </button>}
    </div>
  )
}

function ProjectVisual({ type }: { type: string }) {
  if (type === 'doudou') return <DoudouFilm />
  if (type === 'agent') return <div className="project-media project-media-pair"><MediaTile className="media-photo" src="assets/qa-office.webp" alt="阿里国际经历" /><MediaTile className="media-screen" src="assets/qa-evaluation.webp" alt="答疑 Agent 评测归因体系" /></div>
  if (type === 'fulfillment') return <div className="project-media project-media-pair"><MediaTile className="media-photo" src="assets/fulfillment-life.webp" alt="阿里国际团队活动" /><MediaTile className="media-screen" src="assets/fulfillment-brain.webp" alt="履约体验决策大脑" /></div>
  if (type === 'focus') return <div className="project-media project-media-pair"><MediaTile className="media-photo" src="assets/focus-life-v2.webp" alt="焦点科技经历" /><MediaTile className="media-screen" src="assets/focus-assistant.webp" alt="AI 洽谈助手产品界面" /></div>
  if (type === 'tripsage') return <div className="project-media project-media-pair"><MediaTile className="media-screen" src="assets/tripsage-knowledge.webp" alt="个人差旅知识空间" /><MediaTile className="media-screen" src="assets/tripsage-results.webp" alt="实时差旅方案查询" /></div>
  return <div className="project-media project-media-pair"><MediaTile className="media-screen media-input" src="assets/autodeck-input.webp" alt="AutoDeck 主题输入" /><MediaTile className="media-screen" src="assets/autodeck-output.webp" alt="AutoDeck 幻灯片输出" /></div>
}

function ProjectCard({ project, index }: { project: typeof projects[number]; index: number }) {
  const slot = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: slot, offset: ['start end', 'end start'] })
  const scale = useTransform(scrollYProgress, [0, .34, .72, 1], [.965, 1, 1, .97])
  return (
    <div className="project-slot" ref={slot}>
      <motion.article style={{ scale, zIndex: index + 1 }} className="project-card">
        <header>
          <span className="project-number">{project.id}</span>
          <div className="project-title-block">
            <p>{project.company}</p><h3>{project.title}</h3><small>{project.role}</small>
            {project.link && <a className="project-link" href={project.link} target="_blank" rel="noreferrer">{project.linkLabel}<ArrowUpRight /></a>}
          </div>
        </header>
        <div className="project-body">
          <div className="project-copy">
            <p>{project.summary}</p>
            <div className="metric-row">{project.metrics.map(([value, label]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}</div>
          </div>
          <ProjectVisual type={project.visual} />
        </div>
      </motion.article>
    </div>
  )
}

export default function App() {
  useEffect(() => {
    const onPointer = (event: PointerEvent) => {
      document.documentElement.style.setProperty('--mx', `${event.clientX}px`)
      document.documentElement.style.setProperty('--my', `${event.clientY}px`)
    }
    window.addEventListener('pointermove', onPointer)
    return () => window.removeEventListener('pointermove', onPointer)
  }, [])

  return (
    <main>
      <div className="cursor-glow" />
      <section className="hero" id="top">
        <nav>
          <a href="#about">ABOUT</a>
          <a href="#expertise">SKILLS</a>
          <a href="#projects">PROJECTS</a>
          <a href="#contact">CONTACTS</a>
        </nav>
        <motion.div className="hero-title" initial={{ opacity: 0, y: 52 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}>
          <h1>HI, I'M MENGTING</h1>
        </motion.div>
        <MagneticAvatar />
        <motion.div className="hero-bottom" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: .8, delay: .75 }}>
          <div><b>AI PM</b><p>保持好奇，在有趣的事情上，<br />做长期有价值的事。</p></div>
        </motion.div>
        <a className="scroll-cue" href="#showcase"><ArrowDown size={17} /> 向下探索</a>
      </section>

      <div id="showcase"><ImageShowcase /></div>

      <section className="about" id="about">
        <div className="section-index">01 / 关于我</div>
        <Fade><h2>被好奇心驱动的<br /><em>AI 产品玩家</em></h2></Fade>
        <div className="player-profile">
          <Fade className="player-intro">
            <p className="profile-label">玩家档案 / PLAYER PROFILE</p>
            <h3>喻梦婷 <span>· LV.24</span></h3>
            <div className="main-quest">
              <small>当前主线</small>
              <strong>AI 产品经理</strong>
              <p>一个被好奇心推动前进的 AI 产品 er，既在意数据和逻辑，也在意审美和体验。</p>
            </div>
            <p className="player-background">本科在中国海洋大学学计算机，现在在东南大学读电子信息硕士。做过失语症康复训练的人机交互研究，也在阿里国际和焦点科技做过 AI 产品实习。</p>
            <div className="edu-tags"><span>国家奖学金</span><span>CCF-B 一作</span><span>IELTS 7.5</span></div>
          </Fade>
          <Fade className="trait-panel" delay={.1}>
            <p className="profile-label">角色特质 / TRAITS</p>
            <div className="trait-grid">
              {traits.map(([title, description], index) => <article key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{description}</p></article>)}
              <article className="hidden-trait"><span>隐藏属性</span><h3>ENFJ</h3><p>仅供彩蛋，不作使用说明书。</p></article>
            </div>
          </Fade>
        </div>
      </section>

      <section className="expertise" id="expertise">
        <div className="section-index dark">02 / 能力</div>
        <Fade><h2>我在做什么</h2></Fade>
        <div className="expertise-list">
          {expertise.map(([n, title, description], i) => <Fade key={n} delay={i * .04} className="expertise-item"><span>{n}</span><h3>{title}</h3><p>{description}</p><ArrowUpRight /></Fade>)}
        </div>
      </section>

      <section className="projects" id="projects">
        <div className="section-index">03 / 代表项目</div>
        <Fade><div className="projects-heading"><h2>项目案例</h2><p>实习里遇到的难题，还有独立开发和团队合作的作品。</p></div></Fade>
        <div className="project-stack">{projects.map((project, index) => <ProjectCard key={project.id} project={project} index={index} />)}</div>
      </section>

      <footer id="contact">
        <div className="section-index">04 / 联系我</div>
        <Fade><p className="availability"><i /> 正在寻找 AI 产品相关机会</p><h2>一起把有趣的事，<br />做成 <em className="value-word">长期有价值</em> 的产品</h2></Fade>
        <div className="footer-links">
          <a href="mailto:nyaaserein@163.com"><Mail /> 邮箱/nyaaserein@163.COM <ArrowUpRight /></a>
          <a href="https://github.com/Sereinnyaa" target="_blank" rel="noreferrer"><Github /> GITHUB / SEREINNYAA <ArrowUpRight /></a>
          <a href="resume/mengting-yu-ai-pm.pdf" download="喻梦婷_AI产品经理_简历.pdf"><FileDown /> 下载简历 / RESUME <ArrowUpRight /></a>
        </div>
        <div className="footer-bottom"><span>© 2026 喻梦婷</span><a href="#top">返回顶部 ↑</a><span>Stay Curious, Keep Building</span></div>
      </footer>
    </main>
  )
}
