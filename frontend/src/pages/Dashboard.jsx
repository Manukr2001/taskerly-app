import React, { useEffect, useState, useContext } from 'react';
import api from '../api';
import { AuthContext } from '../contexts/AuthContext';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, LineChart, Line, PieChart, Pie } from 'recharts';
import { CheckCircle, Clock, Folder, CheckSquare, Activity, AlertTriangle, TrendingUp, Zap, Calendar, Layers, Sparkles } from 'lucide-react';
import { format } from 'date-fns';

const StatCard = ({ title, value, subtitle, icon: Icon, colorClass, gradientFrom, gradientTo }) => (
    <div className="bg-white rounded-2xl shadow-sm border border-surface-200 p-6 flex flex-col relative overflow-hidden group hover:shadow-md transition-shadow">
        <div className={`absolute top-0 right-0 -mr-6 -mt-6 w-28 h-28 rounded-full opacity-10 bg-gradient-to-br ${gradientFrom} ${gradientTo} blur-2xl group-hover:opacity-20 transition-opacity`}></div>
        <div className="flex items-center justify-between mb-4">
            <div className={`p-3 rounded-xl ${colorClass}`}>
                <Icon className="w-6 h-6 text-white" />
            </div>
        </div>
        <h3 className="text-3xl font-extrabold text-surface-900 mb-0.5">{value}</h3>
        <p className="text-sm font-medium text-surface-500">{title}</p>
        {subtitle && <p className="text-xs text-surface-400 mt-1">{subtitle}</p>}
    </div>
);

