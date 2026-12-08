"use client";

import { useMemo, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BriefcaseBusiness,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock3,
  Heart,
  Inbox,
  Layers3,
  MapPin,
  MessageCircle,
  PackageCheck,
  Plus,
  Search,
  ShieldCheck,
  Sparkles,
  Store,
  UsersRound,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

type View = "discover" | "my-shop" | "leads";
type Category = "全部" | "服务" | "资源" | "合作机会" | "案例";

type ShelfItem = {
  id: string;
  category: Exclude<Category, "全部">;
  title: string;
  owner: string;
  initials: string;
  role: string;
  city: string;
  description: string;
  tags: string[];
  proof: string;
  response: string;
  tone: "blue" | "orange" | "green" | "violet";
};

const categories: Category[] = ["全部", "服务", "资源", "合作机会", "案例"];

const shelfItems: ShelfItem[] = [
  {
    id: "content-diagnostic",
    category: "服务",
    title: "AI 内容诊断 · 60 分钟共创",
    owner: "周岚",
    initials: "周",
    role: "AI 内容实践者",
    city: "长沙",
    description: "一起理清内容服务的对象、表达和下一步验证动作，带走一页可执行的服务方案。",
    tags: ["内容服务", "AI 应用", "共创"],
    proof: "虚构演示资料",
    response: "示例回复节奏；未接入消息",
    tone: "blue",
  },
  {
    id: "shooting-spaces",
    category: "资源",
    title: "长沙本地拍摄场地清单",
    owner: "晴川",
    initials: "晴",
    role: "创作者社群组织者",
    city: "长沙",
    description: "包含 12 个适合访谈、口播和小型直播的场地，可交换拍摄协作或内容策划支持。",
    tags: ["场地资源", "资源互换", "拍摄"],
    proof: "虚构资源样例",
    response: "示例说明；不代表真实承诺",
    tone: "orange",
  },
  {
    id: "short-video",
    category: "合作机会",
    title: "专家 IP 栏目样片共创",
    owner: "林栖",
    initials: "林",
    role: "品牌与短视频主理人",
    city: "远程协作",
    description: "寻找 1 位剪辑伙伴，在 14 天内完成 3 支样片与一页交付复盘；明确版权和公开边界。",
    tags: ["短视频", "项目协作", "14 天"],
    proof: "虚构合作卡片",
    response: "示例时间；不会发送真实消息",
    tone: "green",
  },
  {
    id: "live-course",
    category: "案例",
    title: "7 天完成直播课最小验证",
    owner: "知雨",
    initials: "知",
    role: "知识产品设计师",
    city: "深圳",
    description: "从用户访谈、内容设计到第一次直播，完整保留验证路径、交付物和复盘摘要。",
    tags: ["知识产品", "验证案例", "复盘"],
    proof: "虚构案例条目",
    response: "示例内容；没有真实交付记录",
    tone: "violet",
  },
  {
    id: "prompt-library",
    category: "资源",
    title: "内容策划 Prompt 工作库",
    owner: "许澄",
    initials: "许",
    role: "自由品牌顾问",
    city: "上海",
    description: "一组经过真实项目迭代的内容策划工作流，可交换品牌诊断或项目协作机会。",
    tags: ["Prompt", "内容策略", "资源互换"],
    proof: "虚构资源样例",
    response: "示例说明；没有真实项目记录",
    tone: "blue",
  },
  {
    id: "coaching",
    category: "服务",
    title: "一人公司定位陪跑",
    owner: "阿野",
    initials: "野",
    role: "独立顾问",
    city: "杭州",
    description: "用三个小周期梳理你的服务对象、经营方向和首个可验证产品，不承诺收入结果。",
    tags: ["OPC 定位", "陪跑", "验证"],
    proof: "虚构服务卡片",
    response: "示例说明；不构成服务承诺",
    tone: "orange",
  },
];

const myShelf = [
  { type: "服务", title: "AI 内容诊断 · 60 分钟共创", note: "虚构演示 · 未接入咨询", icon: Sparkles, tone: "blue" },
  { type: "资源", title: "长沙本地拍摄场地清单", note: "虚构演示 · 未接入匹配", icon: Layers3, tone: "orange" },
  { type: "案例", title: "直播课最小验证复盘", note: "虚构演示条目", icon: BriefcaseBusiness, tone: "green" },
];

const leads = [
  { initials: "M", name: "Mia", title: "想咨询「AI 内容诊断共创」", message: "我刚开始做个人内容服务，想先梳理适合验证的服务形式。", time: "12 分钟前", type: "咨询合作", status: "待回复", tone: "blue" },
  { initials: "程", name: "程一", title: "申请资源互换：拍摄场地清单", message: "可提供 2 次短视频脚本策划，想交换本地拍摄场地信息。", time: "昨天", type: "资源互换", status: "待确认", tone: "orange" },
  { initials: "陈", name: "陈北", title: "邀请加入专家 IP 栏目样片共创", message: "希望用内容策划能力加入，不涉及付费或结算。", time: "周一", type: "合作邀请", status: "已查看", tone: "green" },
];

function CategoryBadge({ category }: { category: ShelfItem["category"] | string }) {
  const label = category === "合作机会" ? "合作" : category;
  return <span className={`market-type market-type-${category === "合作机会" ? "collab" : category}`}>{label}</span>;
}

function ShelfCard({ item, saved, onSave, onOpen }: { item: ShelfItem; saved: boolean; onSave: () => void; onOpen: () => void }) {
  return (
    <article className={`market-card market-card-${item.tone}`}>
      <div className="market-card-head">
        <div className="market-owner"><div className={`market-avatar avatar-${item.tone}`}>{item.initials}</div><div><strong>{item.owner}</strong><span>{item.role}</span></div></div>
        <Button variant="ghost" size="icon-sm" className={`save-button ${saved ? "saved" : ""}`} onClick={onSave} aria-label={saved ? `取消收藏 ${item.title}` : `收藏 ${item.title}`}><Heart size={17} fill={saved ? "currentColor" : "none"} /></Button>
      </div>
      <div className="market-card-content">
        <div className="market-card-labels"><CategoryBadge category={item.category} /><span className="market-location"><MapPin size={12} /> {item.city}</span></div>
        <h3>{item.title}</h3>
        <p>{item.description}</p>
        <div className="market-tags">{item.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
      </div>
      <div className="market-proof"><BadgeCheck size={15} /> {item.proof}</div>
      <div className="market-card-footer"><span><Clock3 size={13} /> {item.response}</span><button className="market-text-button" onClick={onOpen}>查看详情 <ArrowUpRight size={14} /></button></div>
    </article>
  );
}

function DiscoverView({ onOpen, onSetView }: { onOpen: (item: ShelfItem) => void; onSetView: (view: View) => void }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<Category>("全部");
  const [saved, setSaved] = useState<string[]>([]);
  const results = useMemo(() => shelfItems.filter((item) => {
    const matchesCategory = category === "全部" || item.category === category;
    const searchPool = `${item.title} ${item.owner} ${item.role} ${item.description} ${item.tags.join(" ")}`.toLowerCase();
    return matchesCategory && searchPool.includes(search.trim().toLowerCase());
  }), [category, search]);

  return (
    <>
      <section className="market-hero">
        <div className="market-hero-copy"><div className="market-kicker"><Store size={15} /> 星城创客 · OPC 个人超市</div><h1>把你的能力，<br />经营成被看见的机会。</h1><p>展示个人服务、资源、案例与合作机会的界面原型。当前条目、人物、数字和线索均为虚构演示样例。</p><div className="market-hero-points"><span><Check size={14} /> 可搜索与筛选</span><span><Check size={14} /> 不接在线交易</span><span><Check size={14} /> 交互不会联网保存</span></div></div>
        <div className="market-hero-side"><div className="side-orbit orbit-one" /><div className="side-orbit orbit-two" /><div className="market-stat-card"><span>示例个人档案</span><strong>6</strong><small>虚构服务、资源与案例</small></div><div className="market-stat-card offset"><span>演示线索</span><strong>3</strong><small>虚构内容；不会通知任何人</small></div></div>
      </section>

      <section className="market-search-panel" aria-label="查找能力与合作机会">
        <div className="market-search"><Search size={19} /><Input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="搜索服务、技能、资源、案例或创客" aria-label="搜索服务、技能、资源、案例或创客" /></div>
        <Button className="market-primary" onClick={() => onSetView("my-shop")}><Plus size={16} /> 开设我的超市</Button>
      </section>

      <section className="market-section">
        <div className="market-section-head"><div><div className="market-eyebrow">发现超市</div><h2>浏览服务、资源与合作样例</h2></div><span className="market-result-count">{results.length} 个演示条目</span></div>
        <div className="category-row" aria-label="按类型筛选">{categories.map((item) => <button key={item} className={`category-chip ${category === item ? "active" : ""}`} onClick={() => setCategory(item)}>{item}</button>)}</div>
        {results.length > 0 ? <div className="market-grid">{results.map((item) => <ShelfCard key={item.id} item={item} saved={saved.includes(item.id)} onSave={() => setSaved((current) => current.includes(item.id) ? current.filter((id) => id !== item.id) : [...current, item.id])} onOpen={() => onOpen(item)} />)}</div> : <div className="market-empty"><Search size={20} /><strong>没有匹配的条目</strong><span>换个关键词，或回到“全部”查看演示样例。</span><button className="market-text-button" onClick={() => { setSearch(""); setCategory("全部"); }}>清除筛选</button></div>}
      </section>

      <section className="market-banner"><div><div className="market-eyebrow" style={{ color: "#ffb579" }}>你的个人超市</div><h2>服务、资源、案例和合作需求，放在一个可信的货架上。</h2><p>每个公开条目都说明价值、适用对象、合作方式与证据。平台只协助找到合适的人，不做交易担保。</p></div><Button className="market-secondary" onClick={() => onSetView("my-shop")}><Store size={16} /> 看看我的超市</Button></section>
    </>
  );
}

function MyShopView({ onOpenPublish, onSetView, onNotify }: { onOpenPublish: () => void; onSetView: (view: View) => void; onNotify: (message: string) => void }) {
  return (
    <>
      <section className="shop-cover"><div className="shop-cover-top"><div className="market-kicker"><Store size={15} /> 我的 OPC 个人超市</div><span className="shop-status"><BadgeCheck size={14} /> 样例档案 · 未审核</span></div><div className="shop-profile"><div className="shop-avatar">周</div><div><h1>周岚的个人超市</h1><p>虚构演示人物 · 展示服务介绍与合作边界的页面样例。</p></div></div><div className="shop-cover-bottom"><div className="shop-cred"><strong>3</strong><span>样例案例</span></div><div className="shop-cred"><strong>2</strong><span>样例服务</span></div><div className="shop-cred"><strong>—</strong><span>无真实评价</span></div><Button className="market-secondary shop-contact" onClick={() => onNotify("公开主页预览尚未实现；当前展示的是本地样例界面。") }><MessageCircle size={16} /> 预览公开主页</Button></div></section>
      <section className="my-shop-layout"><div className="market-section shop-shelf-section"><div className="market-section-head"><div><div className="market-eyebrow">我的货架</div><h2>样例服务与内容</h2></div><Button className="market-primary" onClick={onOpenPublish}><Plus size={16} /> 试看发布表单</Button></div><div className="my-shelf-list">{myShelf.map((item) => { const Icon = item.icon; return <div className="my-shelf-row" key={item.title}><div className={`my-shelf-icon shelf-${item.tone}`}><Icon size={18} /></div><div className="my-shelf-copy"><CategoryBadge category={item.type} /><h3>{item.title}</h3><p>{item.note}</p></div><button className="market-text-button" onClick={() => onNotify("条目编辑未实现；当前按钮只展示界面交互。")}>查看编辑入口 <ChevronRight size={14} /></button></div>; })}</div></div><aside className="shop-side"><div className="side-card"><div className="side-card-head"><ShieldCheck size={18} /><h3>数据与公开范围</h3></div><p>当前页面仅含虚构样例，没有个人档案、真实经营记录或服务器存储。正式产品需增加登录、审核和权限控制。</p><button className="market-text-button" onClick={() => onNotify("公开范围管理尚未实现；此原型没有用户数据。")}>查看范围管理说明 <ChevronRight size={14} /></button></div><div className="side-card accent"><div className="side-card-head"><UsersRound size={18} /><h3>演示线索箱</h3></div><strong className="side-card-number">3 <span>条虚构线索</span></strong><p>样例只用于演示线索处理流程，不代表真实询问或业务机会。</p><button className="market-text-button" onClick={() => onSetView("leads")}>进入线索箱 <ArrowRight size={14} /></button></div></aside></section>
    </>
  );
}

function LeadsView({ onReply }: { onReply: () => void }) {
  return (
    <section className="leads-layout"><div className="leads-main"><div className="market-section-head"><div><div className="market-eyebrow">合作线索</div><h1>把每一次询问，变成清晰的下一步。</h1><p>这里是虚构线索的流程示意；查看与回复按钮不会发送消息。</p></div><span className="market-result-count">3 条样例</span></div><div className="lead-list">{leads.map((lead) => <article className="lead-row" key={lead.name}><div className={`lead-avatar lead-${lead.tone}`}>{lead.initials}</div><div className="lead-copy"><div className="lead-title"><strong>{lead.name}</strong><span className="lead-type">{lead.type}</span><span className="lead-time">{lead.time}</span></div><h3>{lead.title}</h3><p>{lead.message}</p></div><div className="lead-actions"><span className={`lead-status ${lead.status === "已查看" ? "muted" : ""}`}>{lead.status}</span><Button className="market-outline" onClick={onReply}>查看并回复</Button></div></article>)}</div></div><aside className="leads-side"><div className="side-card"><div className="side-card-head"><PackageCheck size={18} /><h3>流程提示</h3></div><div className="principle-list"><div><CheckCircle2 size={15} /> 先确认合作目标与边界</div><div><CheckCircle2 size={15} /> 再约定时间、交付与公开范围</div><div><CheckCircle2 size={15} /> 不在平台内支付或结算</div></div></div><div className="side-card accent"><div className="side-card-head"><Inbox size={18} /><h3>提醒功能示意</h3></div><p>尚未接入通知服务；不会创建提醒或向任何人发送信息。</p></div></aside></section>
  );
}

export default function HomePage() {
  const [view, setView] = useState<View>("discover");
  const [selected, setSelected] = useState<ShelfItem | null>(null);
  const [modal, setModal] = useState<"detail" | "publish" | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const notify = (message: string) => { setNotice(message); window.setTimeout(() => setNotice(null), 3800); };
  const openDetail = (item: ShelfItem) => { setSelected(item); setModal("detail"); };

  return (
    <main className="market-app">
      <header className="market-nav"><a className="market-brand" href="#top"><span className="market-brand-mark">X</span><span><strong>星城创客</strong><small>OPC 个人超市</small></span></a><Tabs value={view} onValueChange={(value) => setView(value as View)} className="market-nav-tabs"><TabsList><TabsTrigger value="discover">发现超市</TabsTrigger><TabsTrigger value="my-shop">我的超市</TabsTrigger><TabsTrigger value="leads" className="lead-tab">线索样例 <span>3</span></TabsTrigger></TabsList></Tabs><div className="market-nav-actions"><button className="market-text-button nav-help" onClick={() => notify("操作说明见仓库 README；此原型没有在线帮助服务。")}>使用说明</button><Button className="market-outline" onClick={() => { setView("my-shop"); }}>查看个人超市 <ArrowUpRight size={15} /></Button></div></header>

      <div className="market-page" id="top"><div className="demo-notice" role="status"><strong>交互原型 · 虚构演示数据</strong><span>搜索、筛选和收藏仅在当前页面生效；不连接后端，不保存到服务器，也不会发送消息。</span></div><Tabs value={view} onValueChange={(value) => setView(value as View)}><TabsContent value="discover"><DiscoverView onOpen={openDetail} onSetView={setView} /></TabsContent><TabsContent value="my-shop"><MyShopView onOpenPublish={() => setModal("publish")} onSetView={setView} onNotify={notify} /></TabsContent><TabsContent value="leads"><LeadsView onReply={() => notify("线索回复未接入；不会向对方发送任何信息。")} /></TabsContent></Tabs></div>

      <footer className="market-footer"><span>星城创客 · OPC 个人超市</span><span>只做能力展示与合作匹配，不提供在线支付、退款或平台结算。</span><span>演示数据 · 刷新恢复样例</span></footer>

      <Dialog open={modal !== null} onOpenChange={(open) => !open && setModal(null)}>
        <DialogContent className="market-dialog">
          {modal === "detail" && selected ? <><DialogHeader><div className="dialog-badge-row"><CategoryBadge category={selected.category} /><span className="market-location"><MapPin size={12} /> {selected.city}</span></div><DialogTitle>{selected.title}</DialogTitle><DialogDescription>虚构演示人物：{selected.owner} · {selected.role}</DialogDescription></DialogHeader><div className="dialog-detail"><p>{selected.description}</p><div className="dialog-detail-grid"><div><span>适合谁</span><strong>希望明确合作价值与边界的独立实践者</strong></div><div><span>合作方式</span><strong>正式产品需接入咨询表单和消息服务</strong></div><div><span>公开证据</span><strong>{selected.proof}</strong></div><div><span>回复节奏</span><strong>{selected.response}</strong></div></div><div className="dialog-note"><ShieldCheck size={15} /> 此原型不提供真实咨询、支付、担保、退款或收益结算。</div></div><DialogFooter><Button className="market-primary" onClick={() => { setModal(null); notify("咨询功能尚未接入；演示版不会发送消息。"); }}><MessageCircle size={16} /> 查看咨询流程</Button></DialogFooter></> : <><DialogHeader><DialogTitle>发布条目流程示意</DialogTitle><DialogDescription>演示表单只用于展示信息结构，不会提交或保存。</DialogDescription></DialogHeader><div className="publish-form"><label>条目名称<Input defaultValue="" placeholder="例如：AI 内容诊断 · 60 分钟共创" /></label><label>它能帮助谁解决什么问题？<textarea placeholder="说明价值与适用对象。当前输入只保留在页面内。" /></label><label>合作方式与边界<textarea defaultValue="提交咨询后协商范围与时间；不提供在线支付、退款或平台结算。" /></label><div className="dialog-note"><BadgeCheck size={15} /> 正式版本还需实现身份验证、审核、数据保存和公开范围控制。</div></div><DialogFooter><Button className="market-primary" onClick={() => { setModal(null); notify("未保存任何内容；正式版发布流程尚未实现。"); }}><Check size={16} /> 关闭演示表单</Button></DialogFooter></>}
        </DialogContent>
      </Dialog>
      {notice && <div className="market-toast" role="status"><CheckCircle2 size={16} /> {notice}</div>}
    </main>
  );
}
