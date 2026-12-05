# cncn.com 景点事实索引

本目录只保存 **景点事实字段**，用于后续撰写 Hello,China 自己的景点介绍。

## 文件

- `cncn-attractions.json`：按 App 城市 ID 分组的景点事实索引
- `cncn-attractions.csv`：同一份数据的表格版本

## 字段

| 字段 | 含义 |
| --- | --- |
| `city` | Hello,China 城市 ID |
| `name_zh` | cncn 页面上的中文景点名 |
| `source_url` | cncn 景点页 URL，用于人工核对 |
| `popularity` | cncn 页面展示的“人想去”数量，仅作热度参考 |

## 采集规则

- 只采集景点名称、来源 URL、热度
- **不采集**景点介绍正文
- **不采集**用户点评
- **不采集**任何图片
- 每个城市只读取公开列表页，1.2 秒间隔
- 数据只用于事实核对，不直接复制到 App

## 使用方式

```bash
python tools/cncn-facts.py
python tools/cncn-facts.py beijing lijiang
```

脚本只访问城市景点列表页，不访问景点详情页，不保存 HTML。

## 重要限制

- `taipei` 使用 cncn 的台湾分类页，不是台北市专项页
- `gaoyou` 使用扬州分类页作为区域参考，不能把扬州市区景点直接当作高邮景点
- `emeishan` 使用乐山分类页作为区域参考
- cncn 的开放时间、票价、热度可能过时，正式发布前必须核对景区官方渠道
- cncn 的图片和介绍正文有版权，不能直接下载或复制

## 下一步

1. 从索引中按城市挑选 2–5 个符合城市特点的景点
2. 用景区官网、官方公众号或可信资料核对事实
3. 由我们重写 8 语言介绍
4. 从 Pexels / Wikimedia / 官方授权图库获取 3 张以上景点实拍照
5. 写入 `cities-extra*.js`，运行 `check-data` 后发布
