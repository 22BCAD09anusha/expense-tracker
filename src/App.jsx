import "./App.css";
import { useState, useEffect } from "react";

import {
PieChart,
Pie,
Cell,
Tooltip,
BarChart,
Bar,
XAxis,
YAxis,
ResponsiveContainer
} from "recharts";

function App() {

const [dark,setDark]=useState(false);

const [text,setText]=useState("");
const [amount,setAmount]=useState("");
const [date,setDate]=useState("");
const [category,setCategory]=useState("");
const [search,setSearch]=useState("");

const [items,setItems]=useState(()=>{

const saved=
localStorage.getItem("expenses");

return saved
? JSON.parse(saved)
: [];

});

useEffect(()=>{

localStorage.setItem(
"expenses",
JSON.stringify(items)
);

},[items]);

function add(){

if(
!text||
!amount||
!date||
!category
)
return;

setItems([

...items,

{
id:Date.now(),
text,
amount:Number(amount),
date,
category
}

]);

setText("");
setAmount("");
setDate("");
setCategory("");

}

function remove(id){

setItems(
items.filter(
i=>i.id!==id
)
);

}

function exportCSV(){

const headers=[
"Title",
"Amount",
"Category",
"Date"
];

const rows=

items.map(
i=>

[
i.text,
i.amount,
i.category,
i.date

].join(",")

);

const csv=

[
headers.join(","),
...rows

].join("\n");

const blob=

new Blob(
[csv],
{
type:
"text/csv"
}
);

const url=
URL.createObjectURL(blob);

const a=
document.createElement("a");

a.href=url;

a.download=
"Expense_Report.csv";

a.click();

}

const filtered=

items.filter(

i=>

i.text

.toLowerCase()

.includes(

search
.toLowerCase()

)

);

const income=

items

.filter(
i=>i.amount>0
)

.reduce(
(a,b)=>
a+b.amount,
0
);

const expense=

Math.abs(

items

.filter(
i=>i.amount<0
)

.reduce(
(a,b)=>
a+b.amount,
0
)

);

const balance=
income-expense;

const chart=[

{
name:"Income",
value:income
},

{
name:"Expense",
value:expense
}

];

return(

<div className={dark?"container dark":"container"}>

<button
className="mode"
onClick={()=>
setDark(!dark)
}
>

{dark?"☀":"🌙"}

</button>

<h1>
💸 Expense Dashboard
</h1>

<h2>
₹ {balance}
</h2>

<div className="summary">

<div>

Income

<br/>

₹ {income}

</div>

<div>

Expense

<br/>

₹ {expense}

</div>

</div>

<button
className="export"
onClick={exportCSV}
>

🧾 Export CSV

</button>

<input

className="search"

placeholder="Search"

value={search}

onChange={(e)=>
setSearch(
e.target.value
)
}

/>

<div className="form">

<input
placeholder="Title"
value={text}
onChange={(e)=>
setText(
e.target.value
)}
/>

<input
type="number"
placeholder="+ income / - expense"
value={amount}
onChange={(e)=>
setAmount(
e.target.value
)}
/>

<input
type="date"
value={date}
onChange={(e)=>
setDate(
e.target.value
)}
/>

<select
value={category}
onChange={(e)=>
setCategory(
e.target.value
)}
>

<option value="">
Category
</option>

<option>
Food
</option>

<option>
Travel
</option>

<option>
Shopping
</option>

<option>
Study
</option>

</select>

<button onClick={add}>
Add
</button>

</div>

<ResponsiveContainer
width="100%"
height={280}
>

<PieChart>

<Pie
data={chart}
dataKey="value"
>

<Cell fill="#22c55e"/>

<Cell fill="#ef4444"/>

</Pie>

<Tooltip/>

</PieChart>

</ResponsiveContainer>

<ResponsiveContainer
width="100%"
height={280}
>

<BarChart
data={filtered}
>

<XAxis dataKey="category"/>

<YAxis/>

<Tooltip/>

<Bar
dataKey="amount"
fill="#38bdf8"
/>

</BarChart>

</ResponsiveContainer>

{

filtered.map(
(i)=>(

<div
key={i.id}
className={
i.amount>0
?
"card income"
:
"card expense"
}
>

<div>

<h3>
{i.text}
</h3>

<p>
{i.category}
</p>

<small>
📅 {i.date}
</small>

</div>

<button
onClick={()=>
remove(i.id)
}
>
🗑
</button>

</div>

)

)

}

</div>

);

}

export default App;