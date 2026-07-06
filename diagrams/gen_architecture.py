from graphviz import Digraph

font_name = "Noto Sans CJK SC"

dot = Digraph(comment="PixelForge System Architecture", format="png")
dot.attr(rankdir="TB", bgcolor="#0a0e27", pad="0.5")
dot.attr("node", fontname=font_name, fontcolor="white")
dot.attr("edge", fontname=font_name, fontcolor="#8892b0", color="#4a5568")

color_accent = "#64ffda"
color_pink = "#ff6b9d"
color_orange = "#ffb347"
color_yellow = "#ffd700"
color_blue = "#00b4d8"

dot.node("title", "PixelForge 系统架构图", fontname=font_name, fontsize="22",
         shape="plaintext", fontcolor=color_accent)

with dot.subgraph(name="cluster_ui") as sub:
    sub.attr(label="用户界面层 (UI Layer)", style="filled", fillcolor="#1a1a3e:80",
             fontcolor="white", fontname=font_name, color=color_accent, fontsize="14")
    sub.node("home", "首页\nDashboard", shape="box", style="filled,rounded", fillcolor="#1a1a3e", color=color_accent)
    sub.node("generator", "AI生成器\nGenerator", shape="box", style="filled,rounded", fillcolor="#1a1a3e", color=color_accent)
    sub.node("library", "资源库\nLibrary", shape="box", style="filled,rounded", fillcolor="#1a1a3e", color=color_accent)
    sub.node("collections", "合集管理\nCollections", shape="box", style="filled,rounded", fillcolor="#1a1a3e", color=color_accent)
    sub.node("settings", "设置\nSettings", shape="box", style="filled,rounded", fillcolor="#1a1a3e", color=color_accent)

with dot.subgraph(name="cluster_state") as sub:
    sub.attr(label="状态管理层 (State Layer)", style="filled", fillcolor="#2d1b69:80",
             fontcolor="white", fontname=font_name, color=color_pink, fontsize="14")
    sub.node("zustand", "Zustand Store", shape="cylinder", style="filled", fillcolor="#2d1b69", color=color_pink)
    sub.node("stores", "useUIStore\nuseAssetStore\nuseGeneratorStore\nuseCollectionStore",
             shape="note", style="filled", fillcolor="#2d1b69", color=color_pink)

with dot.subgraph(name="cluster_biz") as sub:
    sub.attr(label="业务逻辑层 (Business Layer)", style="filled", fillcolor="#1a365d:80",
             fontcolor="white", fontname=font_name, color=color_blue, fontsize="14")
    sub.node("mock_api", "Mock API\n模拟数据服务", shape="box3d", style="filled", fillcolor="#1a365d", color=color_blue)
    sub.node("generator_svc", "生成服务\n提示词模板\n模拟生成", shape="box", style="filled,rounded", fillcolor="#1a365d", color=color_blue)
    sub.node("asset_svc", "资产管理\nCRUD操作\n搜索过滤", shape="box", style="filled,rounded", fillcolor="#1a365d", color=color_blue)
    sub.node("export_svc", "导出服务\n格式转换\n批量处理", shape="box", style="filled,rounded", fillcolor="#1a365d", color=color_blue)

with dot.subgraph(name="cluster_data") as sub:
    sub.attr(label="数据持久层 (Data Layer)", style="filled", fillcolor="#1a4731:80",
             fontcolor="white", fontname=font_name, color=color_orange, fontsize="14")
    sub.node("mock_db", "Mock Data\n预设数据集", shape="folder", style="filled", fillcolor="#1a4731", color=color_orange)
    sub.node("localstorage", "localStorage\n浏览器本地存储", shape="folder", style="filled", fillcolor="#1a4731", color=color_orange)

dot.edge("home", "zustand")
dot.edge("generator", "zustand")
dot.edge("library", "zustand")
dot.edge("collections", "zustand")
dot.edge("settings", "zustand")
dot.edge("zustand", "stores")
dot.edge("stores", "mock_api")
dot.edge("mock_api", "generator_svc")
dot.edge("mock_api", "asset_svc")
dot.edge("mock_api", "export_svc")
dot.edge("generator_svc", "mock_db")
dot.edge("asset_svc", "mock_db")
dot.edge("asset_svc", "localstorage")
dot.edge("export_svc", "localstorage")

dot.node("tech", "技术栈: React 19 + TypeScript + Vite + Tailwind CSS v4\n路由: React Router v6  构建工具: Vite 8  状态管理: Zustand v5",
         shape="plaintext", fontsize="10", fontcolor=color_yellow)

dot.render("/work/pixelforge/diagrams/system_architecture", cleanup=True)
print("System architecture diagram generated successfully!")
