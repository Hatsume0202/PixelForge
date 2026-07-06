from graphviz import Digraph

font_name = "Noto Sans CJK SC"

dot = Digraph(comment="PixelForge User Flow", format="png")
dot.attr(rankdir="TB", bgcolor="#0a0e27", pad="0.5")
dot.attr("node", fontname=font_name, fontcolor="white")
dot.attr("edge", fontname=font_name, fontcolor="#8892b0")

color_accent = "#64ffda"
color_pink = "#ff6b9d"
color_orange = "#ffb347"
color_blue = "#00b4d8"
color_purple = "#b388ff"
color_green = "#69f0ae"

dot.node("title", "PixelForge 用户操作流程图", fontname=font_name, fontsize="22",
         shape="plaintext", fontcolor=color_accent)

# ===== 入口 =====
dot.node("start", "用户进入 PixelForge", shape="ellipse", style="filled", fillcolor="#1a1a3e", color=color_accent)

# ===== 主分支 =====
dot.node("dashboard", "仪表盘 Dashboard\n查看统计概览\n最近活动", shape="box", style="filled,rounded", fillcolor="#1a1a3e", color=color_blue)
dot.node("main_menu", "选择功能模块", shape="diamond", style="filled", fillcolor="#2d1b69", color=color_pink)

# ===== 1. AI 生成器流程 =====
with dot.subgraph(name="cluster_gen") as sub:
    sub.attr(label="AI 素材生成流程", style="filled", fillcolor="#1a365d:80",
             fontcolor="white", fontname=font_name, color=color_green, fontsize="14")
    sub.node("gen_select", "选择生成类型\n(角色/场景/道具)", shape="box", style="filled,rounded", fillcolor="#1a365d", color=color_green)
    sub.node("gen_form", "填写生成参数\n风格/世界观/关键词", shape="box", style="filled,rounded", fillcolor="#1a365d", color=color_green)
    sub.node("gen_prompt", "AI 生成提示词\n自动优化", shape="box", style="filled,rounded", fillcolor="#1a365d", color=color_green)
    sub.node("gen_preview", "预览生成结果\n确认/重新生成", shape="box", style="filled,rounded", fillcolor="#1a365d", color=color_green)
    sub.node("gen_save", "保存到资源库\n或加入合集", shape="box", style="filled,rounded", fillcolor="#1a365d", color=color_green)

# ===== 2. 资源管理流程 =====
with dot.subgraph(name="cluster_lib") as sub:
    sub.attr(label="资源管理流程", style="filled", fillcolor="#1a4731:80",
             fontcolor="white", fontname=font_name, color=color_orange, fontsize="14")
    sub.node("lib_browse", "浏览资源库\n按类型/风格筛选", shape="box", style="filled,rounded", fillcolor="#1a4731", color=color_orange)
    sub.node("lib_detail", "查看资源详情\n预览/编辑元数据", shape="box", style="filled,rounded", fillcolor="#1a4731", color=color_orange)
    sub.node("lib_collect", "管理合集\n创建/编辑合集", shape="box", style="filled,rounded", fillcolor="#1a4731", color=color_orange)
    sub.node("lib_search", "搜索与标签筛选", shape="box", style="filled,rounded", fillcolor="#1a4731", color=color_orange)

# ===== 3. 导出流程 =====
with dot.subgraph(name="cluster_export") as sub:
    sub.attr(label="导出流程", style="filled", fillcolor="#4a148c:80",
             fontcolor="white", fontname=font_name, color=color_purple, fontsize="14")
    sub.node("exp_select", "选择导出资源\n(单个/批量)", shape="box", style="filled,rounded", fillcolor="#4a148c", color=color_purple)
    sub.node("exp_format", "选择导出格式\nPNG/JPG/SVG 等", shape="box", style="filled,rounded", fillcolor="#4a148c", color=color_purple)
    sub.node("exp_settings", "导出设置\n质量/尺寸/命名", shape="box", style="filled,rounded", fillcolor="#4a148c", color=color_purple)
    sub.node("exp_download", "下载导出文件\n或 ZIP 打包", shape="box", style="filled,rounded", fillcolor="#4a148c", color=color_purple)

# ===== 设置流程 =====
with dot.subgraph(name="cluster_set") as sub:
    sub.attr(label="系统设置", style="filled", fillcolor="#311b92:80",
             fontcolor="white", fontname=font_name, color=color_pink, fontsize="14")
    sub.node("set_profile", "个人资料设置", shape="box", style="filled,rounded", fillcolor="#311b92", color=color_pink)
    sub.node("set_api", "API 配置", shape="box", style="filled,rounded", fillcolor="#311b92", color=color_pink)
    sub.node("set_storage", "存储管理\n导出/清理数据", shape="box", style="filled,rounded", fillcolor="#311b92", color=color_pink)

# ===== 连接关系 =====
dot.edge("start", "dashboard")
dot.edge("dashboard", "main_menu")

dot.edge("main_menu", "gen_select", label="生成素材")
dot.edge("gen_select", "gen_form")
dot.edge("gen_form", "gen_prompt")
dot.edge("gen_prompt", "gen_preview")
dot.edge("gen_preview", "gen_save", label="满意")
dot.edge("gen_preview", "gen_form", label="不满意", style="dashed", color=color_pink)
dot.edge("gen_save", "lib_browse", label="跳转到资源库")

dot.edge("main_menu", "lib_browse", label="管理资源")
dot.edge("lib_browse", "lib_detail")
dot.edge("lib_browse", "lib_search")
dot.edge("lib_browse", "lib_collect")
dot.edge("lib_detail", "exp_select", label="导出")

dot.edge("main_menu", "exp_select", label="导出资源")
dot.edge("exp_select", "exp_format")
dot.edge("exp_format", "exp_settings")
dot.edge("exp_settings", "exp_download")
dot.edge("exp_download", "dashboard", label="返回首页", style="dashed")

dot.edge("main_menu", "set_profile", label="系统设置")
dot.edge("set_profile", "set_api")
dot.edge("set_api", "set_storage")

dot.render("/work/pixelforge/diagrams/user_flow", cleanup=True)
print("User flow diagram generated successfully!")
