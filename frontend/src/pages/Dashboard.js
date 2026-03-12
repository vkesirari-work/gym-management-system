import React from "react";
import "./dashboard.css";

import {
Box,
Typography,
Grid,
Paper,
Button,
List,
ListItem,
ListItemText
} from "@mui/material";

import CountUp from "react-countup";

import PeopleIcon from "@mui/icons-material/People";
import FitnessCenterIcon from "@mui/icons-material/FitnessCenter";
import PaymentIcon from "@mui/icons-material/Payment";
import AddIcon from "@mui/icons-material/Add";

import {
LineChart,
Line,
XAxis,
YAxis,
Tooltip,
ResponsiveContainer,
CartesianGrid
} from "recharts";


const stats = [
{
title: "Total Members",
value: 120,
icon: <PeopleIcon />,
bg: "#2563eb"
},
{
title: "Active Plans",
value: 45,
icon: <FitnessCenterIcon />,
bg: "#ef4444"
},
{
title: "Payments Today",
value: 20,
icon: <PaymentIcon />,
bg: "#22c55e"
}
];


const chartData = [
{ month:"Jan", members:30 },
{ month:"Feb", members:45 },
{ month:"Mar", members:60 },
{ month:"Apr", members:80 },
{ month:"May", members:95 },
{ month:"Jun", members:120 }
];


const activities = [
{ action:"New Member Added", name:"John Doe" },
{ action:"Payment Received", name:"Jane Smith" },
{ action:"New Member Added", name:"Alex Johnson" },
{ action:"Payment Received", name:"Michael Lee" }
];


function Dashboard(){

return(

<Box className="dashboard-container">


{/* HERO HEADER */}

<Box className="dashboard-hero">

<img
src="/gym-logo.png"
alt="logo"
className="dashboard-logo"
/>

<Typography className="dashboard-title">
Gym Management Dashboard
</Typography>

</Box>



{/* QUICK ACTIONS */}

<Paper className="quick-actions">

<Typography variant="h6" sx={{mb:2}}>
Quick Actions
</Typography>

<Box className="quick-actions-buttons">

<Button variant="contained" startIcon={<AddIcon/>}>
Add Member
</Button>

<Button variant="contained" color="error" startIcon={<AddIcon/>}>
Add Plan
</Button>

<Button variant="contained" color="success" startIcon={<AddIcon/>}>
Record Payment
</Button>

</Box>

</Paper>



{/* STAT CARDS */}

<Grid container spacing={3}>

{stats.map((stat,i)=>(
<Grid item xs={12} md={4} key={i}>

<Paper className="stat-card">

<div className="stat-info">

<Typography className="stat-title">
{stat.title}
</Typography>

<Typography className="stat-value">
<CountUp end={stat.value} duration={1.5}/>
</Typography>

</div>

<div
className="stat-icon"
style={{background:stat.bg}}
>
{stat.icon}
</div>

</Paper>

</Grid>
))}

</Grid>



{/* CHART + ACTIVITY */}

<Grid container spacing={3} sx={{mt:2}}>

<Grid item xs={12} md={8}>

<Paper className="chart-card">

<Typography variant="h6" sx={{mb:2}}>
Membership Growth
</Typography>

<ResponsiveContainer width="100%" height={250}>

<LineChart data={chartData}>

<CartesianGrid strokeDasharray="3 3"/>

<XAxis dataKey="month"/>

<YAxis/>

<Tooltip/>

<Line
type="monotone"
dataKey="members"
stroke="#3b82f6"
strokeWidth={3}
/>

</LineChart>

</ResponsiveContainer>

</Paper>

</Grid>



<Grid item xs={12} md={4}>

<Paper className="activity-card">

<Typography variant="h6" sx={{mb:2}}>
Recent Activity
</Typography>

<List>

{activities.map((a,i)=>(
<ListItem key={i} className="activity-item">

<ListItemText
primary={a.action}
secondary={a.name}
/>

</ListItem>
))}

</List>

</Paper>

</Grid>

</Grid>

</Box>

);

}

export default Dashboard;