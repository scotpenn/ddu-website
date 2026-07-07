# -*- coding: utf-8 -*-
from ddu_engine import *

MX = 130  # 左右边距

def header(d, kick, title, sub=None, y=118):
    kicker(d, MX, y, kick)
    d.text((MX, y+42), title, font=bold(58), fill=INK, anchor="la")
    if sub:
        d.text((MX, y+128), sub, font=reg(30), fill=MUTE, anchor="la")

def chip(d, x, y, text, fg, bg, pad=(26,14), fsize=26):
    f = bold(fsize)
    w = tlen(d, text, f)
    rrect(d, [x, y, x+w+pad[0]*2, y+f.size+pad[1]*2], r=(f.size+pad[1]*2)//2, fill=bg)
    d.text((x+pad[0], y+pad[1]), text, font=f, fill=fg, anchor="la")
    return x+w+pad[0]*2

# ============ 01 封面 ============
def s01():
    img, d = canvas(INK)
    vgrad(img, (12,52,58), (9,38,44)); d = ImageDraw.Draw(img)
    # 右侧复利飞轮弧线装饰
    import math
    cx, cy = 1520, 540
    for i,(rad,col,wd) in enumerate([(300,MINT,10),(230,GOLD,8),(160,(60,120,120),6)]):
        d.arc([cx-rad, cy-rad, cx+rad, cy+rad], start=120+i*20, end=360+i*20, fill=col, width=wd)
    for ang,rr,cc in [(300,300,MINT),(320,230,GOLD)]:
        a=math.radians(ang); px=cx+rr*math.cos(a); py=cy+rr*math.sin(a)
        d.ellipse([px-13,py-13,px+13,py+13], fill=cc)
    logo(d, MX, 150, scale=1.15, light=True)
    d.text((MX, 430), "复利资产营销", font=serif(104), fill=CARD, anchor="la")
    d.text((MX, 566), "数字营销服务手册", font=bold(64), fill=MINT, anchor="la")
    d.line([(MX, 700),(MX+120,700)], fill=GOLD, width=5)
    para(d, (MX, 730),
         "我们不卖一次性的点击与流量。\n我们为你构建会「复利」的营销资产——口碑、搜索、受众、品牌。",
         reg(32), (206,224,222), 720, 50)
    d.text((MX, H-70), "Compounding Asset Marketing · 数字营销服务与报价", font=reg(24), fill=(150,182,182), anchor="lm")
    save(img, "01_封面.png")

# ============ 02 核心理念 ============
def s02():
    img, d = canvas(PAPER)
    header(d, "核心理念  THE BIG IDEA", "营销是「造资产」，不是「买流量」")
    top=340; cw=760; ch=520; gap=60; lx=MX; rx=MX+cw+gap
    # 左卡：买流量
    rrect(d, [lx, top, lx+cw, top+ch], 28, fill=CARD, outline=LINE, width=2)
    d.text((lx+48, top+44), "多数做法：买流量", font=bold(36), fill=SLATE, anchor="la")
    d.text((lx+48, top+104), "花钱 → 有点击 → 停钱 → 归零", font=reg(28), fill=MUTE, anchor="la")
    yy=top+180
    for t in ["按点击 / CPC 付费，钱停了效果就停","流量是租来的，从不属于你","预算是无底洞，越投越贵","换个 agency，什么都没沉淀下来"]:
        d.ellipse([lx+48, yy+8, lx+48+14, yy+22], fill=(210,120,110))
        para(d,(lx+82, yy), t, reg(27), SLATE, cw-140, 40); yy+=78
    # 右卡：造资产（高亮）
    rrect(d, [rx, top, rx+cw, top+ch], 28, fill=INK)
    chip(d, rx+48, top+40, "DDU 的做法", INK, GOLD)
    d.text((rx+48, top+112), "构建复利资产", font=bold(36), fill=CARD, anchor="la")
    d.text((rx+48, top+170), "投入 → 资产增长 → 持续产出 → 自带复利", font=reg(27), fill=MINT, anchor="la")
    yy=top+250
    for t in ["口碑：真实好评越滚越厚，形成护城河","搜索：排名与内容持续带来免费新客","受众：自有渠道与名单，随时可触达","品牌：认知与信任沉淀，降低获客成本"]:
        d.ellipse([rx+48, yy+8, rx+48+14, yy+22], fill=MINT)
        para(d,(rx+82, yy), t, reg(27), (222,236,234), cw-140, 40); yy+=64
    # 底部一句话
    d.text((W//2, top+ch+66), "付费投流不是主角——它是助推飞轮、买时间的「引子」。",
           font=bold(32), fill=INK, anchor="mm")
    footer(d, 2)
    save(img, "02_核心理念.png")

# ============ 03 为什么复利 ============
def s03():
    img, d = canvas(PAPER)
    header(d, "底层逻辑  WHY IT COMPOUNDS", "资产会复利，不打理会衰减")
    # 左：飞轮示意
    import math
    cx, cy = 560, 640
    d.ellipse([cx-210,cy-210,cx+210,cy+210], outline=MINT, width=8)
    steps=["更多好评","搜索更靠前","更多新客","口碑更强"]
    for i,s in enumerate(steps):
        a=math.radians(-90+i*90)
        px=cx+210*math.cos(a); py=cy+210*math.sin(a)
        d.ellipse([px-70,py-70,px+70,py+70], fill=INK)
        para(d,(px,py-18), s, bold(24), CARD, 130, 30, anchor="mm")
    for i in range(4):
        ang=-90+i*90+45
        a=math.radians(ang)
        px=cx+210*math.cos(a); py=cy+210*math.sin(a)
        tri(d, px, py, ang+90, 20, GOLD)
    d.text((cx, cy-6), "复利", font=serif(48), fill=INK, anchor="mm")
    d.text((cx, cy+44), "飞轮", font=reg(28), fill=MUTE, anchor="mm")
    d.text((cx, cy+308), "转得越久，越省力、越难被追上", font=reg(26), fill=MUTE, anchor="mm")
    # 右：三点要义
    rx=1060; rw=730; yy=330
    pts=[("会复利","口碑 / 搜索 / 品牌是「资产」——每月的投入叠加在上一月之上，不是从零再来。", MINT),
         ("会衰减","资产不打理就会退步：评论变旧、排名下滑、内容过时。这正是「月度服务」真正卖的东西。", GOLD),
         ("需助推","长期建资产 + 约 40% 付费激活（Binet & Field 60:40）——付费买的是「时间」，加速飞轮起转。", TEAL)]
    for t,body,c in pts:
        rrect(d, [rx, yy, rx+rw, yy+188], 24, fill=CARD, outline=LINE, width=2)
        d.rounded_rectangle([rx, yy, rx+12, yy+188], radius=6, fill=c)
        d.text((rx+48, yy+34), t, font=bold(36), fill=INK, anchor="la")
        para(d,(rx+48, yy+96), body, reg(26), SLATE, rw-90, 38)
        yy+=214
    footer(d, 3)
    save(img, "03_为什么复利.png")

# ============ 04 两层打法 ============
def s04():
    img, d = canvas(PAPER)
    header(d, "服务框架  HOW WE WORK", "两层打法：基座层 + 战役层")
    top=330
    # 基座层（宽底座）
    bw=W-2*MX
    rrect(d, [MX, top, MX+bw, top+250], 26, fill=INK)
    chip(d, MX+44, top+38, "基座层 FOUNDATION", INK, MINT)
    d.text((MX+44, top+108), "被搜到 · 够快 · 可信 · 能承接", font=bold(40), fill=CARD, anchor="la")
    d.text((MX+44, top+172), "可标准化、可复制、结果确定——你每个月稳定现金流的地基。", font=reg(28), fill=(200,224,220), anchor="la")
    # 战役层（骑在上面）
    ct=top+300; cw2=W-2*MX
    rrect(d, [MX, ct, MX+cw2, ct+230], 26, fill=CARD, outline=GOLD, width=3)
    chip(d, MX+44, ct+34, "战役层 CAMPAIGN", CARD, GOLD)
    d.text((MX+44, ct+100), "针对特定人群 · 特定时点的获客爆发", font=bold(38), fill=INK, anchor="la")
    d.text((MX+44, ct+160), "靠市场洞察、高溢价、项目制——骑在基座之上，没有地基会漏水。", font=reg(28), fill=SLATE, anchor="la")
    # 连接箭头
    tri(d, W//2-108, top+278, -90, 16, GOLD)
    d.text((W//2-84, top+268), "骑在基座之上", font=bold(26), fill=GOLD, anchor="lm")
    footer(d, 4)
    save(img, "04_两层打法.png")

# ============ 05 工作模块 ============
def s05():
    img, d = canvas(PAPER)
    header(d, "工作模块  WHAT'S INSIDE", "八大支柱，覆盖获客全链路")
    mods=[("网站","Next.js 双语多页站\n技术底座 + 安全托管"),
          ("SEO / GEO","搜索排名 + AI 搜索优化\n持续内容产出"),
          ("付费广告 PPC","高意图本地词 always-on\n转化追踪与优化"),
          ("Google 商家 · 评论","GBP 优化 + 评论获取\n真实口碑护城河"),
          ("社媒","小红书 / 微信内容\n触达华人与本地"),
          ("CRO 转化优化","落地页 / 预约漏斗\n持续 A/B 测试"),
          ("品牌视觉","Logo / 视觉规范\n双语语调统一"),
          ("数据 · 月报","GA4 + 呼叫追踪\n每月可见交付物")]
    cols=4; cw=396; ch=250; gx=28; gy=34; x0=MX; y0=340
    for i,(t,b) in enumerate(mods):
        r,c=divmod(i,cols)
        x=x0+c*(cw+gx); y=y0+r*(ch+gy)
        rrect(d,[x,y,x+cw,y+ch],22,fill=CARD,outline=LINE,width=2)
        d.rounded_rectangle([x,y,x+cw,y+8],radius=6,fill=MINT if i%2==0 else GOLD)
        d.text((x+34,y+42), f"{i+1:02d}", font=bold(30), fill=(MINT_D if i%2==0 else GOLD), anchor="la")
        d.text((x+34,y+96), t, font=bold(32), fill=INK, anchor="la")
        para(d,(x+34,y+150), b, reg(24), MUTE, cw-64, 34)
    footer(d, 5)
    save(img, "05_工作模块.png")

# ============ 06 建设费 ============
def s06():
    img, d = canvas(PAPER)
    header(d, "报价 · 第一步  ONE-TIME BUILD", "一次性建设费")
    # 大价格卡
    top=340; cw=760
    rrect(d,[MX,top,MX+cw,top+560],28,fill=INK)
    d.text((MX+56,top+56), "全新网站与数字地基", font=bold(38), fill=CARD, anchor="la")
    d.text((MX+56,top+150), "$3,800", font=bold(120), fill=GOLD, anchor="la")
    d.text((MX+56+tlen(d,'$3,800',bold(120))+20, top+236), "CAD", font=reg(38), fill=MINT, anchor="la")
    d.line([(MX+56,top+310),(MX+cw-56,top+310)], fill=(40,90,96), width=2)
    d.text((MX+56,top+336), "一次投入，长期使用——利润重心放在月度服务。", font=reg(26), fill=(200,224,220), anchor="la")
    d.text((MX+56,top+470), "指示价，可按具体范围调整", font=reg(24), fill=MINT, anchor="la")
    # 右侧包含清单
    rx=MX+cw+60; rw=W-MX-rx
    d.text((rx,top+8), "建设费含：", font=bold(34), fill=INK, anchor="la")
    items=["Next.js 双语多页站（无头 CMS，可自主更新）","技术 SEO + 结构化数据（含 GEO 打底）",
           "Google 商家（GBP）认领与优化","GA4 + 呼叫追踪 + 转化埋点","《双语看牙指南》抓手基础版",
           "Cloudflare 安全防护 + 自动备份"]
    yy=top+80
    for t in items:
        d.text((rx,yy+2), "✓", font=bold(30), fill=MINT_D, anchor="la")
        yy=para(d,(rx+48,yy), t, reg(27), SLATE, rw-48, 40)+30
    footer(d, 6)
    save(img, "06_建设费.png")

# ============ 07 三档报价 ============
def s07():
    img, d = canvas(PAPER)
    header(d, "报价 · 月度  MONTHLY RETAINER", "三档月度服务，随需升降")
    tiers=[("基础","$900",["GBP 管理 + 评论回复","评论邀请（月 5–8 条）","基础本地 SEO","托管 + 安全防护 + 监控","月报 ×1"], False),
           ("成长","$1,800",["含「基础」全部","每 3 个月含 1 个战役","内容：月 2 篇博客 / FAQ","社媒：周 3 帖（小红书+微信）","评论冲刺（月 10–15 条）","记分牌月报 + 季度复盘"], True),
           ("领先","$3,200",["含「成长」全部","社媒：周 5 帖 + 月 2 视频","CRO 转化持续优化","付费广告管理（广告费另计）","优先支持"], False)]
    top=326; cw=540; gap=30; ch=624
    for i,(name,price,feats,rec) in enumerate(tiers):
        x=MX+i*(cw+gap)
        if rec:
            rrect(d,[x,top-24,x+cw,top+ch+24],28,fill=INK)
            fg=CARD; fc=(210,232,228); pc=GOLD; hd=MINT
            chip(d, x+cw-190, top-6, "★ 推荐", INK, GOLD, fsize=24)
        else:
            rrect(d,[x,top,x+cw,top+ch],28,fill=CARD,outline=LINE,width=2); fg=INK; fc=SLATE; pc=INK; hd=MINT_D
        d.text((x+46,top+40), name, font=bold(40), fill=fg, anchor="la")
        d.text((x+46,top+108), price, font=bold(76), fill=pc, anchor="la")
        d.text((x+46+tlen(d,price,bold(76))+14, top+156), "/月 CAD", font=reg(26), fill=(MINT if rec else MUTE), anchor="la")
        d.line([(x+46,top+210),(x+cw-46,top+210)], fill=(50,96,102) if rec else LINE, width=2)
        yy=top+238
        for t in feats:
            d.text((x+46,yy+2),"✓",font=bold(26),fill=hd,anchor="la")
            yy=para(d,(x+84,yy), t, reg(25), fc, cw-120, 36)+22
    d.text((W//2, top+ch+52), "战役只对「成长」及以上开放 · 淡季可降档维持资产、旺季再升档打战役",
           font=reg(26), fill=MUTE, anchor="mm")
    footer(d, 7)
    save(img, "07_三档报价.png")

# ============ 08 战役模型 ============
def s08():
    img, d = canvas(PAPER)
    header(d, "战役层  CAMPAIGN MODEL", "在旺季，集中火力打一场获客战")
    # 左：什么是战役
    lx=MX; lw=820; top=336
    rrect(d,[lx,top,lx+lw,top+560],26,fill=CARD,outline=LINE,width=2)
    d.text((lx+46,top+40),"什么是一场「战役」", font=bold(36), fill=INK, anchor="la")
    flow=["锁定人群：特定时点的高价值新客","市场洞察：为这次人群现做研究","主渠道：选 1 个渠道集中投放","抓手 + 执行：内容、落地、投流","复盘：沉淀成可复用 playbook"]
    yy=top+118
    for i,t in enumerate(flow):
        d.ellipse([lx+46,yy,lx+46+40,yy+40], fill=INK)
        d.text((lx+66,yy+20), str(i+1), font=bold(26), fill=GOLD, anchor="mm")
        para(d,(lx+108,yy+2), t, reg(27), SLATE, lw-160, 38)
        if i<len(flow)-1: d.line([(lx+66,yy+44),(lx+66,yy+78)], fill=LINE, width=3)
        yy+=86
    # 右：规则 + 价格
    rx=lx+lw+56; rw=W-MX-rx
    rrect(d,[rx,top,rx+rw,top+270],26,fill=INK)
    d.text((rx+44,top+36),"运作规则", font=bold(34), fill=MINT, anchor="la")
    for i,t in enumerate(["成长档：每连续 3 个月含 1 个季度战役","灵活升降：旺季升档打、淡季降档养","按人群 × 时点，一年可打多场"]):
        para(d,(rx+44,top+100+i*54), "· "+t, reg(26), (214,232,228), rw-90, 36)
    rrect(d,[rx,top+300,rx+rw,top+560],26,fill=CARD,outline=GOLD,width=3)
    d.text((rx+44,top+336),"加码战役（可选）", font=bold(34), fill=INK, anchor="la")
    d.text((rx+44,top+404),"$2,000", font=bold(76), fill=GOLD, anchor="la")
    d.text((rx+44+tlen(d,'$2,000',bold(76))+16, top+448),"起 + 广告费", font=reg(26), fill=MUTE, anchor="la")
    d.text((rx+44,top+500),"同季加投 / 更大规模的项目制爆发", font=reg(25), fill=SLATE, anchor="la")
    footer(d, 8)
    save(img, "08_战役模型.png")

# ============ 09 信任：合规 + 防黑 ============
def s09():
    img, d = canvas(PAPER)
    header(d, "为什么放心交给我们  TRUST", "合规为底 · 安全为盾")
    top=336; cw=830; gap=60
    # 合规
    lx=MX
    rrect(d,[lx,top,lx+cw,top+560],26,fill=CARD,outline=LINE,width=2)
    d.rounded_rectangle([lx,top,lx+cw,top+10],radius=6,fill=MINT)
    d.text((lx+46,top+42),"合规底座（BC 适用）", font=bold(38), fill=INK, anchor="la")
    d.text((lx+46,top+104),"受 BCCOHP 监管，内容与营销守规", font=reg(26), fill=MUTE, anchor="la")
    yy=top+170
    for t in ["科普定性、不作医疗建议；禁绝对化用词","不用患者证言式广告——链接到 Google 真实评价","邮件守 CASL、数据守 PIPEDA（不自存患者隐私）","成稿经持牌医生签字后发布"]:
        d.text((lx+46,yy+2),"✓",font=bold(28),fill=MINT_D,anchor="la")
        yy=para(d,(lx+90,yy), t, reg(27), SLATE, cw-140, 40)+34
    # 防黑
    rx=lx+cw+gap; rw=W-MX-rx
    rrect(d,[rx,top,rx+rw,top+560],26,fill=INK)
    d.rounded_rectangle([rx,top,rx+rw,top+10],radius=6,fill=GOLD)
    d.text((rx+46,top+42),"防攻击护城河", font=bold(38), fill=CARD, anchor="la")
    d.text((rx+46,top+104),"客户明确担忧「被人搞」——我们这样防", font=reg(26), fill=MINT, anchor="la")
    yy=top+170
    for t in ["换掉 WordPress，拆掉最大被黑靶子","Cloudflare 防火墙 + DDoS + 隐藏源站","全站 HTTPS + 自动备份 + 一键回滚","评论实时监控、虚假差评举报移除","真实好评的「数量护城河」稀释攻击"]:
        diamond(d, rx+56, yy+18, 11, GOLD)
        yy=para(d,(rx+90,yy), t, reg(26), (214,232,228), rw-140, 38)+26
    footer(d, 9)
    save(img, "09_信任.png")

# ============ 10 下一步 / 封底 ============
def s10():
    img, d = canvas(INK)
    vgrad(img,(12,52,58),(9,38,44)); d=ImageDraw.Draw(img)
    logo(d, MX, 130, scale=1.0, light=True)
    kicker(d, MX, 300, "下一步  NEXT STEPS", color=GOLD)
    d.text((MX,344),"从这里开始", font=serif(78), fill=CARD, anchor="la")
    steps=[("01","诊断","确认目标与现状，锁定切入的差异化楔子"),
           ("02","建地基","上线新网站与技术底座，接通追踪与安全"),
           ("03","养资产","月度运营让口碑、搜索、受众持续复利"),
           ("04","打战役","在旺季集中投放，把飞轮推到更高转速")]
    y0=500; cw=396; gx=28
    for i,(n,t,b) in enumerate(steps):
        x=MX+i*(cw+gx)
        rrect(d,[x,y0,x+cw,y0+300],24,fill=(16,64,70))
        d.text((x+34,y0+34), n, font=bold(44), fill=GOLD, anchor="la")
        d.text((x+34,y0+112), t, font=bold(36), fill=MINT, anchor="la")
        para(d,(x+34,y0+178), b, reg(25), (206,224,222), cw-64, 36)
    d.line([(MX,y0+360),(MX+120,y0+360)], fill=GOLD, width=5)
    d.text((MX,y0+390),"DDU MEDIA · 让每一分投入都沉淀成会复利的资产。", font=bold(30), fill=CARD, anchor="la")
    save(img, "10_下一步.png")

if __name__ == "__main__":
    for f in [s01,s02,s03,s04,s05,s06,s07,s08,s09,s10]:
        f(); print("done", f.__name__)
