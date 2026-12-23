import React, { useMemo, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  ArrowRight, BadgeCheck, Bell, Bot, Building2, Calculator, Check, ChevronDown,
  CircleHelp, FileText, HeartPulse, Home, LockKeyhole, Menu, MessageCircle,
  Search, ShieldCheck, Sparkles, Star, UserRound, X, Zap
} from 'lucide-react'
import './styles.css'

type Product = {
  id: string; name: string; category: string; insurer: string; rating: number;
  price: string; priceNote: string; accent: string; icon: React.ReactNode;
  tags: string[]; description: string; features: string[]
}

const products: Product[] = [
  { id: 'health-plus', name: 'Sống khỏe chủ động', category: 'Sức khỏe', insurer: 'DBK Care', rating: 4.9, price: 'Từ 1.890.000đ', priceNote: '/ người / năm', accent: 'mint', icon: <HeartPulse size={22}/>, tags: ['Bán chạy', 'Nội trú'], description: 'Bảo vệ chi phí y tế toàn diện cho bạn và gia đình tại hơn 300 bệnh viện liên kết.', features: ['Bảo lãnh viện phí 24/7', 'Quyền lợi nội trú đến 500 triệu', 'Không cần khám sức khỏe'] },
  { id: 'auto-smart', name: 'Ô tô an tâm toàn diện', category: 'Ô tô', insurer: 'DBK Auto', rating: 4.8, price: 'Từ 1.250.000đ', priceNote: '/ xe / năm', accent: 'blue', icon: <Zap size={22}/>, tags: ['Online 100%', 'Ưu đãi 15%'], description: 'Bảo hiểm vật chất xe minh bạch, cứu hộ nhanh và giám định online.', features: ['Cứu hộ miễn phí 24/7', 'Bồi thường trong 3 ngày', 'Chọn gara yêu thích'] },
  { id: 'home-safe', name: 'Nhà mình bình an', category: 'Nhà cửa', insurer: 'DBK Home', rating: 4.7, price: 'Từ 690.000đ', priceNote: '/ năm', accent: 'violet', icon: <Home size={22}/>, tags: ['Phổ biến'], description: 'Bảo vệ ngôi nhà trước rủi ro cháy nổ, thiên tai và các sự cố bất ngờ.', features: ['Bảo vệ tài sản đến 2 tỷ', 'Phạm vi bảo hiểm linh hoạt', 'Tư vấn khảo sát miễn phí'] },
]

const navItems = ['Sản phẩm', 'So sánh', 'Tư vấn AI', 'Bồi thường', 'Kiến thức']

