import React from 'react';
import { motion } from 'framer-motion';
import Tilt from 'react-parallax-tilt';
import { Github, BarChart, ShoppingCart, Globe, Linkedin, Car, MapPin, Play, ShieldAlert, Activity, Wallet, Database, TrendingUp, FileSpreadsheet, PieChart, GitBranch, Users, Film, LineChart, Layers } from 'lucide-react';

const Projects = () => {
    const projects = [
        {
            title: "TATA Cars Sales & Forecasting",
            subtitle: "Sales, Pricing & Forecasting Dashboard",
            description: "A comprehensive Power BI dashboard analyzing TATA Motors' sales data, pricing strategies, and future demand forecasting. Provides actionable insights into model performance, regional sales trends, and revenue generation to optimize business strategies.",
            features: [
                "Sales performance analysis by model and region",
                "Pricing strategy impact & revenue insights",
                "Future demand forecasting & trend visualization",
                "Interactive drill-downs for granular analysis"
            ],
            tech: ["Power BI", "Data Modeling", "DAX", "Forecasting"],
            github: "https://github.com/Aditya0113/TATA-Cars-Sales-Analytics-Dashboard",
            demo: "https://app.powerbi.com/view?r=eyJrIjoiZWJkNzkyOTgtZDRmYS00OWVjLTk0NDctYzNmMDAzMDZkODhkIiwidCI6ImUxNGU3M2ViLTUyNTEtNDM4OC04ZDY3LThmOWYyZTJkNWE0NiIsImMiOjEwfQ%3D%3D",
            icon: <Car size={24} />,
            themeColor: "#00bfff",
            image: "/tata-cars.png"
        },
        {
            title: "Customer Risk Intelligence",
            subtitle: "Predictive Churn and Retention Analysis",
            description: "Built a machine learning model to predict customer churn on a real-world telecom customer dataset (~7,000 customers), providing customer risk assessment, feature explainability, and retention insights via an interactive web application.",
            features: [
                "Developed a Python ETL pipeline covering data cleaning, transformation, feature engineering, and EDA to identify key churn drivers",
                "Compared multiple models and selected the best performer using ROC-AUC (~0.84) for accurate churn prediction",
                "Deployed an interactive web application visualizing churn predictions, key metrics, and at-risk customers",
                "Supports what-if scenario simulation, risk meters, and batch CSV scoring for retention strategies"
            ],
            tech: ["Python", "Pandas", "NumPy", "Scikit-learn", "Machine Learning", "EDA", "Data Visualization"],
            github: "https://github.com/Aditya0113/Intelligent-Churn-Prediction",
            icon: <ShieldAlert size={24} />,
            themeColor: "#C56CEF",
            image: "/churn-prediction.jpg"
        },
        {
            title: "Fault Localization System",
            subtitle: "Real-Time Utility Grid Monitoring & GIS",
            description: "Enterprise utility control room software monitoring real-time IoT sensor telemetry streams to detect power outages, deterministically localize broken line spans, manage tracked incidents and tickets, and assist operators over WebSockets.",
            features: [
                "Deterministic fault detection and localization engine across feeders, spans, and transformers",
                "Control Room Dashboard with Leaflet GIS mapping, KPI cards, and real-time telemetry charts",
                "Automated incident lifecycle, maintenance ticket workflows, and grounded RAG Operator Assistant",
                "Full-stack architecture with FastAPI, React 19, PostgreSQL, Redis, Docker, and Nginx"
            ],
            tech: ["Python", "FastAPI", "React", "TypeScript", "PostgreSQL", "Redis", "Docker", "WebSockets"],
            github: "https://github.com/Aditya0113/Fault-Localization-System",
            demo: "https://fault-localization-system.vercel.app",
            icon: <Activity size={24} />,
            themeColor: "#FF5F56",
            image: "/fault-localization.jpg"
        },
        {
            title: "US Traffic Accident Dashboard",
            subtitle: "Interactive Nationwide Accident Analysis",
            description: "Created a fully interactive dashboard visualizing traffic accident patterns across the United States. Delivered insights on accident severity, environmental factors, location hotspots, and yearly trends to support data-driven road safety decisions.",
            features: [
                "KPIs for Total Accidents, Severity Score, and Avg. Temperature",
                "Day vs Night and Traffic Signal impact analysis",
                "Junction involvement and Top 5 accident-prone states",
                "Yearly trend analysis with dynamic filters and map visualization"
            ],
            tech: ["Power BI", "Data Modeling", "DAX"],
            github: "https://github.com/Aditya0113/US-TRAFFIC-ACCIDENT-DASHBOARD",
            icon: <Car size={24} />,
            themeColor: "#FF5F56",
            image: "/us-traffic.png"
        },
        {
            title: "HR Attrition Analysis",
            subtitle: "Employee Turnover Prediction and Insights",
            description: "Performed end-to-end HR attrition analysis including data loading, cleaning, EDA, preprocessing, feature engineering, model building, evaluation, and SHAP-based interpretability. Developed visual insights and trained predictive machine learning models.",
            features: [
                "Predictive modeling using Scikit-Learn",
                "Feature importance analysis with SHAP",
                "Interactive visualizations for HR insights"
            ],
            tech: ["Power BI", "Data Modeling", "DAX", "Python", "Pandas", "Scikit-Learn", "SHAP", "Matplotlib"],
            github: "https://github.com/Aditya0113/HR-Analytics-Employee-Attrition-Prediction",
            icon: <BarChart size={24} />,
            themeColor: "#C56CEF",
            image: "/hr-attrition.png"
        },
        {
            title: "TapLend Loan Approval Analysis",
            subtitle: "Credit Risk Modeling & Portfolio Case Study",
            description: "Analyzed 634 matched loans to uncover default drivers and evaluate underwriting criteria. Investigated selection bias in approved-only loan portfolios and validated a pilot Logistic Regression model using time-based testing.",
            features: [
                "Identified 55% bad-loan rate with pay frequency, FICO score, age, and direct deposit as top signals",
                "Evaluated Logistic Regression achieving 0.665 CV AUC and 0.588 on out-of-time validation",
                "Documented portfolio selection bias and business recommendations for credit approval"
            ],
            tech: ["Python", "Pandas", "Scikit-Learn", "Matplotlib", "Seaborn", "Credit Risk"],
            github: "https://github.com/Aditya0113/taplend-loan-case-study",
            icon: <PieChart size={24} />,
            themeColor: "#FFBD2E",
            image: "/taplend-loan.png"
        },
        {
            title: "Traffic Crash Fault Prediction",
            subtitle: "Supervised ML & K-Means Clustering",
            description: "Performed large-scale preprocessing, EDA, supervised classification, and unsupervised clustering on over 160,000 driver crash records to predict driver fault and uncover natural accident groupings.",
            features: [
                "Trained Logistic Regression, KNN, and Decision Tree classifiers (~73% peak accuracy)",
                "Applied K-Means clustering and Cluster-vs-Actual heatmaps to reveal natural fault patterns",
                "Evaluated models using ROC curves, confusion matrices, and correlation heatmaps"
            ],
            tech: ["Python", "Pandas", "Scikit-Learn", "K-Means", "Matplotlib", "Seaborn"],
            github: "https://github.com/Aditya0113/Traffic-Crash-Fault-Prediction",
            icon: <Layers size={24} />,
            themeColor: "#00bfff",
            image: "/traffic-crash.jpg"
        },
        {
            title: "SuperStore Sales Dashboard",
            subtitle: "Interactive Sales Performance Analysis",
            description: "Built a dynamic and fully interactive dashboard providing real-time insights into SuperStore sales performance. Enabled drill-down views for detailed analysis and created shareable, presentation-ready visuals for stakeholders.",
            features: [
                "Dynamic KPIs for Revenue, Profit, and Trends",
                "Regional and Category-wise breakdowns",
                "Drill-down capabilities for deep analysis"
            ],
            tech: ["Power BI", "Data Modeling", "DAX", "Excel"],
            github: "https://github.com/Aditya0113/SuperStore-Sales-Dashboard",
            icon: <ShoppingCart size={24} />,
            themeColor: "#27C93F",
            image: "/superstore.png"
        },
        {
            title: "E-Commerce Sales Tracker",
            subtitle: "Sales Performance & Customer Behavior Analysis",
            description: "Developed an interactive and visually engaging dashboard in Power BI to analyze sales performance and customer behavior. The dashboard includes dynamic KPIs for Amount, Profit, Quantity, and AOV, along with detailed visual insights such as monthly profit trends, state-wise sales, etc.",
            features: [
                "Dynamic filtering by quarters and custom time ranges",
                "Monthly profit trend analysis",
                "State-wise sales distribution"
            ],
            tech: ["Power BI", "Data Visualization", "KPI Analysis", "Dashboard Design"],
            github: "https://github.com/Aditya0113/E-COMMERCE-SALES-TRACKER",
            icon: <MapPin size={24} />,
            themeColor: "#00bfff",
            image: "/ecommerce.png"
        },
        {
            title: "World Economic Indicators Analysis",
            subtitle: "Global Economic Trends & Insights",
            description: "A comprehensive Python-based project analyzing global economic indicators including GDP, inflation, unemployment, and population growth using real-world datasets. Features advanced data cleaning, visualization, and trend analysis.",
            features: [
                "Multi-country economic comparison",
                "Time-series trend analysis",
                "Interactive visualizations"
            ],
            tech: ["Python", "Pandas", "Matplotlib", "Seaborn", "Plotly"],
            github: "https://github.com/Aditya0113/World-Economic-Indicators-Analysis",
            icon: <Globe size={24} />,
            themeColor: "#C56CEF",
            image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&q=80&w=800"
        },
        {
            title: "LinkedIn Profile Optimizer",
            subtitle: "AI-Powered Profile Enhancement",
            description: "An AI-powered web application that analyzes and enhances LinkedIn profiles using advanced algorithms. Provides personalized recommendations to improve visibility, headline optimization, summary enhancement, and keyword alignment using AI APIs.",
            features: [
                "AI-powered profile analysis",
                "Personalized recommendations",
                "Keyword optimization suggestions"
            ],
            tech: ["HTML", "CSS", "JavaScript", "Gemini AI"],
            github: "https://github.com/Aditya0113/LinkedIn_Profile_Optimizer",
            demo: "https://linkedin-profileoptimizer.vercel.app/",
            icon: <Linkedin size={24} />,
            themeColor: "#FFBD2E",
            image: "/linkedin-optimizer.png"
        },
        {
            title: "FairShare Expense Splitter",
            subtitle: "Group Trip Bill-Splitting Web App",
            description: "Interactive React and Vite web application helping groups track shared trip expenses with equal or custom percentage splits, third-party payers, running balances, and minimized settle-up transfer plans.",
            features: [
                "Supports equal splits, custom percentages, and non-participating payers",
                "Closed-group ledger math ensuring zero rounding discrepancies",
                "Automated settle-up transfer suggestions with automated test suites"
            ],
            tech: ["JavaScript", "React", "Vite", "State Management", "Testing"],
            github: "https://github.com/Aditya0113/fairshare",
            icon: <Wallet size={24} />,
            themeColor: "#27C93F",
            image: "/fairshare.jpg"
        },
        {
            title: "E-Commerce SQL Data Analysis",
            subtitle: "Relational Querying & Index Optimization",
            description: "Comprehensive SQLite database analysis extracting category performance, high-value orders, and customer co-purchase behavior using self-joins, subqueries, reusable views, and index optimization.",
            features: [
                "Executed INNER, LEFT, and RIGHT-equivalent self-joins for co-purchase analysis",
                "Built comparative subqueries, payment-mode aggregations, and reusable SQL views",
                "Indexed product categories to accelerate filtered analytical queries"
            ],
            tech: ["SQL", "SQLite", "Database Design", "Query Optimization", "Data Analysis"],
            github: "https://github.com/Aditya0113/E-commerce_SQL_Database",
            icon: <Database size={24} />,
            themeColor: "#00bfff",
            image: "/ecommerce-sql.jpg"
        },
        {
            title: "Monthly Sales Trends Analysis",
            subtitle: "SQL Time-Series Revenue & Order Analytics",
            description: "SQL-driven sales trend analysis computing monthly revenue and distinct order volume across 2019, uncovering seasonal dips and year-end peaks in November and December.",
            features: [
                "Aggregated monthly revenue and unique transaction volume across 12 months",
                "Identified year-end revenue surges ($508K–$523K) driven by order growth",
                "Implemented modular WHERE-clause filtering for focused monthly deep-dives"
            ],
            tech: ["SQL", "SQLite", "Time-Series Analysis", "KPI Metrics"],
            github: "https://github.com/Aditya0113/Data-Analysis-Sales-Trends",
            icon: <TrendingUp size={24} />,
            themeColor: "#27C93F",
            image: "/sales-trends-sql.jpg"
        },
        {
            title: "E-Commerce Sales Analysis (Excel)",
            subtitle: "Multi-Year Executive Excel Dashboard",
            description: "Interactive Excel analytics dashboard examining 2012–2015 e-commerce performance through combo, pie, map, and waterfall charts tracking sales, profit, discounts, and regional trends.",
            features: [
                "Multi-year (2012–2015) sales, profit, and discount performance tracking",
                "Combo, waterfall, pie, and geographic map visualizations",
                "Regional segment comparisons to identify top-performing markets"
            ],
            tech: ["Excel", "Pivot Tables", "Waterfall Charts", "Data Visualization"],
            github: "https://github.com/Aditya0113/E-COMMERCE-SALES-ANALYSIS-Excel",
            icon: <FileSpreadsheet size={24} />,
            themeColor: "#FFBD2E",
            image: "/ecommerce-excel.jpg"
        },
        {
            title: "Sales Data Analysis in Python",
            subtitle: "SQLite Aggregation & Revenue Visualization",
            description: "Python and SQLite analytics workflow creating and querying a structured product sales database to aggregate quantities sold and total revenue by product with visual charts.",
            features: [
                "Programmatic SQLite database creation and SQL aggregation via Python",
                "Pandas DataFrame transformation for product-level revenue summaries",
                "Matplotlib bar chart highlighting top revenue-generating products"
            ],
            tech: ["Python", "SQLite", "Pandas", "Matplotlib", "SQL"],
            github: "https://github.com/Aditya0113/Sales-Data-Analysis-Python",
            icon: <LineChart size={24} />,
            themeColor: "#00bfff",
            image: "/sales-python.png"
        },
        {
            title: "Titanic Exploratory Data Analysis",
            subtitle: "Statistical Survival & Correlation Study",
            description: "In-depth univariate, bivariate, and correlation analysis of the Titanic passenger dataset in Python to uncover survival disparities across gender, passenger class, age, and ticket fare.",
            features: [
                "Univariate and bivariate charts across Survived, Pclass, Sex, Age, and Fare",
                "Outlier detection via boxplots and numerical feature correlation heatmaps",
                "Quantified survival advantages across passenger classes and demographics"
            ],
            tech: ["Python", "Pandas", "Matplotlib", "Seaborn", "EDA"],
            github: "https://github.com/Aditya0113/Titanic-Exploratory-Data-Analysis-Project",
            icon: <BarChart size={24} />,
            themeColor: "#C56CEF",
            image: "/titanic-eda.png"
        },
        {
            title: "Decision Tree Classifier",
            subtitle: "Supervised Classification & Tree Modeling",
            description: "Machine learning classification workflow implementing and visualizing a Decision Tree Classifier in Python to model interpretable decision boundaries and hierarchical feature splits.",
            features: [
                "Trained interpretable Decision Tree classification pipeline with Scikit-learn",
                "Visualized hierarchical node splits, thresholds, and leaf predictions",
                "Evaluated classification behavior and decision path interpretability"
            ],
            tech: ["Python", "Scikit-Learn", "Decision Trees", "Matplotlib"],
            github: "https://github.com/Aditya0113/Decision-Tree-Classifier",
            icon: <GitBranch size={24} />,
            themeColor: "#27C93F",
            image: "/decision-tree.png"
        },
        {
            title: "Visualizing Population Data",
            subtitle: "Global Demographic Distribution Charts",
            description: "Python data visualization project exploring global demographic datasets through distribution histograms and ranked country bar charts to highlight population concentration.",
            features: [
                "Population distribution histogram revealing demographic skewness",
                "Top 10 most populous countries comparative bar chart",
                "Clean, presentation-ready Matplotlib visual styling"
            ],
            tech: ["Python", "Pandas", "Matplotlib", "Data Visualization"],
            github: "https://github.com/Aditya0113/Visualizing-Population-Data",
            icon: <Users size={24} />,
            themeColor: "#FF5F56",
            image: "/population-viz.png"
        },
        {
            title: "Netflix Data Cleaning Pipeline",
            subtitle: "Automated Wrangling for 8,807 Titles",
            description: "End-to-end Python and Pandas data wrangling pipeline standardizing 8,807 Netflix movie and TV show records through deduplication, missing-value imputation, datetime parsing, and schema normalization.",
            features: [
                "Processed 8,807 records removing duplicates and imputing 6+ missing columns",
                "Parsed and unified datetime formats and normalized text casing",
                "Standardized headers to snake_case and exported an analytics-ready dataset"
            ],
            tech: ["Python", "Pandas", "Data Cleaning", "ETL"],
            github: "https://github.com/Aditya0113/Aditya0113-Netflix-Movies-and-TV-Shows",
            icon: <Film size={24} />,
            themeColor: "#FF5F56",
            image: "/netflix-cleaning.jpg"
        },
        {
            title: "Sales Performance Dashboard",
            subtitle: "Power BI Retail & Payment Insights",
            description: "Interactive Power BI e-commerce dashboard tracking 438K in sales, 37K profit, 5,615 units sold, and 121K AOV across states, product categories, payment modes, and quarterly filters.",
            features: [
                "KPI cards for Amount (438K), Profit (37K), Quantity (5,615), and AOV (121K)",
                "Category share (Clothing 63%) and payment mode (COD 44%, UPI 21%) donut charts",
                "Waterfall profit breakdown, state rankings, and quarterly slicers (Q1–Q4)"
            ],
            tech: ["Power BI", "DAX", "Data Visualization", "KPI Analysis"],
            github: "https://github.com/Aditya0113/SALES-DASHBOARD",
            icon: <ShoppingCart size={24} />,
            themeColor: "#FFBD2E",
            image: "/sales-dashboard-bi.jpg"
        },
    ];

    const headingText = "Featured Projects".split("");

    return (
        <section id="projects" className="py-24 relative overflow-hidden px-4">
            {/* Background elements */}
            <div className="absolute top-[30%] left-[-20%] w-[600px] h-[600px] bg-cyan-900/10 rounded-full blur-[150px] pointer-events-none" />

            <div className="max-w-7xl mx-auto relative z-10">
                <div className="text-center mb-20">
                    <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6 flex justify-center flex-wrap">
                        {headingText.map((letter, i) => (
                            <motion.span
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: i * 0.05 }}
                                className={letter === ' ' ? 'mr-3' : 'text-white'}
                            >
                                {letter}
                            </motion.span>
                        ))}
                    </h2>
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.5, duration: 0.8 }}
                        className="text-slate-400 max-w-3xl mx-auto text-lg font-light tracking-wide"
                    >
                        Showcasing real-world data analysis projects that demonstrate expertise in visualization, statistical analysis, and business intelligence.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                    {projects.map((project, index) => (
                        <Tilt key={project.github} tiltMaxAngleX={4} tiltMaxAngleY={4} scale={1.01} transitionSpeed={2000} className="w-full h-full">
                            <motion.div
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: (index % 2) * 0.1, duration: 0.7 }}
                                className="glass-panel rounded-3xl overflow-hidden h-full flex flex-col group relative border border-white/5 hover:border-white/20 transition-all duration-500"
                            >
                                {/* Glowing Base Aura */}
                                <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-700 pointer-events-none" style={{ background: `radial-gradient(circle at center, ${project.themeColor}, transparent 80%)` }}></div>
                                
                                {/* Project Thumbnail Image */}
                                <div className="w-full h-52 relative overflow-hidden shrink-0 border-b border-white/5">
                                    <div className="absolute inset-0 bg-[#0B0C10] animate-pulse"></div>
                                    <img 
                                        src={project.image} 
                                        alt={project.title} 
                                        className="w-full h-full object-cover group-hover:opacity-100 group-hover:scale-110 transition-all duration-700 z-10 relative"
                                    />
                                    {/* Gradient overlay to smoothly blend image into the card body */}
                                    <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0d121c] to-transparent z-20"></div>
                                </div>

                                <div className="p-8 md:p-10 flex flex-col flex-grow relative z-10 h-full">
                                    {/* Header Section */}
                                    <div className="flex justify-between items-start mb-6 gap-4">
                                        <div className="flex items-start gap-5">
                                            <div 
                                                className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 border border-white/10 shadow-[0_4px_20px_rgba(0,0,0,0.3)] group-hover:scale-110 transition-transform duration-500"
                                                style={{ backgroundColor: `${project.themeColor}15`, color: project.themeColor, boxShadow: `0 0 15px ${project.themeColor}30` }}
                                            >
                                                {project.icon}
                                            </div>
                                            <div>
                                                <h3 className="text-2xl font-bold tracking-tight text-white mb-2 leading-tight group-hover:text-glow transition-all duration-300">
                                                    {project.title}
                                                </h3>
                                                <span className="text-sm font-semibold tracking-wide uppercase font-mono" style={{ color: project.themeColor }}>
                                                    {project.subtitle}
                                                </span>
                                            </div>
                                        </div>
                                        {/* Action Links */}
                                        <div className="flex gap-2 shrink-0 flex-col sm:flex-row">
                                            {project.demo && (
                                                <a href={project.demo} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 text-white flex items-center justify-center transition-all hover:scale-110 hover:bg-white/10" style={{ boxShadow: `0 0 10px ${project.themeColor}20` }} title="View Demo">
                                                    <Play fill="currentColor" size={16} className="ml-1" />
                                                </a>
                                            )}
                                            <a href={project.github} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 text-slate-300 flex items-center justify-center transition-all hover:scale-110 hover:bg-white/10 hover:text-white" title="Source Code">
                                                <Github size={18} />
                                            </a>
                                        </div>
                                    </div>

                                    {/* Reveal-on-Hover Interface Hint */}
                                    <div className="flex items-center gap-2 mb-2 opacity-100 group-hover:opacity-0 transition-opacity duration-300 absolute bottom-10 right-10">
                                        <span className="text-xs tracking-widest uppercase font-mono text-slate-500">Hover Details</span>
                                        <div className="w-8 h-1 bg-slate-800 rounded-full overflow-hidden">
                                            <div className="h-full bg-slate-500 w-1/3 animate-[translateX_2s_infinite]"></div>
                                        </div>
                                    </div>

                                    {/* Hover Reveal Content (Blur -> Clear) */}
                                    <div className="flex flex-col flex-grow blur-[8px] opacity-30 group-hover:blur-0 group-hover:opacity-100 translate-y-6 group-hover:translate-y-0 transition-all duration-700 ease-out relative z-20">
                                        <p className="text-slate-300 text-sm md:text-base leading-relaxed mb-6 font-light">
                                            {project.description}
                                        </p>

                                        <ul className="space-y-3 mb-8">
                                            {project.features.map((feature, fIdx) => (
                                                <li key={fIdx} className="flex items-start gap-3 text-sm text-slate-400 font-light">
                                                    <span className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0" style={{ backgroundColor: project.themeColor, boxShadow: `0 0 8px ${project.themeColor}` }}></span>
                                                    {feature}
                                                </li>
                                            ))}
                                        </ul>

                                        <div className="flex flex-wrap gap-2 mt-auto">
                                            {project.tech.map((t, idx) => (
                                                <span key={idx} className="text-xs font-mono font-medium px-3 py-1.5 rounded-lg border backdrop-blur-md transition-colors" style={{ backgroundColor: `${project.themeColor}10`, borderColor: `${project.themeColor}30`, color: project.themeColor }}>
                                                    {t}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        </Tilt>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
