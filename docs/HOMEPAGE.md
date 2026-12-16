# 任毓远的学术主页

首页由 Jekyll 根据 `_pages/home.html` 和 YAML 数据生成。默认显示中文，访客可以在右上角切换语言。两个语言版本共用同一条论文或项目记录。

## 更新资料

| 内容                                     | 编辑位置             |
| ---------------------------------------- | -------------------- |
| 中英文姓名、学校、专业、简介、项目、荣誉 | `_data/academic.yml` |
| 论文、状态、作者、摘要、研究进展         | `_data/research.yml` |
| 公开邮箱和 GitHub 账号                   | `_data/socials.yml`  |
| 网页标题、作者、中文搜索摘要、域名       | `_config.yml`        |
| 英文搜索摘要、导航及各区块结构           | `_pages/home.html`   |
| 插图、样式和交互                         | `assets/profile/`    |

修改内容时保留 YAML 的缩进，`zh` 和 `en` 分别填写中文与英文。列表按文件里的顺序展示。每条记录的 `id` 在全站应当唯一。更改它也会改变直达链接和插图文件名。

## 论文发表后

1. 在 `_data/research.yml` 找到论文。已投稿但未发表时不要写成 `published`。目前网站支持 `draft`（撰写中）和 `published`（已发表）两种状态。
2. 正式发表后，参考第一条记录，填入作者顺序、正式题名、会议、年份、卷号、文章编号和 DOI。将 `status` 改为 `published`，把 `result` 更新为发表版摘要。中文题名是便于阅读的译名，BibTeX 使用英文原题。
3. `_pages/citations.txt` 生成 `/publications/ren.bib`，仅包含标为已发表的条目。当前按 SPIE 会议论文生成。新增其他出版社、期刊论文或多条下载链接时，需要同步调整引用模板与下载按钮。
4. 若新增论文，复制相同类型的记录，填写新的 `id`，检查两个语言版本、状态筛选和下载结果。只有新增个人项目需要添加 `assets/profile/对应的id.svg`。

## 预览和分享

公开站点为 [yuyuanren.github.io](https://yuyuanren.github.io/)。可以直接分享[英文版](https://yuyuanren.github.io/?lang=en)或[中文论文列表](https://yuyuanren.github.io/?lang=zh#publications)。推送网站内容到 `main` 后，GitHub Actions 会运行 `Deploy site`，由 `gh-pages` 分支发布。

在已安装项目依赖的环境中，从仓库根目录运行 `bundle exec jekyll serve`，浏览器打开 `http://127.0.0.1:4000/`。站点部署在域名根路径，`baseurl` 保持空字符串。生成文件位于 `_site/`，下次构建会覆盖它们。

论文和项目区块分别使用 `/#publications` 和 `/#projects`。将条目 ID 接在 `/#` 后面可直接展开详情，例如 `/#lottery`、`/#quant`、`/#go`。

仓库保留了 al-folio 的原始示例。配置文件排除了示例 Markdown 页面、博客和素材。修改 `_pages/about.md`、`_projects/` 或 `_bibliography/papers.bib` 中的演示内容不会更新个人主页。

公开仓库中的源码也可被访问。不要把私人联系方式、未授权的稿件全文或本地数据放进仓库。