function AdminPreview({ onClose }: { onClose: () => void }) {
  return <div className="admin-overlay"><div className="admin-shell"><aside className="admin-side"><div className="admin-logo"><div className="brand-mark"><ShieldCheck size={18}/></div><strong>dbk admin</strong></div><div className="admin-nav"><span className="active"><Home size={15}/> Tổng quan</span><span><FileText size={15}/> Sản phẩm</span><span><Building2 size={15}/> Đối tác bảo hiểm</span><span><Calculator size={15}/> Báo giá & đơn hàng</span><span><ShieldCheck size={15}/> Hợp đồng</span><span><CircleHelp size={15}/> Bồi thường</span></div><button className="admin-close" onClick={onClose}><X size={15}/> Đóng quản trị</button></aside><div className="admin-main"><div className="admin-top"><div><small>THỨ HAI, 23 THÁNG 12, 2024</small><h2>Tổng quan vận hành</h2></div><div className="admin-user"><Bell size={17}/><span>Nguyễn Minh Anh · Quản trị viên</span></div></div><div className="admin-kpis"><div><small>Doanh thu tháng</small><strong>2.84 tỷ ₫</strong><em>+12.4% so với tháng trước</em></div><div><small>Đơn hàng mới</small><strong>486</strong><em>+8.2% so với tháng trước</em></div><div><small>Hợp đồng đang hiệu lực</small><strong>12,408</strong><em>+5.7% so với tháng trước</em></div><div><small>Hồ sơ cần xử lý</small><strong>28</strong><em className="warn">8 hồ sơ quá hạn SLA</em></div></div><div className="admin-columns"><div className="admin-table-card"><div className="admin-card-head"><div><h3>Đơn hàng gần đây</h3><small>Cập nhật theo thời gian thực</small></div><button>Xem tất cả <ArrowRight size={14}/></button></div><table><thead><tr><th>Mã đơn</th><th>Khách hàng</th><th>Sản phẩm</th><th>Trạng thái</th><th>Giá trị</th></tr></thead><tbody>{[['#DBK-240812','Trần Minh Khôi','Sống khỏe chủ động','Đã thanh toán','4.850.000₫'],['#DBK-240811','Lê Ngọc Anh','Ô tô an tâm toàn diện','Chờ phát hành','6.200.000₫'],['#DBK-240810','Nguyễn Hoàng Nam','Nhà mình bình an','Đã phát hành','1.890.000₫'],['#DBK-240809','Phạm Thu Hà','Sống khỏe chủ động','Đang tư vấn','—']].map(row => <tr key={row[0]}>{row.map((cell, i) => <td key={cell} className={i === 3 ? `status-${cell.replaceAll(' ','-')}` : ''}>{cell}</td>)}</tr>)}</tbody></table></div><div className="admin-chart-card"><div className="admin-card-head"><div><h3>Doanh thu theo tháng</h3><small>Đơn vị: triệu đồng</small></div><select><option>6 tháng gần nhất</option></select></div><div className="chart"><div className="chart-grid"><span>600</span><span>400</span><span>200</span><span>0</span></div><svg viewBox="0 0 330 180" preserveAspectRatio="none"><defs><linearGradient id="fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#8be4cf" stopOpacity=".45"/><stop offset="1" stopColor="#8be4cf" stopOpacity="0"/></linearGradient></defs><path d="M0,133 C30,115 45,128 67,101 S105,113 130,88 S170,95 195,62 S235,78 260,38 S300,44 330,18 L330,180 L0,180Z" fill="url(#fill)"/><path d="M0,133 C30,115 45,128 67,101 S105,113 130,88 S170,95 195,62 S235,78 260,38 S300,44 330,18" fill="none" stroke="#197b72" strokeWidth="3"/></svg><div className="chart-labels"><span>T7</span><span>T8</span><span>T9</span><span>T10</span><span>T11</span><span>T12</span></div></div></div></div></div></div></div>
}

