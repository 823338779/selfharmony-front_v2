"use client";
import React, {useEffect, useRef} from "react";
import {Header} from "@/app/resume/components/resume_component_header";
import {Name} from "@/app/resume/components/Name";
import {Block} from "@/app/resume/components/Block";
import {Block1} from "@/app/resume/components/Block1";

const workExperience = [
    {
        company: "浙江大应科技-DataAgent / 数据分析平台",
        logo: "./aloudata.png",
        period: "2025年3月-至今",
        role: "JAVA开发/系统架构设计",
        summary: "负责数据分析平台的 Agent 开发、任务调度架构设计、数据物化与性能优化。"
    },
    {
        company: "拼多多集团-TEMU基础架构",
        logo: "./pdd.jpg",
        period: "2024年04月 - 2025年03月",
        role: "基础架构服务端：监控平台",
        summary: "负责监控平台服务端开发，优化时序数据库引擎，建设集群配置和监控数据链路管理平台。"
    },
    {
        company: "字节跳动-电商团队",
        logo: "./bd1.svg",
        period: "2022年03月 - 2024年04月",
        role: "客户端开发工程师",
        summary: "负责抖音电商购物车模块业务需求迭代和技术演进，参与自研低代码 UI 渲染引擎建设。"
    }
];

const projectCompanyStyle = {fontSize: 18, margin: "8px 0 3px"};
const projectListStyle = {margin: 0, paddingLeft: 0, listStyle: "none", lineHeight: 21 / 16};
const projectSublistStyle = {...projectListStyle, paddingLeft: 20};