const RiskBadge = ({ level }) => {
    const config = {
        HIGH: { bg: 'bg-rose-50', text: 'text-rose-700', border: 'border-rose-200', dot: 'bg-rose-500', emoji: '🔴' },
        MEDIUM: { bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200', dot: 'bg-amber-500', emoji: '🟡' },
        LOW: { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200', dot: 'bg-emerald-500', emoji: '🟢' },
    };
    const c = config[level] || config.LOW;
    return (
        <span className={`px-3 py-1 inline-flex items-center text-xs font-bold rounded-full border ${c.bg} ${c.text} ${c.border}`}>
            <span className="mr-1.5">{c.emoji}</span>{level}
        </span>
    );
};

const Dashboard = () => {
    const { user } = useContext(AuthContext);
    const [stats, setStats] = useState(null);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const res = await api.get('/dashboard/');
                setStats(res.data);
            } catch (err) { console.error(err); }
        };
        fetchStats();
    }, []);

    if (!stats) return (
        <div className="space-y-6 animate-pulse">
            <div className="h-8 bg-surface-200 rounded w-1/3"></div>
            <div className="grid grid-cols-4 gap-6">{[1,2,3,4].map(i => <div key={i} className="h-36 bg-surface-200 rounded-2xl"></div>)}</div>
            <div className="grid grid-cols-3 gap-6"><div className="col-span-2 h-80 bg-surface-200 rounded-2xl"></div><div className="h-80 bg-surface-200 rounded-2xl"></div></div>
        </div>
    );

    const isAdmin = user?.role === 'ADMIN';

    const statusChartData = [
        { name: 'Completed', value: stats.completed_tasks, color: '#10b981' },
        { name: 'In Progress', value: stats.in_progress_tasks, color: '#6366f1' },
        { name: 'To Do', value: stats.todo_tasks, color: '#94a3b8' },
        { name: 'Overdue', value: stats.overdue_tasks, color: '#f43f5e' },
    ];

    const pieData = statusChartData.filter(d => d.value > 0);

    return (
        <div className="space-y-8 animate-fade-in pb-10">
            {/* Header */}
            <div className="flex justify-between items-end">
                <div>
                    <h1 className="text-3xl font-extrabold text-surface-900 tracking-tight">Dashboard Overview</h1>
                    <p className="text-surface-500 mt-1">Welcome back, <span className="font-semibold text-surface-700 capitalize">{user?.first_name}</span>. Here's what's happening today.</p>
                </div>
                <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl border border-surface-200 shadow-sm">
                    <Calendar className="w-4 h-4 text-surface-400" />
                    <span className="text-sm font-medium text-surface-600">{format(new Date(), 'EEEE, MMM dd yyyy')}</span>
                </div>
            </div>
            
            {/* Stats Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
                <StatCard title="Total Projects" value={stats.total_projects} icon={Layers} colorClass="bg-cyan-500" gradientFrom="from-cyan-400" gradientTo="to-teal-600" />
                <StatCard title="Total Tasks" value={stats.total_tasks} icon={Sparkles} colorClass="bg-violet-500" gradientFrom="from-violet-400" gradientTo="to-fuchsia-600" />
                <StatCard title="Completed" value={stats.completed_tasks} icon={CheckCircle} colorClass="bg-emerald-500" gradientFrom="from-emerald-400" gradientTo="to-cyan-600" />
                <StatCard title="Overdue" value={stats.overdue_tasks} icon={AlertTriangle} colorClass="bg-rose-500" gradientFrom="from-rose-400" gradientTo="to-pink-600" />
                <StatCard title="Efficiency" value={`${stats.efficiency}%`} subtitle="Completion rate" icon={TrendingUp} colorClass="bg-sky-500" gradientFrom="from-sky-400" gradientTo="to-indigo-600" />
            </div>

            {/* Row 2: Weekly Productivity + Donut */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Weekly Productivity Chart */}
                <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-surface-200 p-8">
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h2 className="text-lg font-bold text-surface-900 flex items-center gap-2"><TrendingUp className="w-5 h-5 text-indigo-500" /> Weekly Productivity</h2>
                            <p className="text-sm text-surface-500 mt-0.5">Tasks completed & created over the last 7 days</p>
                        </div>
                        {stats.best_day && stats.best_day.completed > 0 && (
                            <div className="text-right">
                                <p className="text-xs text-surface-400 uppercase font-bold tracking-wider">Best Day</p>
                                <p className="text-sm font-bold text-emerald-600">{stats.best_day.day} — {stats.best_day.completed} done</p>
                            </div>
                        )}
                    </div>
                    <div className="h-72">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={stats.weekly_data} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12, fontWeight: 600}} />
                                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 11}} allowDecimals={false} />
                                <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 10px 25px -5px rgb(0 0 0 / 0.1)', fontSize: 13 }} />
                                <Bar dataKey="completed" name="Completed" fill="#10b981" radius={[6, 6, 0, 0]} barSize={28} />
                                <Bar dataKey="created" name="Created" fill="#6366f1" radius={[6, 6, 0, 0]} barSize={28} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Status Donut */}
                <div className="bg-white rounded-2xl shadow-sm border border-surface-200 p-8 flex flex-col">
                    <h2 className="text-lg font-bold text-surface-900 mb-1">Task Breakdown</h2>
                    <p className="text-sm text-surface-500 mb-4">Current status distribution</p>
                    <div className="flex-1 flex items-center justify-center">
                        <div className="relative">
                            <ResponsiveContainer width={200} height={200}>
                                <PieChart>
                                    <Pie data={pieData} cx="50%" cy="50%" innerRadius={55} outerRadius={85} dataKey="value" stroke="none" paddingAngle={3}>
                                        {pieData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                                    </Pie>
                                    <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0', fontSize: 13 }} />
                                </PieChart>
                            </ResponsiveContainer>
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="text-center">
                                    <p className="text-2xl font-extrabold text-surface-900">{stats.total_tasks}</p>
                                    <p className="text-xs text-surface-500">Total</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3 mt-4">
                        {statusChartData.map(item => (
                            <div key={item.name} className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full" style={{backgroundColor: item.color}}></div>
                                <span className="text-xs font-medium text-surface-600">{item.name}: <span className="font-bold text-surface-900">{item.value}</span></span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Row 3: Activity and Highlights */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white rounded-2xl shadow-sm border border-surface-200 p-8 flex flex-col">
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <h2 className="text-lg font-bold text-surface-900">Recent Activity</h2>
                            <p className="text-sm text-surface-500">Latest updates from your projects and tasks</p>
                        </div>
                        <Sparkles className="w-5 h-5 text-violet-500" />
                    </div>
                    <div className="space-y-4 flex-1 overflow-y-auto">
                        {stats.recent_activity.map((task, index) => (
                            <div key={task.id} className="relative flex items-start group">
                                {index !== stats.recent_activity.length - 1 && <div className="absolute top-8 left-3 w-px h-full bg-surface-200"></div>}
                                <div className={`w-6 h-6 mt-0.5 rounded-full flex items-center justify-center shrink-0 z-10 border-4 border-white ${task.status === 'COMPLETED' ? 'bg-emerald-100' : task.status === 'TODO' ? 'bg-surface-100' : 'bg-cyan-100'}`}>
                                    <div className={`w-2 h-2 rounded-full ${task.status === 'COMPLETED' ? 'bg-emerald-500' : task.status === 'TODO' ? 'bg-surface-400' : 'bg-cyan-500'}`} />
                                </div>
                                <div className="ml-4 bg-surface-50 rounded-xl p-3 flex-1 border border-surface-100">
                                    <p className="text-sm font-semibold text-surface-900">{task.title}</p>
                                    <p className="text-xs text-surface-500 mt-1 flex items-center gap-1"><Clock className="w-3 h-3" />{format(new Date(task.updated_at), 'MMM dd • h:mm a')}</p>
                                </div>
                            </div>
                        ))}
                        {stats.recent_activity.length === 0 && <div className="flex flex-col items-center justify-center h-full text-surface-400"><Activity className="w-8 h-8 mb-2 opacity-50" /><p className="text-sm">No recent activity.</p></div>}
                    </div>
                </div>

                <div className="bg-white rounded-2xl shadow-sm border border-surface-200 p-8">
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <h2 className="text-lg font-bold text-surface-900">Project Highlights</h2>
                            <p className="text-sm text-surface-500">Key metrics for your current workload</p>
                        </div>
                        <Layers className="w-5 h-5 text-cyan-500" />
                    </div>
                    <div className="grid grid-cols-1 gap-4">
                        <div className="p-4 bg-surface-50 rounded-2xl border border-surface-200">
                            <p className="text-sm text-surface-500">Active projects</p>
                            <p className="text-3xl font-bold text-surface-900">{stats.active_projects || stats.total_projects}</p>
                        </div>
                        <div className="p-4 bg-surface-50 rounded-2xl border border-surface-200">
                            <p className="text-sm text-surface-500">Average completion</p>
                            <p className="text-3xl font-bold text-surface-900">{stats.average_completion || stats.efficiency}%</p>
                        </div>
                        <div className="p-4 bg-surface-50 rounded-2xl border border-surface-200">
                            <p className="text-sm text-surface-500">New tasks today</p>
                            <p className="text-3xl font-bold text-surface-900">{stats.today_created || 0}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