function App() {
  const [activeNav, setActiveNav] = useState('Trang chủ')
  const [menuOpen, setMenuOpen] = useState(false)
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState<Product | null>(null)
  const [compare, setCompare] = useState<Product[]>([])
  const [toast, setToast] = useState('')
  const [chatOpen, setChatOpen] = useState(false)
  const [chatInput, setChatInput] = useState('')
  const [chatMessages, setChatMessages] = useState(['Xin chào! Tôi là trợ lý DBK. Bạn đang quan tâm loại bảo hiểm nào?'])
  const [quoteOpen, setQuoteOpen] = useState(false)
  const [adminOpen, setAdminOpen] = useState(false)

  const filtered = useMemo(() => products.filter(p => `${p.name} ${p.category}`.toLowerCase().includes(search.toLowerCase())), [search])
  const notify = (message: string) => { setToast(message); window.setTimeout(() => setToast(''), 2600) }
  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  const toggleCompare = (product: Product) => {
    setCompare(prev => prev.some(p => p.id === product.id) ? prev.filter(p => p.id !== product.id) : prev.length < 3 ? [...prev, product] : prev)
    notify(compare.some(p => p.id === product.id) ? 'Đã bỏ khỏi danh sách so sánh' : 'Đã thêm vào so sánh')
  }
  const sendChat = () => {
    if (!chatInput.trim()) return
    const input = chatInput.trim()
    setChatMessages(prev => [...prev, input, 'Tôi sẽ dựa trên tài liệu sản phẩm đã được DBK phê duyệt để gợi ý phù hợp. Bạn có thể bắt đầu bằng ngân sách hoặc nhu cầu bảo vệ của mình.'])
    setChatInput('')
  }

  return <div className="app-shell">
    <header className="topbar">
      <div className="container topbar-inner">
        <div className="brand" onClick={() => { setActiveNav('Trang chủ'); scrollTo('hero') }}>
          <div className="brand-mark"><ShieldCheck size={20}/></div>
          <div><strong>dbk<span> insurance</span></strong><small>SÀN BẢO HIỂM TRỰC TUYẾN</small></div>
        </div>
        <nav className={menuOpen ? 'nav open' : 'nav'}>
          {navItems.map(item => <button key={item} onClick={() => { setActiveNav(item); setMenuOpen(false); scrollTo(item === 'Sản phẩm' ? 'products' : item === 'So sánh' ? 'compare' : item === 'Tư vấn AI' ? 'ai' : 'support') }}>{item}</button>)}
        </nav>
        <div className="header-actions"><button className="icon-btn" aria-label="Thông báo"><Bell size={18}/></button><button className="login-btn" onClick={() => setAdminOpen(true)}><UserRound size={17}/> Admin demo</button><button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)}><Menu size={20}/></button></div>
      </div>
    </header>

    <main>
      <section id="hero" className="hero"><div className="container hero-grid">
        <div className="hero-copy"><div className="eyebrow"><Sparkles size={15}/> Bảo vệ thông minh, sống an tâm hơn</div><h1>Bảo hiểm đúng nhu cầu.<br/><em>Giá tốt mỗi ngày.</em></h1><p className="hero-sub">DBK giúp bạn tìm, so sánh và mua bảo hiểm minh bạch từ các đối tác uy tín — tất cả trong một trải nghiệm đơn giản.</p>
          <div className="hero-ctas"><button className="primary-btn" onClick={() => scrollTo('products')}>Khám phá sản phẩm <ArrowRight size={18}/></button><button className="text-btn" onClick={() => setChatOpen(true)}><MessageCircle size={18}/> Hỏi chuyên gia</button></div>
          <div className="trust-row"><div className="avatars"><span>HN</span><span>MA</span><span>TL</span><span>+</span></div><div><strong>Hơn 12.000+</strong><small>khách hàng đã an tâm cùng DBK</small></div></div>
        </div>
        <div className="hero-visual"><div className="orbit orbit-one"></div><div className="orbit orbit-two"></div><div className="shield-card"><div className="shield-glow"><ShieldCheck size={65}/></div><p>DBK PROTECT</p><strong>An tâm trong<br/>từng khoảnh khắc</strong><div className="shield-line"><span></span><span></span><span></span></div></div><div className="float-card float-rating"><Star size={17} fill="currentColor"/><div><strong>4.9/5</strong><small>Đánh giá khách hàng</small></div></div><div className="float-card float-claim"><div className="check-circle"><Check size={16}/></div><div><strong>Bồi thường nhanh</strong><small>Đã xử lý 98% hồ sơ</small></div></div></div>
      </div></section>

      <section className="search-strip"><div className="container search-inner"><div className="search-label"><Search size={19}/><div><strong>Tìm bảo hiểm phù hợp</strong><small>Nhập nhu cầu hoặc tên sản phẩm</small></div></div><div className="search-box"><Search size={18}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Ví dụ: bảo hiểm sức khỏe, ô tô..."/><button onClick={() => scrollTo('products')}>Tìm kiếm</button></div><button className="filter-link" onClick={() => setQuoteOpen(true)}>Báo giá nhanh <ArrowRight size={16}/></button></div></section>

      <section id="products" className="section container"><div className="section-heading"><div><div className="eyebrow">BẢO VỆ CHO MỌI ĐIỀU QUAN TRỌNG</div><h2>Sản phẩm nổi bật</h2><p>Chọn giải pháp phù hợp với cuộc sống của bạn</p></div><button className="outline-btn" onClick={() => notify('Đang tải toàn bộ danh mục sản phẩm')}>Xem tất cả <ArrowRight size={16}/></button></div>
        <div className="category-tabs"><button className="tab active">Tất cả</button><button className="tab">Sức khỏe</button><button className="tab">Ô tô</button><button className="tab">Nhà cửa</button><button className="tab">Du lịch</button></div>
        <div className="product-grid">{filtered.map(product => <article className="product-card" key={product.id}><div className={`product-top ${product.accent}`}><div className="product-icon">{product.icon}</div><span className="partner-label">{product.insurer}</span><div className="product-tags">{product.tags.map(tag => <span key={tag}>{tag}</span>)}</div></div><div className="product-body"><div className="product-title"><div><h3>{product.name}</h3><div className="rating"><Star size={14} fill="currentColor"/> {product.rating} <span>(128 đánh giá)</span></div></div><button className="more-btn" onClick={() => setSelected(product)}>•••</button></div><p>{product.description}</p><div className="price-row"><div><small>Phí tham khảo</small><strong>{product.price}</strong><small>{product.priceNote}</small></div><button className="card-arrow" onClick={() => setSelected(product)}><ArrowRight size={18}/></button></div><button className={compare.some(p => p.id === product.id) ? 'compare-btn selected' : 'compare-btn'} onClick={() => toggleCompare(product)}>{compare.some(p => p.id === product.id) ? <Check size={15}/> : <span className="plus">+</span>} So sánh sản phẩm</button></div></article>)}</div></section>

      <section className="why-section"><div className="container why-grid"><div><div className="eyebrow">VÌ SAO CHỌN DBK?</div><h2>Đơn giản hóa<br/><em>mọi quyết định</em></h2><p className="muted">Chúng tôi kết hợp công nghệ và sự tận tâm để bạn luôn chọn được bảo hiểm phù hợp nhất.</p><div className="feature-list"><div><div className="feature-icon"><Calculator size={19}/></div><div><strong>Minh bạch dễ hiểu</strong><p>So sánh quyền lợi và chi phí rõ ràng, không thuật ngữ khó hiểu.</p></div></div><div><div className="feature-icon"><BadgeCheck size={19}/></div><div><strong>Đối tác uy tín</strong><p>Sản phẩm được chọn lọc từ các doanh nghiệp bảo hiểm hàng đầu.</p></div></div><div><div className="feature-icon"><MessageCircle size={19}/></div><div><strong>Đồng hành 24/7</strong><p>Đội ngũ chuyên gia luôn sẵn sàng hỗ trợ khi bạn cần.</p></div></div></div></div><div className="why-art"><div className="glass-stat"><ShieldCheck size={24}/><strong>98%</strong><span>hồ sơ bồi thường<br/>được xử lý đúng hạn</span></div><div className="glass-stat stat-two"><LockKeyhole size={21}/><strong>100%</strong><span>thông tin được<br/>bảo mật an toàn</span></div><div className="abstract-shape"><div className="shape-ring"></div><div className="shape-core">DBK</div></div></div></div></section>

      <section id="ai" className="ai-section"><div className="container ai-card"><div className="ai-copy"><div className="ai-badge"><Bot size={18}/> DBK SMART ADVISOR</div><h2>Chưa biết chọn gì?<br/><em>Hỏi DBK ngay.</em></h2><p>Trợ lý AI của DBK lắng nghe nhu cầu, giải thích quyền lợi và giúp bạn tìm giải pháp phù hợp — dựa trên tài liệu sản phẩm đã được phê duyệt.</p><button className="light-btn" onClick={() => setChatOpen(true)}>Bắt đầu trò chuyện <ArrowRight size={17}/></button></div><div className="ai-preview"><div className="ai-preview-top"><span className="online-dot"></span><strong>DBK Assistant</strong><small>Đang trực tuyến</small></div><div className="bubble bot">Chào bạn! Tôi có thể giúp gì cho bạn hôm nay?</div><div className="bubble user">Tôi muốn tìm bảo hiểm sức khỏe cho gia đình</div><div className="bubble bot">Tuyệt vời! Hãy cho tôi biết số thành viên và ngân sách dự kiến nhé.</div><div className="ai-input"><span>Nhập câu hỏi của bạn...</span><ArrowRight size={17}/></div></div></div></section>

      <section id="compare" className="compare-section container"><div className="compare-banner"><div><div className="eyebrow">QUYẾT ĐỊNH SÁNG SUỐT HƠN</div><h2>So sánh để chọn<br/>điều tốt nhất</h2><p>Đặt các sản phẩm cạnh nhau và xem đâu là lựa chọn phù hợp với bạn.</p></div><button className="primary-btn" onClick={() => notify(compare.length ? `Đang mở bảng so sánh ${compare.length} sản phẩm` : 'Hãy chọn ít nhất một sản phẩm để so sánh')}>Mở bảng so sánh <ArrowRight size={18}/></button><div className="compare-stack"><div className="mini-product mint"><HeartPulse size={19}/></div><div className="mini-product blue"><Zap size={19}/></div><div className="mini-product violet"><Home size={19}/></div></div></div></section>

      <section id="support" className="support-section"><div className="container"><div className="section-heading"><div><div className="eyebrow">DBK LUÔN Ở BÊN BẠN</div><h2>Cần hỗ trợ? Chúng tôi sẵn sàng</h2></div></div><div className="support-grid"><div className="support-card"><div className="support-icon mint-bg"><FileText size={22}/></div><h3>Hỗ trợ bồi thường</h3><p>Gửi yêu cầu online, theo dõi trạng thái minh bạch.</p><button onClick={() => notify('Đã ghi nhận yêu cầu hỗ trợ bồi thường')}>Gửi yêu cầu <ArrowRight size={16}/></button></div><div className="support-card"><div className="support-icon blue-bg"><CircleHelp size={22}/></div><h3>Trung tâm trợ giúp</h3><p>Giải đáp nhanh các câu hỏi thường gặp về bảo hiểm.</p><button onClick={() => notify('Đang mở trung tâm trợ giúp')}>Xem câu hỏi <ArrowRight size={16}/></button></div><div className="support-card"><div className="support-icon violet-bg"><MessageCircle size={22}/></div><h3>Gặp chuyên gia</h3><p>Tư vấn 1:1 cùng chuyên gia bảo hiểm của DBK.</p><button onClick={() => setChatOpen(true)}>Đặt lịch tư vấn <ArrowRight size={16}/></button></div></div></div></section>
    </main>

    <footer><div className="container footer-grid"><div><div className="brand footer-brand"><div className="brand-mark"><ShieldCheck size={20}/></div><div><strong>dbk<span> insurance</span></strong><small>SÀN BẢO HIỂM TRỰC TUYẾN</small></div></div><p>Nền tảng bảo hiểm trực tuyến minh bạch và đáng tin cậy cho người Việt.</p></div><div><h4>Sản phẩm</h4><a>Sức khỏe</a><a>Ô tô</a><a>Nhà cửa</a><a>Du lịch</a></div><div><h4>Về DBK</h4><a>Giới thiệu</a><a>Đối tác</a><a>Tin tức & kiến thức</a><a>Liên hệ</a></div><div><h4>Hỗ trợ</h4><a>Trung tâm trợ giúp</a><a>Hướng dẫn bồi thường</a><a>Điều khoản sử dụng</a><a>Chính sách bảo mật</a></div></div><div className="container footer-bottom"><span>© 2024 DBK Insurance. Bảo lưu mọi quyền.</span><span>Giấy phép kinh doanh bảo hiểm trực tuyến đang cập nhật</span></div></footer>

    <button className="chat-fab" onClick={() => setChatOpen(true)}><MessageCircle size={21}/><span>Hỏi DBK</span></button>
    {chatOpen && <div className="chat-panel"><div className="chat-head"><div><strong><Bot size={18}/> DBK Assistant</strong><small><span className="online-dot"></span> Trợ lý AI theo tài liệu phê duyệt</small></div><button onClick={() => setChatOpen(false)}><X size={19}/></button></div><div className="chat-body">{chatMessages.map((m, i) => <div key={i} className={i % 2 ? 'bubble user' : 'bubble bot'}>{m}</div>)}</div><div className="chat-compose"><input value={chatInput} onChange={e => setChatInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && sendChat()} placeholder="Nhập câu hỏi..."/><button onClick={sendChat}><ArrowRight size={17}/></button></div></div>}
    {selected && <div className="modal-backdrop" onClick={() => setSelected(null)}><div className="product-modal" onClick={e => e.stopPropagation()}><button className="modal-close" onClick={() => setSelected(null)}><X size={19}/></button><div className={`modal-icon ${selected.accent}`}>{selected.icon}</div><div className="eyebrow">{selected.category.toUpperCase()} · {selected.insurer}</div><h2>{selected.name}</h2><p>{selected.description}</p><div className="modal-features">{selected.features.map(f => <div key={f}><Check size={16}/>{f}</div>)}</div><div className="modal-price"><small>Phí tham khảo</small><strong>{selected.price}</strong><span>{selected.priceNote}</span></div><button className="primary-btn full" onClick={() => { setSelected(null); setQuoteOpen(true) }}>Nhận báo giá ngay <ArrowRight size={18}/></button></div></div>}
    {quoteOpen && <div className="modal-backdrop" onClick={() => setQuoteOpen(false)}><div className="quote-modal" onClick={e => e.stopPropagation()}><button className="modal-close" onClick={() => setQuoteOpen(false)}><X size={19}/></button><div className="eyebrow">BÁO GIÁ NHANH</div><h2>Nhận tư vấn phù hợp</h2><p>Để lại thông tin, chuyên gia DBK sẽ liên hệ trong 15 phút làm việc.</p><div className="form-row"><input placeholder="Họ và tên"/><input placeholder="Số điện thoại"/></div><input placeholder="Bạn quan tâm loại bảo hiểm nào?"/><button className="primary-btn full" onClick={() => { setQuoteOpen(false); notify('Đã gửi yêu cầu. DBK sẽ liên hệ bạn sớm nhất!') }}>Gửi yêu cầu <ArrowRight size={18}/></button><small className="privacy-note"><LockKeyhole size={13}/> Thông tin của bạn được bảo mật theo chính sách DBK.</small></div></div>}
    {toast && <div className="toast"><Check size={17}/>{toast}</div>}
  </div>
}

createRoot(document.getElementById('root')!).render(<App />)