export default function Home() {

    return (<div style={{display: "flex", flexDirection: "column"}}>
            <img style={{height: 10, width: "100%", marginTop: 0}} src={"./blue_color.png"} alt={""}/>
            <div style={{display: "flex", flexDirection: "column", paddingLeft: 30, paddingRight: 30}}>
                <Name></Name>
                <Header content={'学校经历'}></Header>
                <div style={{
                    display: "flex",
                    flexDirection: "row",
                    alignContent: "space-between",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginTop: 3,
                    marginBottom: 3
                }}>
                    <div style={{fontWeight: "bold", fontSize: 16}}>中国计量大学</div>
                    <div style={{fontSize: 15, verticalAlign: "middle"}}>2018年09月 - 2022年06月</div>
                </div>
                <div style={{fontSize: 15}}>计算机科学与技术-本科</div>
                <div style={{marginTop: 0, marginBottom: 0, paddingLeft: 0}}>
                    <div style={{
                        listStyle: "none",
                        paddingLeft: 0,
                        padding: 0,
                        fontSize: 15,
                        marginTop: 5,
                        marginBottom: 5
                    }}>
                        {/*<Block/> */}
                        校一等奖学金（2018-2019）与其余奖学金多次；通过英语6级
                    </div>
                    <div style={{
                        paddingLeft: 0,
                        fontSize: 15,
                        marginTop: 5,
                        marginBottom: 5
                    }}>
                        {/*<Block/>*/}
                        <b>ICPC/ACM竞赛银奖；蓝桥杯竞赛浙江省一等奖；国赛二等奖等</b>
                    </div>
                </div>

                {/*<Header content={'ICPC/ACM竞赛经历'}></Header>*/}
                {/*<ul style={{marginTop: 0, marginBottom: 0, paddingLeft: 20}}>*/}
                {/*    <li style={{paddingLeft: 0, fontSize: 13, marginTop: 5, marginBottom: 5}}>本科期间 获得*/}
                {/*        <div style={{display: "inline", fontWeight: "bold"}}>ICPC/ACM竞赛 EC-Final铜奖</div>*/}
                {/*    </li>*/}

                {/*    <li style={{paddingLeft: 0, fontSize: 13, marginTop: 5, marginBottom: 5}}>蓝桥杯竞赛浙江省一等奖；国赛二等奖等*/}
                {/*    </li>*/}
                {/*</ul>*/}


                <Header content={'个人优势'}></Header>
                <div style={{
                    paddingLeft: 0,
                    fontSize: 15,
                    marginTop: 6,
                    marginBottom: 6,
                    lineHeight: "21px"
                }}>
                    具备<b>从0到1设计系统架构解决方案并推动落地</b>的实践经验，能够分析多种业务场景的问题，将业务需求转化为系统方案，推进<b>需求分析、技术选型、架构设计、开发实现与上线交付</b>。
                </div>

                <Header content={'个人技能'}></Header>
                <div style={{marginTop: 0, marginBottom: 0, paddingLeft: 0}}>
                    <div style={{
                        paddingLeft: 0,
                        fontSize: 15,
                        marginTop: 6,
                        marginBottom: 6,
                        lineHeight: "21px"
                    }}>
                        <div style={{display: "inline", fontWeight: "bold"}}>编程语言：</div>
                        熟练使用Java、GoLang
                    </div>
                    <div style={{
                        paddingLeft: 0,
                        fontSize: 15,
                        marginTop: 6,
                        marginBottom: 6,
                        lineHeight: "21px"
                    }}>
                        <div style={{display: "inline", fontWeight: "bold"}}>开发组件：</div>
                        Redis、Kafka；MySQL、PostgreSQL、Doris、StarRocks等OLAP引擎
                    </div>
                    <div style={{
                        paddingLeft: 0,
                        fontSize: 15,
                        marginTop: 6,
                        marginBottom: 6,
                        lineHeight: "21px"
                    }}>
                        <div style={{display: "inline", fontWeight: "bold"}}>大数据技术：</div>
                        具有Flink、Spark、Hive使用经验
                    </div>
                </div>

                <Header content={'工作经历'}></Header>
                {workExperience.map(({company, logo, period, role, summary}) => (
                    <div key={company} style={{display: "flex", alignItems: "center", gap: 12, marginBottom: 12}}>
                        <img style={{width: 40, height: 35, objectFit: "contain"}} src={logo} alt={""}/>
                        <div style={{flex: 1}}>
                            <div style={{display: "flex", flexWrap: "wrap", alignItems: "baseline", columnGap: 14}}>
                                <b style={{fontSize: 18}}>{company}</b>
                                <b style={{fontSize: 16}}>{role}</b>
                                <u style={{fontSize: 13, marginLeft: "auto"}}>{period}</u>
                            </div>
                            <div style={{fontSize: 15, marginTop: 3, lineHeight: "21px"}}>{summary}</div>
                        </div>
                    </div>
                ))}

                <Header content={'项目经历'}></Header>
                <h3 style={projectCompanyStyle}>浙江大应科技</h3>
                <div style={{fontSize: 16, lineHeight: "21px"}}>
                    <h4 style={{margin: "5px 0"}}>DataAgent</h4>
                    <div>从 0 到 1 参与架构设计与方案落地。架构上采用 Git 托管 dbt 模型仓库，隔离 Agent 与业务平台，划分展示层和执行层，帮助 LLM 理解存量资产，降低 Agent 维护资产的操作成本。</div>
                    <ul style={projectListStyle}>
                        <li>
                            <Block/><b>Agent侧</b>
                            <div>根据业务需求改造 Agent 运行时的生命周期管理机制，开发面向具体场景的功能。</div>
                            <ul style={projectSublistStyle}>
                                <li><Block1/>引入全生命周期 Workflow 框架，规范 dbt 建模和数据分析流程，降低 Skill 开发成本。</li>
                                <li><Block1/>数据分析流程：在 Workflow 中引入业务本体概念（Ontology），表达真实物理世界的实体关系，让 LLM 根据本体拓扑自主选择查询路径。</li>
                                <li><Block1/>dbt 建模开发流程：通过 Workflow 对接 Gitea，在业务库中保存临时变更文件，模拟 Git 暂存、审查、提交和推送流程，让 Agent 像开发本地代码一样维护 dbt 模型仓库。</li>
                                <li><Block1/>沙盒机制</li>
                                <li><Block1/>用户即时问答：设计 ask_human_tool，用快照中断和恢复 ReAct，将用户回答作为工具回执。</li>
                                <li><Block1/>基于Elasticsearch的RAG方案：解决向量库只匹配语义不匹配关键字的问题，结合关键词匹配与向量检索进行混合召回。</li>
                                <li><Block1/>提升长期记忆召回能力：为每个记忆切片标注所属领域。每次启动 ReAct 流程前，从数据库读取已有领域列表并注入工具提示词，供 LLM 按领域检索记忆。</li>
                            </ul>
                        </li>
                        <li style={{breakInside: "avoid"}}>
                            <Block/><b>执行层</b>
                            <div>将开源的 dbt-core 和 MetricFlow 封装为 Python 服务。</div>
                            <ul style={projectSublistStyle}>
                                <li><Block1/>解除 dbt-core 和 MetricFlow 对本地文件系统的强依赖，适配分布式系统中访问dbt编译产物。</li>
                                <li><Block1/>在此基础上进行二次开发，支持维度值映射和更灵活的多通路查询配置。</li>
                                <li><Block1/>优化 dbt-core 中 Jinja 宏：摒弃外部定义的宏文件，dbt编译产物体积减轻到40%。</li>
                                <li><Block1/>解析 SQL 并注入权限控制条件，防止sql越权查询。</li>
                            </ul>
                        </li>
                    </ul>

                    <h4 style={{margin: "8px 0 5px"}}>ETL、调度、查询命中 (非vibeCoding)</h4>
                    <div>为加速海量数据的临时查询，按指定指标和维度调度物化任务，通过上卷聚合复用物化结果。</div>
                    <ul style={projectListStyle}>
                        <li><Block/>独立完成架构改造：拆分出独立调度服务，设计跨系统交互 DSL、通信流程和异步数据回收方案。
                            <ul style={projectSublistStyle}>
                                <li><Block1/>难点在于调度服务独立后，如何在系统间信息隔离的情况下协调任务执行与数据回收。</li>
                            </ul>
                        </li>
                        <li><Block/>基于平台定义的指标、维度等数据资产进行物化。</li>
                        <li><Block/>收到外部查询时，根据查询条件判断物化数据能否上卷，命中后复用物化结果，加速查询。</li>
                        <li><Block/>设计存量物化任务的灰度迁移流程，存量任务仍由旧系统调度，通过迁移接口分批注册到新系统。</li>
                        <li><Block/>数据物化任务流量回放：
                            <ul style={projectSublistStyle}>
                                <li><Block1/>设计 dryRun 流程，复用方案保存逻辑，跳过所有数据库操作，仅返回物化 SQL。</li>
                                <li><Block1/>在生产和预发环境分别执行 dryRun，再实际运行生成的两组 SQL，比对查询结果是否一致。</li>
                            </ul>
                        </li>
                    </ul>

                    <h4 style={{margin: "8px 0 5px"}}>其他</h4>
                    <ul style={projectListStyle}>
                        <li><Block/>通用批量异步任务中台：统一接入接口，集群实例通过数据库染色安全领取任务并调用业务处理器。
                            <ul style={projectSublistStyle}>
                                <li><Block1/>多版本流量控制：通过 Redis 定期广播版本号，旧版实例收到新版心跳后暂停处理任务。</li>
                            </ul>
                        </li>
                        <li><Block/>缓存与性能优化：降低业务表中大 JSON 字段带来的读取压力。
                            <ol style={{margin: 0, paddingLeft: 20}}>
                                <li>使用 Redis 缓存：每次读取时，将缓存中的数据更新时间戳与数据库比对，保障最终一致性。</li>
                                <li>拆表：将高频访问的小字段拆到独立表，增量数据双写，读取时以旧表数据兜底。</li>
                            </ol>
                        </li>
                        <li><Block/>维度映射查询优化：用 SQL JOIN 替代 Java 内存映射，支持自定义规则，降低 CPU 和内存开销。</li>
                    </ul>
                </div>

                <h3 style={projectCompanyStyle}>拼多多集团</h3>
                <div style={{marginTop: 0, marginBottom: 0, paddingLeft: 0, paddingRight: 0}}>

                    <div style={{
                        paddingLeft: 0,
                        fontSize: 16,
                        marginTop: 5,
                        marginBottom: 5,
                        lineHeight: "21px"
                    }}><Block/><b>InfluxDB引擎优化【GoLang】：</b>针对时序数据库倒排索引的刷盘瓶颈，设计内存缓存层实现<b>批量刷盘策略</b>，引入LSM-Tree思想优化写入路径，<b>磁盘IO降低约40%</b>
                    </div>

                    <div style={{
                        paddingLeft: 0,
                        fontSize: 16,
                        marginTop: 0,
                        marginBottom: 0
                    }}><Block/><b>数据库集群配置平台</b>
                        <div style={{margin:0, paddingLeft:20}}>
                            <div><Block1/> 践行<b>配置即代码（CaC）</b>理念，配置变更接入GitLab代码仓库，实现版本控制与审计追溯</div>
                            <div><Block1/> 基于Jinja2模板引擎实现<b>配置模板与配置参数分离</b>，模板中定义占位符，运行时动态填充业务数据生成最终配置，提升复用性</div>
                            <div><Block1/> 设计"标签"抽象层屏蔽底层配置细节，运维人员面向标签选择即可，<b>降低操作门槛</b></div>
                        </div>
                    </div>

                    <div style={{
                        paddingLeft: 0,
                        fontSize: 16,
                        marginTop: 5,
                        marginBottom: 5,
                        lineHeight: "21px"
                    }}><Block/><b>监控数据链路管理平台</b>
                        <div style={{margin:0, paddingLeft:20}}>
                            <div><Block1/> 基于持久化树形结构实现<b>数据链路可视化</b>，支持链路变更展示、历史回溯与版本对比</div>
                            <div><Block1/> 打通数据库引擎与Kafka节点配置，实现数据源代理、订阅信息等<b>一站式敏捷配置</b></div>
                        </div>
                    </div>
                </div>

                <h3 style={projectCompanyStyle}>字节跳动</h3>
                <div style={{marginTop: 0, marginBottom: 0, paddingLeft: 0}}>
                    <div style={{paddingLeft: 0, fontSize: 16, marginTop: 5, marginBottom: 5}}>
                        <Block/><b>抖音电商购物车</b>
                        <div className='menu_two' style={{
                            paddingLeft: 20
                        }}>
                            <div style={{
                                paddingLeft: 0,
                                fontSize: 16,
                                marginTop: 5,
                                marginBottom: 5,
                                lineHeight: "21px"
                            }}><Block1/><b>从0到1参与开发服务端低代码渲染方案</b>，跨团队制定协议方案；对于原有购物车页面进行代码重构，<br/>
                                适配服务端渲染协议实现根据服务端配置view、actions等配置进行对接渲染和交互效果
                            </div>

                            <div style={{
                                paddingLeft: 0,
                                fontSize: 16,
                                marginTop: 5,
                                marginBottom: 5,
                                lineHeight: "21px"
                            }}><Block1/><b>基于Golang微服务框架</b>，维护服务端Api层业务迭代；
                            </div>

                            <div style={{
                                paddingLeft: 0,
                                fontSize: 16,
                                marginTop: 5,
                                marginBottom: 5,
                                lineHeight: "21px"
                            }}><Block1/>基于自研全局动态化方案长期支持业务和技术迭代；
                            </div>

                            <div style={{
                                paddingLeft: 0,
                                fontSize: 16,
                                marginTop: 5,
                                marginBottom: 5,
                                lineHeight: "21px"
                            }}><Block1/>跟进业务需求迭代，用React、android-native等平台开发视图、交互、前端性能优化等
                            </div>
                        </div>
                    </div>
                    <div style={{paddingLeft: 0, fontSize: 16, marginTop: 5, marginBottom: 5}}>
                        <Block/><b>自研低代码UI渲染引擎和动态化交互方案</b>
                        <div className='menu_two' style={{
                            paddingLeft: 20
                        }}>
                            <div style={{
                                paddingLeft: 0,
                                fontSize: 16,
                                marginTop: 5,
                                marginBottom: 5,
                                lineHeight: "21px"
                            }}><Block1/>通过自研协议实现高性能UI动态化渲染；减少前端样式改动导致的发版；
                            </div>
                            <div style={{
                                paddingLeft: 0,
                                fontSize: 16,
                                marginTop: 5,
                                marginBottom: 5,
                                lineHeight: "21px"
                            }}><Block1/>通过后端和客户端数据流转协议实现页面交互动态化。使业务逻辑后移到服务端，<br/>大幅减少用户交互逻辑带来的客户端发版
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
